"use client";

import { useState } from "react";

export default function HomePage() {
    const [showMore, setShowMore] = useState(false);
    const [themeMessage, setThemeMessage] = useState("Framtiden börjar nu.");

    const handleToggleText = () => {
        setShowMore(!showMore);
    };

    const handleChangeMessage = () => {
        if (themeMessage === "Framtiden börjar nu.") {
            setThemeMessage("Målet är cloud, säkerhet och verkliga projekt.");
        } else {
            setThemeMessage("Framtiden börjar nu.");
        }

    };

    return (
        <section className="hero">
            <h1>Framtiden som Cloud & Cybersecurity Engineer</h1>

            <p className="hero-intro">
                Den här webbplatsen visar min framtidsvision inom cloud engineering,
                cloud security och cybersäkerhet, med fokus på att arbeta med säkra
                system och moderna molnmiljöer.
            </p>

            <p className="highlight-message">{themeMessage}</p>

            <div className="hero-buttons">
                <button className="btn-primary" onClick={handleToggleText}>
                    {showMore ? "Visa mindre" : "Visa mer om min riktning"}
                </button>

                <button className="btn-outline" onClick={handleChangeMessage}>
                    Byt budskap
                </button>
            </div>

            <div className="hero-grid">
                <div className="hero-box">
                    <h2>Vem är jag idag</h2>
                    <p>
                        Jag studerar till molnutvecklare och är särskilt intresserad av cybersäkerhet, cloud security, drift och
                        tekniska miljöer därsäkerhet och stabilitet är viktiga.
                    </p>
                </div>

                <div className="hero-box">
                    <h2>Vart jag vill</h2>
                    <p>
                        I framtiden vill jag arbeta som Cloud Engineer eller Cloud Security
                        Engineer och bygga upp verklig erfarenhet inom säkra molnmiljöer.
                    </p>
                </div>
            </div>

            {showMore && (
                <div className="extra-section">
                    <h2>Långsiktig vision</h2>
                    <p>
                        På längre sikt vill jag arbeta med att designa, implementera och
                        förbättra säkra molnmiljöer. Jag är särskilt intresserad av hur man
                        kan bygga stabila system, analysera säkerhetsrisker och arbeta med
                        övervakning och incidenthantering i moderna IT-miljöer.
                    </p>
                </div>
            )}

        </section>
    );

}    