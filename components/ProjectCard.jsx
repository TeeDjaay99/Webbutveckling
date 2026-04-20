"use client";

export default function ProjectCard({
    title,
    year,
    category,
    description,
    status,
    link,
}) {
    const handleReadMore = () => {
        if (title === "AWS Honeypot & Attackanalys") {
            alert(
                "I detta projekt satte jag upp en honeypot i AWS, öppnade portar och analyserade inkommande trafik för att förstå attacker i verkligheten."
            );
        } else {
            alert(`Det här projektet heter: ${title}`);
        }
    };

    return (
        <article className="project-card">
            <div className="project-top">
                <span className="project-tag">{category}</span>
                <span className="project-status">{status}</span>
            </div>

            <h3>{title}</h3>
            <p className="project-year">{year}</p>
            <p>{description}</p>

            {link && (
                <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                >
                    {title.includes("Honeypot")
                        ? "se honeypot-projektet på Github"
                        : "Visa projekt"}
                </a>
            )}

        </article>
    );
}