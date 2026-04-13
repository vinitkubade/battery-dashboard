let currentSession = null;

function startSession(data) {
    currentSession = {
        startTime: Date.now(),
        startSOC: data.soc,
        readings: []
    };
}

function updateSession(data) {
    if (!currentSession) return;
    currentSession.readings.push(data);
}

function endSession() {
    if (!currentSession) return null;

    const readings = currentSession.readings;

    const avg = (key) =>
        readings.reduce((a, b) => a + b[key], 0) / readings.length;

    const session = {
        startSOC: currentSession.startSOC,
        endSOC: readings[readings.length - 1].soc,
        duration: (Date.now() - currentSession.startTime) / 1000,
        avgVoltage: avg("voltage"),
        avgCurrent: avg("current"),
        avgTemp: avg("temperature")
    };

    currentSession = null;
    return session;
}

module.exports = { startSession, updateSession, endSession };