"use client";

import { IconMapPin, IconSearch } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { searchPlaces } from "@/lib/weather";

export default function SearchBar({ onSelect }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [open, setOpen] = useState(false);
    const [status, setStatus] = useState("idle"); // idle | loading | empty | error
    const boxRef = useRef(null);

    // Búsqueda con retardo para no consultar en cada tecla.
    useEffect(() => {
        const text = query.trim();
        if (text.length < 2) {
            setResults([]);
            setStatus("idle");
            return;
        }
        const controller = new AbortController();
        setStatus("loading");
        const timer = setTimeout(async () => {
            try {
                const found = await searchPlaces(text, controller.signal);
                setResults(found);
                setStatus(found.length ? "idle" : "empty");
                setOpen(true);
            } catch (err) {
                if (err.name !== "AbortError") setStatus("error");
            }
        }, 300);
        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [query]);

    // Cerrar al hacer clic fuera.
    useEffect(() => {
        function onClick(e) {
            if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
        }
        document.addEventListener("mousedown", onClick);
        return () => document.removeEventListener("mousedown", onClick);
    }, []);

    function choose(place) {
        onSelect(place);
        setQuery("");
        setResults([]);
        setOpen(false);
    }

    function onSubmit(e) {
        e.preventDefault();
        if (results[0]) choose(results[0]);
    }

    return (
        <div ref={boxRef} className="relative w-full max-w-xl">
            <form onSubmit={onSubmit} role="search" className="relative">
                <IconSearch
                    size={20}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/70"
                />
                <input
                    type="search"
                    name="search"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setOpen(true);
                    }}
                    onFocus={() => setOpen(true)}
                    onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
                    placeholder="Buscar una ciudad..."
                    aria-label="Buscar una ciudad"
                    autoComplete="off"
                    className="h-11 w-full rounded-full border border-white/25 bg-white/15 pl-11 pr-4 text-white placeholder-white/60 shadow-md shadow-black/10 backdrop-blur-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                />
            </form>

            {open && query.trim().length >= 2 && (
                <ul className="absolute left-0 right-0 top-14 z-20 overflow-hidden rounded-2xl border border-white/25 bg-slate-900/80 text-white shadow-xl backdrop-blur-xl">
                    {status === "loading" && (
                        <li className="px-4 py-3 text-sm text-white/70">Buscando...</li>
                    )}
                    {status === "empty" && (
                        <li className="px-4 py-3 text-sm text-white/70">Sin resultados.</li>
                    )}
                    {status === "error" && (
                        <li className="px-4 py-3 text-sm text-red-300">
                            No se pudo buscar. Revisa tu conexión.
                        </li>
                    )}
                    {results.map((place) => (
                        <li key={place.id}>
                            <button
                                type="button"
                                onClick={() => choose(place)}
                                className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-white/15 focus:bg-white/15 focus:outline-none"
                            >
                                <IconMapPin size={18} className="shrink-0 text-white/70" />
                                <span>
                                    <span className="font-medium">{place.name}</span>
                                    {place.region && (
                                        <span className="block text-xs text-white/60">{place.region}</span>
                                    )}
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
