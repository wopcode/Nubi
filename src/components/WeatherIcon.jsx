// Íconos del clima dibujados en SVG (sin imágenes externas).
const CLOUD = (
    <g>
        <circle cx="22" cy="40" r="9" />
        <circle cx="32" cy="33" r="12" />
        <circle cx="44" cy="40" r="9" />
        <rect x="22" y="40" width="22" height="9" />
    </g>
);

function Sun({ cx, cy, r, rays = true }) {
    const angles = [0, 45, 90, 135, 180, 225, 270, 315];
    return (
        <g>
            {rays && (
                <g className="nubi-spin" stroke="#FBBF24" strokeWidth="2.6" strokeLinecap="round">
                    {angles.map((a) => {
                        const rad = (a * Math.PI) / 180;
                        const x1 = cx + Math.cos(rad) * (r + 4);
                        const y1 = cy + Math.sin(rad) * (r + 4);
                        const x2 = cx + Math.cos(rad) * (r + 8);
                        const y2 = cy + Math.sin(rad) * (r + 8);
                        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} />;
                    })}
                </g>
            )}
            <circle cx={cx} cy={cy} r={r} fill="#FBBF24" />
        </g>
    );
}

function Moon({ cx, cy, r }) {
    // Luna creciente: círculo menos otro desplazado.
    const id = `moon-${cx}-${cy}`;
    return (
        <g>
            <mask id={id}>
                <rect width="64" height="64" fill="white" />
                <circle cx={cx + r * 0.55} cy={cy - r * 0.35} r={r * 0.9} fill="black" />
            </mask>
            <circle cx={cx} cy={cy} r={r} fill="#FDE68A" mask={`url(#${id})`} />
        </g>
    );
}

function Stars() {
    return (
        <g fill="#FEF9C3">
            <circle cx="50" cy="14" r="1.4" />
            <circle cx="56" cy="26" r="1" />
            <circle cx="12" cy="16" r="1.2" />
        </g>
    );
}

function Cloud({ x = 0, y = 0, scale = 1, fill = "#FFFFFF", opacity = 1, className }) {
    return (
        <g
            transform={`translate(${x} ${y}) scale(${scale})`}
            fill={fill}
            opacity={opacity}
            className={className}
        >
            {CLOUD}
        </g>
    );
}

function Drops() {
    const drops = [
        [25, 0],
        [33, 0.5],
        [41, 0.25],
    ];
    return (
        <g stroke="#7DD3FC" strokeWidth="2.4" strokeLinecap="round">
            {drops.map(([x, delay]) => (
                <line
                    key={x}
                    x1={x}
                    y1="53"
                    x2={x - 2}
                    y2="58"
                    className="nubi-fall"
                    style={{ animationDelay: `${delay}s` }}
                />
            ))}
        </g>
    );
}

function Flakes() {
    const flakes = [
        [25, 0],
        [33, 0.6],
        [41, 0.3],
    ];
    return (
        <g fill="#FFFFFF">
            {flakes.map(([x, delay]) => (
                <circle
                    key={x}
                    cx={x}
                    cy="54"
                    r="2"
                    className="nubi-fall"
                    style={{ animationDelay: `${delay}s`, animationDuration: "2.6s" }}
                />
            ))}
        </g>
    );
}

export default function WeatherIcon({ kind, isDay = true, className = "h-16 w-16", title }) {
    let body;
    switch (kind) {
        case "clear":
            body = isDay ? (
                <Sun cx={32} cy={32} r={12} />
            ) : (
                <>
                    <Moon cx={32} cy={32} r={16} />
                    <Stars />
                </>
            );
            break;
        case "partly":
            body = (
                <>
                    {isDay ? <Sun cx={42} cy={24} r={9} /> : <Moon cx={42} cy={22} r={11} />}
                    <Cloud x={-4} y={6} className="nubi-float" />
                </>
            );
            break;
        case "cloudy":
            body = (
                <>
                    <Cloud x={14} y={-2} scale={0.85} fill="#CBD5E1" opacity={0.9} />
                    <Cloud x={-2} y={6} className="nubi-float" />
                </>
            );
            break;
        case "fog":
            body = (
                <>
                    <Cloud y={-6} />
                    <g stroke="#E2E8F0" strokeWidth="2.6" strokeLinecap="round">
                        <line x1="16" y1="48" x2="48" y2="48" />
                        <line x1="22" y1="54" x2="54" y2="54" />
                        <line x1="14" y1="60" x2="40" y2="60" />
                    </g>
                </>
            );
            break;
        case "rain":
            body = (
                <>
                    <Cloud y={-8} fill="#E2E8F0" />
                    <Drops />
                </>
            );
            break;
        case "snow":
            body = (
                <>
                    <Cloud y={-8} fill="#E2E8F0" />
                    <Flakes />
                </>
            );
            break;
        case "storm":
            body = (
                <>
                    <Cloud y={-8} fill="#94A3B8" />
                    <polygon
                        points="34,44 26,56 32,56 29,64 41,50 34,50 38,44"
                        fill="#FBBF24"
                        className="nubi-flash"
                    />
                </>
            );
            break;
        default:
            body = <Cloud y={4} />;
    }

    return (
        <svg
            viewBox="0 0 64 64"
            className={className}
            role={title ? "img" : "presentation"}
            aria-label={title}
            aria-hidden={title ? undefined : true}
        >
            {body}
        </svg>
    );
}
