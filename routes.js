const express = require("express");
const router = express.Router();
const { getTariff } = require("./tariffEngine");
const { startSession, updateSession, endSession } = require("./sessionEngine");
const { analyzeHealth } = require("./aiEngine");
const { addToken, sendNotification } = require("./notificationEngine");

let sessions = [];
let relayState = false;

router.post("/data", async (req, res) => {
    const data = req.body;

    if (data.relay && !relayState) {
        startSession(data);
        sendNotification("Charging Started", "Session started");
    }

    if (!data.relay && relayState) {
        const session = endSession();
        if (session) {
            sessions.push(session);
            sendNotification("Session Ended", "Charging session completed");
        }
    }

    relayState = data.relay;
    updateSession(data);

    const health = analyzeHealth(sessions);

    res.json({
        relay: relayState,
        tariff: getTariff(),
        health
    });
});

router.post("/token", (req, res) => {
    addToken(req.body.token);
    res.sendStatus(200);
});

router.get("/sessions", (req, res) => {
    res.json(sessions);
});

module.exports = router;