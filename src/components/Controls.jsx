import { IconCurrentLocation, IconMoonFilled, IconSunFilled } from "@tabler/icons-react";

const BTN =
    "flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white shadow-md shadow-black/10 backdrop-blur-xl transition hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 disabled:opacity-50";

export default function Controls({ unit, dark, locating, onLocate, onToggleDark, onToggleUnit }) {
    return (
        <div className="flex items-center gap-3">
            <button
                type="button"
                className={BTN}
                title="Mi ubicación actual"
                aria-label="Usar mi ubicación actual"
                onClick={onLocate}
                disabled={locating}
            >
                <IconCurrentLocation size={22} className={locating ? "animate-pulse" : ""} />
            </button>
            <button
                type="button"
                className={BTN}
                title={dark ? "Modo claro" : "Modo oscuro"}
                aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
                aria-pressed={dark}
                onClick={onToggleDark}
            >
                {dark ? <IconSunFilled size={22} /> : <IconMoonFilled size={22} />}
            </button>
            <button
                type="button"
                className={`${BTN} text-sm font-semibold`}
                title="Cambiar entre °C y °F"
                aria-label={`Unidades: ${unit === "c" ? "Celsius" : "Fahrenheit"}. Cambiar`}
                onClick={onToggleUnit}
            >
                °{unit === "c" ? "C" : "F"}
            </button>
        </div>
    );
}
