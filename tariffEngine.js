function getTariff() {
    const hour = new Date().getHours();

    if (hour >= 0 && hour < 6) return { level: "Low", value: 4 };
    if (hour >= 6 && hour < 10) return { level: "Medium", value: 6 };
    if (hour >= 10 && hour < 18) return { level: "Normal", value: 7 };
    if (hour >= 18 && hour < 22) return { level: "Peak", value: 10 };
    return { level: "Medium", value: 6 };
}

module.exports = { getTariff };