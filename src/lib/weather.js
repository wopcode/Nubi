// Datos del clima: Open-Meteo (https://open-meteo.com), gratis y sin clave.
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

// Códigos WMO -> etiqueta en español y tipo de ícono/tema.
const CODES = {
    0: ["Despejado", "clear"],
    1: ["Mayormente despejado", "clear"],
    2: ["Parcialmente nublado", "partly"],
    3: ["Nublado", "cloudy"],
    45: ["Niebla", "fog"],
    48: ["Niebla con escarcha", "fog"],
    51: ["Llovizna ligera", "rain"],
    53: ["Llovizna", "rain"],
    55: ["Llovizna intensa", "rain"],
    56: ["Llovizna helada", "rain"],
    57: ["Llovizna helada intensa", "rain"],
    61: ["Lluvia ligera", "rain"],
    63: ["Lluvia", "rain"],
    65: ["Lluvia fuerte", "rain"],
    66: ["Lluvia helada", "rain"],
    67: ["Lluvia helada fuerte", "rain"],
    71: ["Nevada ligera", "snow"],
    73: ["Nevada", "snow"],
    75: ["Nevada fuerte", "snow"],
    77: ["Granizo fino", "snow"],
    80: ["Chubascos ligeros", "rain"],
    81: ["Chubascos", "rain"],
    82: ["Chubascos violentos", "rain"],
    85: ["Chubascos de nieve", "snow"],
    86: ["Chubascos de nieve fuertes", "snow"],
    95: ["Tormenta", "storm"],
    96: ["Tormenta con granizo", "storm"],
    99: ["Tormenta con granizo fuerte", "storm"],
};

export function describeWeather(code) {
    const [label, kind] = CODES[code] ?? ["Sin datos", "cloudy"];
    return { label, kind };
}

export async function searchPlaces(query, signal) {
    const name = query.trim();
    if (name.length < 2) return [];
    const params = new URLSearchParams({
        name,
        count: "6",
        language: "es",
        format: "json",
    });
    const res = await fetch(`${GEOCODING_URL}?${params}`, { signal });
    if (!res.ok) throw new Error("No se pudo buscar la ciudad.");
    const json = await res.json();
    return (json.results ?? []).map((r) => ({
        id: r.id,
        name: r.name,
        region: [r.admin1, r.country].filter(Boolean).join(", "),
        lat: r.latitude,
        lon: r.longitude,
    }));
}

export async function getWeather({ lat, lon }, signal) {
    const params = new URLSearchParams({
        latitude: String(lat),
        longitude: String(lon),
        timezone: "auto",
        forecast_days: "7",
        current: [
            "temperature_2m",
            "apparent_temperature",
            "relative_humidity_2m",
            "is_day",
            "weather_code",
            "pressure_msl",
            "wind_speed_10m",
            "wind_direction_10m",
        ].join(","),
        daily: [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min",
            "sunrise",
            "sunset",
            "uv_index_max",
            "precipitation_probability_max",
        ].join(","),
        hourly: "visibility",
    });
    const res = await fetch(`${FORECAST_URL}?${params}`, { signal });
    if (!res.ok) throw new Error("No se pudo obtener el clima.");
    const json = await res.json();

    const c = json.current;
    const d = json.daily;
    // La visibilidad solo viene por hora: tomamos la hora actual.
    const hourPrefix = c.time.slice(0, 13);
    const hourIndex = json.hourly.time.findIndex((t) => t.startsWith(hourPrefix));
    const visibilityM = hourIndex >= 0 ? json.hourly.visibility[hourIndex] : null;

    return {
        timezone: json.timezone,
        current: {
            temp: c.temperature_2m,
            feelsLike: c.apparent_temperature,
            humidity: c.relative_humidity_2m,
            isDay: c.is_day === 1,
            code: c.weather_code,
            pressure: c.pressure_msl,
            windSpeed: c.wind_speed_10m,
            windDirection: c.wind_direction_10m,
            visibilityKm: visibilityM == null ? null : visibilityM / 1000,
        },
        days: d.time.map((date, i) => ({
            date,
            code: d.weather_code[i],
            max: d.temperature_2m_max[i],
            min: d.temperature_2m_min[i],
            sunrise: d.sunrise[i],
            sunset: d.sunset[i],
            uv: d.uv_index_max[i],
            rainChance: d.precipitation_probability_max[i],
        })),
    };
}
