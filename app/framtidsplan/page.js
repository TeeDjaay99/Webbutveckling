"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "framtidsplan-cloud-cyber";

export default function FuturePlanPage() {
    const [goal, setGoal] = useState(""); // State för formulär
    const [timeline, setTimeline] = useState("1-2 år");
    const [nextStep, setNextStep] = useState("");
    const [focusArea, setFocusArea] = useState("Cloud Engineering");
    const [savedPlan, setSavedPlan] = useState(null);
    const [message, setMessage] = useState("");

    useEffect(() => { // Körs när sidan laddas för att hämta sparad plan
        const storedPlan = localStorage.getItem(STORAGE_KEY);
        if (storedPlan) {
            setSavedPlan(JSON.parse(storedPlan));
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!goal.trim() || !nextStep.trim()) {
            setMessage("Du måste fylla i både mål och nästa steg.");
            return;
        }

        const plan = { // Skapar ett objekt med användarens input
            goal,
            timeline,
            nextStep,
            focusArea,
            savedAt: new Date().toLocaleString("sv-SE"),
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(plan)); // Sparar i localStorage
        setSavedPlan(plan);
        setMessage("Din framtidsplan har sparats i webbläsaren.");

        setTimeout(() => {
            setMessage("");
        }, 3000);
    };

    const handleClear = () => {
        localStorage.removeItem(STORAGE_KEY);
        setSavedPlan(null);
        setGoal("");
        setTimeline("1-2 år");
        setNextStep("");
        setFocusArea("Cloud Engineering");
        setMessage("Den sparade planen har raderats.");
    };

    return (
        <section>
            <h1>Min framtidsplan</h1>
            <p>
                På den här sidan kan jag skriva in mina mål inom cloud engineering,
                cloud security och cybersäkerhet. Informationen sparas lokalt
                i webbläsaren med <code>localStorage</code>.
            </p>

            <form className="future-form" onSubmit={handleSubmit}>
                <label>
                    Mitt viktigaste framtidsmål
                    <textarea
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        placeholder="Exempel: Arbeta som Cloud Security Engineer och bygga stark praktisk erfarenhet."
                    />
                </label>

                <label>
                    Fokusområde
                    <select
                        value={focusArea}
                        onChange={(e) => setFocusArea(e.target.value)}
                    >
                        <option>Cloud Engineering</option>
                        <option>Cloud Security</option>
                        <option>Cybersäkerhet</option>
                    </select>
                </label>

                <label>
                    Tidsram
                    <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                    >
                        <option>1-2 år</option>
                        <option>3-5 år</option>
                        <option>5-10 år</option>
                    </select>
                </label>

                <label>
                    Nästa konkreta steg
                    <input
                        type="text"
                        value={nextStep}
                        onChange={(e) => setNextStep(e.target.value)}
                        placeholder="Exempel: bygga fler projekt inom cloud och säkerhet, fördjupa kunskap i AWS och logganalys, samt skapa en stark och attraktiv portfolio för att visa upp min kunskap."
                    />
                </label>

                <div className="form-buttons">
                    <button type="submit" className="btn-primary">
                        Spara plan
                    </button>

                    <button type="button" className="btn-outline" onClick={handleClear}>
                        Radera sparad plan
                    </button>
                </div>

                {message && <p className="feedback">{message}</p>}
            </form>

            {savedPlan && (
                <div className="saved-plan">
                    <h2>Sparad plan</h2>
                    <p>
                        <strong>Mål:</strong> {savedPlan.goal}
                    </p>
                    <p>
                        <strong>Fokusområde:</strong> {savedPlan.focusArea}
                    </p>
                    <p>
                        <strong>Tidsram:</strong> {savedPlan.timeline}
                    </p>
                    <p>
                        <strong>Nästa steg:</strong> {savedPlan.nextStep}
                    </p>
                    <p className="saved-time">
                        <small>Sparad: {savedPlan.savedAt}</small>
                    </p>
                </div>
            )}
        </section>
    );
}