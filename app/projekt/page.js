"use client";

import { useMemo, useState } from "react";
import ProjectCard from "../../components/ProjectCard";

const projects = [
    {
        title: "Cloud Security Dashboard",
        year: "2028",
        category: "Cloud Security",
        type: "security",
        status: "Planerad",
        description:
            "En dashboard som visar säkerhetsstatus i molnet, exempelvis varningar, felkonfigurationer och rekommendationer.",
    },
    {
        title: "Automatiserad SOC-assistent",
        year: "2029",
        category: "Cybersäkerhet",
        type: "security",
        status: "Idé",
        description:
            "Ett verktyg som hjälper analytiker att filtrera larm, prioritera incidenter och få bättre överblick i säkerhetsarbetet.",
    },
    {
        title: "AWS Honeypot & Attackanalys",
        year: "2025",
        category: "Cybersäkerhet",
        type: "security",
        status: "Genomförd",
        description:
            "Ett praktiskt projekt där jag satte upp en honeypot i AWS för att fånga attacker, analysera trafik och studera angripares beteenden.",
        link: "https://github.com/TeeDjaay99/Regional-Honeypot-Analysis",
    },
    {
        title: "Infrastructure as Code Library",
        year: "2027",
        category: "Cloud Engineering",
        type: "cloud",
        status: "Planerad",
        description:
            "Ett bibliotek av återanvändbara IaC-moduler för att snabbt sätta upp säkra och strukturerade molnmiljöer.",
    },
    {
        title: "Lärplattform för nybörjare i IT-säkerhet",
        year: "2028",
        category: "Utbildning",
        type: "security",
        status: "Idé",
        description:
            "En plattform med enkla övningar som introducerar nätverk, moln och cybersäkerhet på ett begripligt sätt.",
    },
];

export default function ProjectsPage() { // State för att hantera filter och sökterm
    const [filter, setFilter] = useState("alla");
    const [searchTerm, setSearchTerm] = useState("");

    const filteredProjects = useMemo(() => { // Filterar projekt baserat på filter och sökfält
        return projects.filter((project) => {
            const matchesFilter = filter === 'alla' || project.type === filter; // Filterar på kategori 
            const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || // Sökfunktion (titel + kategori)
                project.category.toLowerCase().includes(searchTerm.toLowerCase());

            return matchesFilter && matchesSearch;
        });
    }, [filter, searchTerm]);

    return (
        <section>
            <h1>Framtida projekt inom cloud, säkerhet</h1>
            <p>
                Här visar jag exempel på projekt jag vill arbeta med i framtiden. De
                speglar mina intressen inom cloud engineering, cloud security och
                cybersäkerhet.
            </p>

            <div className="controls">
                <input
                    type="text"
                    placeholder="Sök projekt eller kategori..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />

                <div className="filter-bar">
                    <button
                        className={filter === "alla" ? "btn-primary" : "brn-outline"}
                        onClick={() => setFilter("alla")}
                    >
                        Alla
                    </button>

                    <button
                        className={filter === "cloud" ? "btn-primary" : "btn-outline"}
                        onClick={() => setFilter("cloud")}
                    >
                        Cloud
                    </button>

                    <button
                        className={filter === "security" ? "btn-primary" : "btn-outline"}
                        onClick={() => setFilter("security")}
                    >
                        Säkerhet
                    </button>
                </div>
            </div>

            <div className="project-grid">
                {filteredProjects.length > 0 ? (
                    filteredProjects.map((project) => (
                        <ProjectCard key={project.title} {...project} />
                    ))
                ) : (
                    <p className="feedback-warning">
                        Inga projekt matchade din sökning eller filtrering.
                    </p>
                )}
            </div>

        </section>
    );
}