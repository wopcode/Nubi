import { IconMapPinFilled } from "@tabler/icons-react";
import { longDate, temp } from "@/lib/format";
import { describeWeather } from "@/lib/weather";
import Card from "./Card";
import WeatherIcon from "./WeatherIcon";

export default function CurrentWeather({ place, data, unit }) {
    const { current, days, timezone } = data;
    const { label, kind } = describeWeather(current.code);
    const today = days[0];

    return (
        <Card className="flex flex-col items-center justify-between gap-6 p-8 text-center text-white">
            <div>
                <div className="flex items-center justify-center gap-2 text-xl font-medium">
                    <IconMapPinFilled size={20} aria-hidden="true" />
                    <h1>{place.name}</h1>
                </div>
                {place.region && <p className="text-sm text-white/70">{place.region}</p>}
                <p className="mt-1 text-sm text-white/80">{longDate(timezone)}</p>
            </div>

            <WeatherIcon kind={kind} isDay={current.isDay} title={label} className="h-44 w-44 drop-shadow-lg" />

            <div>
                <p className="text-8xl font-thin leading-none sm:text-9xl">
                    {temp(current.temp, unit)}°
                    <span className="text-4xl align-top">{unit.toUpperCase()}</span>
                </p>
                <p className="mt-3 text-3xl font-light">{label}</p>
                <p className="mt-2 text-white/80">
                    Sensación térmica {temp(current.feelsLike, unit)}°
                </p>
                <p className="mt-1 text-white/80">
                    Máx. {temp(today.max, unit)}° · Mín. {temp(today.min, unit)}°
                </p>
            </div>
        </Card>
    );
}
