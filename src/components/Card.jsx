// Tarjeta con efecto de vidrio, el estilo común de toda la app.
export default function Card({ as: Tag = "section", className = "", children, ...props }) {
    return (
        <Tag
            className={`rounded-3xl border border-white/25 bg-white/15 shadow-lg shadow-black/10 backdrop-blur-xl ${className}`}
            {...props}
        >
            {children}
        </Tag>
    );
}
