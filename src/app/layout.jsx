import { Raleway } from "next/font/google";
import "./globals.css";

const raleway = Raleway({ subsets: ["latin"] });

export const metadata = {
    title: "Nubi · El clima de tu ciudad",
    description:
        "Nubi muestra el clima actual y el pronóstico de 7 días de tu ciudad o de cualquier otra.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body className={raleway.className}>{children}</body>
        </html>
    );
}
