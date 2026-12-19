import {
    IconDroplet,
    IconEye,
    IconGauge,
    IconSunHigh,
    IconSunrise,
    IconSunset,
    IconWind,
} from "@tabler/icons-react";
import { clock, compass, distance, uvLevel, wind } from "@/lib/format";
import Card from "./Card";

function Tile({ icon: Icon, title, children, note }) {
    return (
        <Card as="div" className="flex flex-col gap-2 p-5 text-white">
            <div className="flex items-center gap-2 text-sm text-white/75">
                <Icon size={18} aria-hidden="true" />
                {title}
            </div>
            <div className="text-3xl font-light">{children}</div>
            {note && <div className="text-sm text-white/70">{note}</div>}
        </Card>
    );
}

export default function Highlights({ data, unit }) {
    const { current, days } = data;
    const today = days[0];
    const w = wind(current.windSpeed, unit);
    const vis = distance(current.visibilityKm, unit);

    return (
        <section aria-labelledby="destacados">
            <h2 id="destacados" className="mb-3 text-xl font-medium text-white">
                Lo más destacado de hoy
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <Tile icon={IconWind} title="Viento" note={compass(current.windDirection)}>
                    {w.value} <span className="text-lg">{w.unit}</span>
                </Tile>
                <Tile icon={IconDroplet} title="Humedad" note={humidityNote(current.humidity)}>
                    {current.humidity}
                    <span className="text-lg">%</span>
                </Tile>
                <Tile icon={IconSunHigh} title="Índice UV" note={uvLevel(today.uv)}>
                    {today.uv == null ? "–" : Math.round(today.uv)}
                </Tile>
                <Tile icon={IconEye} title="Visibilidad">
                    {vis.value} <span className="text-lg">{vis.unit}</span>
                </Tile>
                <Tile icon={IconGauge} title="Presión">
                    {current.pressure == null ? "–" : Math.round(current.pressure)}{" "}
                    <span className="text-lg">hPa</span>
                </Tile>
                <Card as="div" className="flex flex-col gap-2 p-5 text-white">
                    <div className="text-sm text-white/75">Sol</div>
                    <div className="flex items-center gap-3 text-2xl font-light">
                        <IconSunrise size={22} aria-label="Salida del sol" />
                        {clock(today.sunrise)}
                    </div>
                    <div className="flex items-center gap-3 text-2xl font-light">
                        <IconSunset size={22} aria-label="Puesta del sol" />
                        {clock(today.sunset)}
                    </div>
                </Card>
            </div>
        </section>
    );
}

function humidityNote(h) {
    if (h == null) return "";
    if (h < 30) return "Seco";
    if (h < 60) return "Confortable";
    if (h < 80) return "Húmedo";
    return "Muy húmedo";
}
