
document.getElementById("bodyForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const shoulder = Number(document.getElementById("shoulder").value);
    const bust = Number(document.getElementById("bust").value);
    const waist = Number(document.getElementById("waist").value);
    const hip = Number(document.getElementById("hip").value);

    const result = document.getElementById("result");

    if ([shoulder, bust, waist, hip].some(n => !Number.isFinite(n) || n <= 0)) {
        result.textContent = "Please enter valid measurements.";
        return;
    }

    let shape = "";
    const upper = Math.max(shoulder, bust);
    const lower = hip;

    if (Math.abs(upper - lower) / Math.max(upper, lower) < 0.05 &&
        waist < upper * 0.75) {
        shape = "Hourglass";
    } else if (lower > upper * 1.05) {
        shape = "Pear";
    } else if (upper > lower * 1.05) {
        shape = "Inverted Triangle";
    } else if (waist >= upper * 0.85) {
        shape = "Apple / Oval";
    } else {
        shape = "Rectangle";
    }

    result.textContent = "Your estimated body shape: " + shape;
});
