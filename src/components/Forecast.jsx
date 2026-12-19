import { IconDroplet } from "@tabler/icons-react";
import { shortWeekday, temp } from "@/lib/format";
import { describeWeather } from "@/lib/weather";
import Card from "./Card";
import WeatherIcon from "./WeatherIcon";

export default function Forecast({ data, unit }) {
    return (
        <section aria-labelledby="pronostico">
            <h2 id="pronostico" className="mb-3 text-xl font-medium text-white">
                Pronóstico de 7 días
            </h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                {data.days.map((day, i) => {
                    const { label, kind } = describeWeather(day.code);
                    return (
                        <li key={day.date}>
                            <Card
                                as="div"
                                className="flex h-full flex-col items-center gap-1 px-2 py-4 text-center text-white"
                            >
                                <span className="text-sm font-medium">
                                    {i === 0 ? "Hoy" : shortWeekday(day.date)}
                                </span>
                                <WeatherIcon kind={kind} title={label} className="h-12 w-12" />
                                <span className="text-lg font-light">{temp(day.max, unit)}°</span>
                                <span className="text-sm text-white/70">{temp(day.min, unit)}°</span>
                                {day.rainChance != null && day.rainChance > 0 && (
                                    <span className="mt-1 flex items-center gap-1 text-xs text-sky-200">
                                        <IconDroplet size={12} aria-hidden="true" />
                                        {day.rainChance}%
                                    </span>
                                )}
                            </Card>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
