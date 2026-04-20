import "./globals.css"; // Importerar global CSS för hela webbplatsen
import NavBar from "../components/NavBar"; // Navigation som visas på alla sidor

export const metadata = {
    title: "Framtiden som Cloud & Cybersecurity Engineer",
    description: "Min resa mot cloud, cybersäkerhet",
};

export default function RootLayout({ children }) {
    return (
        <html lang="sv">
            <body>
                <NavBar /> {/* Navigationen visas på alla sidor */}
                <main className="page-container">{children}</main> {/* Här renderas innehållet från varje sida */}
            </body>
        </html>
    );
} 