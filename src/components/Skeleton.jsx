import Card from "./Card";

const PULSE = "animate-pulse rounded-xl bg-white/20";

export default function Skeleton() {
    return (
        <div className="grid gap-6 lg:grid-cols-[minmax(320px,380px)_1fr]" aria-busy="true" aria-label="Cargando el clima">
            <Card className="flex flex-col items-center gap-6 p-8">
                <div className={`${PULSE} h-6 w-40`} />
                <div className={`${PULSE} h-44 w-44 rounded-full`} />
                <div className={`${PULSE} h-24 w-48`} />
                <div className={`${PULSE} h-6 w-32`} />
            </Card>
            <div className="flex flex-col gap-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }, (_, i) => (
                        <Card as="div" key={i} className="p-5">
                            <div className={`${PULSE} h-24 w-full`} />
                        </Card>
                    ))}
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                    {Array.from({ length: 7 }, (_, i) => (
                        <Card as="div" key={i} className="p-4">
                            <div className={`${PULSE} h-28 w-full`} />
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
