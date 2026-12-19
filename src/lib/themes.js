// Fondos según el clima y si es de día o de noche. Las clases van completas
// para que Tailwind las detecte.
export const THEMES = {
    clear: {
        day: "from-sky-400 via-blue-500 to-indigo-600",
        night: "from-slate-900 via-indigo-950 to-slate-950",
    },
    partly: {
        day: "from-sky-500 via-blue-600 to-slate-700",
        night: "from-slate-900 via-slate-800 to-indigo-950",
    },
    cloudy: {
        day: "from-slate-500 via-slate-600 to-slate-800",
        night: "from-slate-800 via-slate-900 to-black",
    },
    fog: {
        day: "from-slate-400 via-slate-500 to-slate-700",
        night: "from-slate-700 via-slate-800 to-slate-950",
    },
    rain: {
        day: "from-slate-600 via-blue-800 to-slate-900",
        night: "from-slate-800 via-blue-950 to-black",
    },
    snow: {
        day: "from-sky-300 via-slate-400 to-slate-600",
        night: "from-slate-700 via-slate-800 to-slate-950",
    },
    storm: {
        day: "from-slate-700 via-purple-900 to-slate-950",
        night: "from-slate-900 via-purple-950 to-black",
    },
};

export function themeClasses(kind, isDay, dark) {
    const set = THEMES[kind] ?? THEMES.clear;
    return dark || !isDay ? set.night : set.day;
}
