function analyzeHealth(sessions) {
    if (sessions.length < 5) return null;

    let score = 100;

    sessions.slice(-5).forEach(s => {
        if (s.avgTemp > 40) score -= 5;
        if (s.avgVoltage < 12) score -= 5;
    });

    return {
        score,
        status: score > 80 ? "Good" : "Degrading",
        message: "Analysis based on last 5 sessions"
    };
}

module.exports = { analyzeHealth };