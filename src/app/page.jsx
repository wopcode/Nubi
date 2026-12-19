"use client";

import { IconAlertTriangle, IconBrandGithubFilled, IconRefresh } from "@tabler/icons-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import Card from "@/components/Card";
import Controls from "@/components/Controls";
import CurrentWeather from "@/components/CurrentWeather";
import Forecast from "@/components/Forecast";
import Highlights from "@/components/Highlights";
import SearchBar from "@/components/SearchBar";
import Skeleton from "@/components/Skeleton";
import { describeWeather, getWeather } from "@/lib/weather";
import { themeClasses } from "@/lib/themes";

const STORAGE_KEY = "nubi:prefs";
const DEFAULT_PLACE = { name: "La Paz", region: "Bolivia", lat: -16.5, lon: -68.15 };

export default function Home() {
    const [place, setPlace] = useState(DEFAULT_PLACE);
    const [unit, setUnit] = useState("c");
    const [dark, setDark] = useState(false);
    const [ready, setReady] = useState(false);

    const [data, setData] = useState(null);
    const [status, setStatus] = useState("loading"); // loading | ready | error
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    const [locating, setLocating] = useState(false);
    const [notice, setNotice] = useState("");

    // Leer preferencias guardadas (solo en el navegador).
    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
            if (saved?.place) setPlace(saved.place);
            if (saved?.unit === "c" || saved?.unit === "f") setUnit(saved.unit);
            setDark(
                typeof saved?.dark === "boolean"
                    ? saved.dark
                    : window.matchMedia("(prefers-color-scheme: dark)").matches,
            );
        } catch {
            // Preferencias dañadas: se usan las de por defecto.
        }
        setReady(true);
    }, []);

    useEffect(() => {
        if (!ready) return;
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ place, unit, dark }));
    }, [ready, place, unit, dark]);

    // Pedir el clima cada vez que cambia el lugar.
    useEffect(() => {
        if (!ready) return;
        const controller = new AbortController();
        setStatus("loading");
        getWeather(place, controller.signal)
            .then((result) => {
                setData(result);
                setStatus("ready");
            })
            .catch((err) => {
                if (err.name === "AbortError") return;
                setError(err.message || "No se pudo obtener el clima.");
                setStatus("error");
            });
        return () => controller.abort();
    }, [place, ready, reloadKey]);

    useEffect(() => {
        if (!notice) return;
        const timer = setTimeout(() => setNotice(""), 6000);
        return () => clearTimeout(timer);
    }, [notice]);

    const locate = useCallback(() => {
        if (!navigator.geolocation) {
            setNotice("Tu navegador no permite obtener la ubicación.");
            return;
        }
        setLocating(true);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setLocating(false);
                setPlace({
                    name: "Mi ubicación",
                    region: "",
                    lat: pos.coords.latitude,
                    lon: pos.coords.longitude,
                });
            },
            () => {
                setLocating(false);
                setNotice("No se pudo obtener tu ubicación. Revisa el permiso del navegador.");
            },
            { timeout: 10000 },
        );
    }, []);

    const kind = data ? describeWeather(data.current.code).kind : "clear";
    const background = themeClasses(kind, data ? data.current.isDay : true, dark);

    return (
        <main className={`min-h-dvh bg-gradient-to-br ${background} transition-colors duration-700`}>
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-8 sm:py-8">
                <header className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-3 text-white">
                        <Image
                            src="/brand/logo-icon.svg"
                            alt=""
                            width={40}
                            height={40}
                            unoptimized
                            priority
                        />
                        <span className="text-3xl font-extrabold tracking-tight">nubi</span>
                    </div>
                    <div className="order-last flex w-full justify-center sm:order-none sm:w-auto sm:flex-1">
                        <SearchBar onSelect={setPlace} />
                    </div>
                    <div className="ml-auto sm:ml-0">
                        <Controls
                            unit={unit}
                            dark={dark}
                            locating={locating}
                            onLocate={locate}
                            onToggleDark={() => setDark((v) => !v)}
                            onToggleUnit={() => setUnit((u) => (u === "c" ? "f" : "c"))}
                        />
                    </div>
                </header>

                {notice && (
                    <p role="status" className="rounded-2xl border border-white/25 bg-white/15 px-4 py-3 text-sm text-white backdrop-blur-xl">
                        {notice}
                    </p>
                )}

                {status === "loading" && <Skeleton />}

                {status === "error" && (
                    <Card className="flex flex-col items-center gap-4 p-10 text-center text-white">
                        <IconAlertTriangle size={40} aria-hidden="true" />
                        <p className="text-xl">{error}</p>
                        <p className="text-white/70">Revisa tu conexión a internet e inténtalo de nuevo.</p>
                        <button
                            type="button"
                            onClick={() => setReloadKey((k) => k + 1)}
                            className="flex items-center gap-2 rounded-full bg-white/20 px-5 py-2 transition hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                        >
                            <IconRefresh size={18} aria-hidden="true" />
                            Reintentar
                        </button>
                    </Card>
                )}

                {status === "ready" && data && (
                    <div className="grid gap-6 lg:grid-cols-[minmax(320px,380px)_1fr]">
                        <CurrentWeather place={place} data={data} unit={unit} />
                        <div className="flex flex-col gap-6">
                            <Highlights data={data} unit={unit} />
                            <Forecast data={data} unit={unit} />
                        </div>
                    </div>
                )}

                <footer className="flex flex-col items-center gap-2 pt-4 text-center text-sm text-white/80 sm:flex-row sm:justify-between sm:text-left">
                    <p>
                        © {new Date().getFullYear()} Nubi · Código abierto · Hecho con ❤️ por Eddy Moya
                    </p>
                    <p className="flex items-center gap-3">
                        <a
                            href="https://open-meteo.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="underline decoration-white/40 underline-offset-2 hover:decoration-white"
                        >
                            Datos del clima: Open-Meteo
                        </a>
                        <a
                            href="https://github.com/WopCode"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className="hover:text-white"
                        >
                            <IconBrandGithubFilled size={24} />
                        </a>
                    </p>
                </footer>
            </div>
        </main>
    );
}
