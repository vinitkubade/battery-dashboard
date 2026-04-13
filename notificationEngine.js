const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

let tokens = [];

function addToken(token) {
    if (!tokens.includes(token)) tokens.push(token);
}

async function sendNotification(title, body) {
    for (let token of tokens) {
        await admin.messaging().send({
            token,
            notification: { title, body }
        });
    }
}

module.exports = { addToken, sendNotification };