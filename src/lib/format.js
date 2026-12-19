// Unidades: "c" (°C, km/h, km) o "f" (°F, mph, mi). Los datos llegan en métrico.
export function temp(celsius, unit) {
    if (celsius == null) return "–";
    return Math.round(unit === "f" ? (celsius * 9) / 5 + 32 : celsius);
}

export function wind(kmh, unit) {
    if (kmh == null) return { value: "–", unit: "" };
    return unit === "f"
        ? { value: Math.round(kmh * 0.621371), unit: "mph" }
        : { value: Math.round(kmh), unit: "km/h" };
}

export function distance(km, unit) {
    if (km == null) return { value: "–", unit: "" };
    const value = unit === "f" ? km * 0.621371 : km;
    return {
        value: value >= 10 ? Math.round(value) : value.toFixed(1),
        unit: unit === "f" ? "mi" : "km",
    };
}

const COMPASS = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"];
export function compass(degrees) {
    if (degrees == null) return "";
    return COMPASS[Math.round(degrees / 45) % 8];
}

export function uvLevel(uv) {
    if (uv == null) return "";
    if (uv < 3) return "Bajo";
    if (uv < 6) return "Moderado";
    if (uv < 8) return "Alto";
    if (uv < 11) return "Muy alto";
    return "Extremo";
}

// "2026-12-19T05:44" (hora local del lugar) -> "05:44"
export function clock(isoLocal) {
    return isoLocal ? isoLocal.slice(11, 16) : "–";
}

export function longDate(timeZone) {
    const text = new Intl.DateTimeFormat("es", {
        weekday: "long",
        day: "numeric",
        month: "long",
        timeZone,
    }).format(new Date());
    return text.charAt(0).toUpperCase() + text.slice(1);
}

export function shortWeekday(dateStr) {
    // Mediodía para evitar saltos de día por zona horaria.
    const text = new Intl.DateTimeFormat("es", { weekday: "short" }).format(
        new Date(`${dateStr}T12:00:00`),
    );
    return text.replace(".", "").replace(/^./, (c) => c.toUpperCase());
}
