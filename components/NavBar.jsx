"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
    const pathname = usePathname();

    const linkClass = (path) =>
        pathname === path ? "nav-link active" : "nav-link";

    return (
        <nav className="navbar">
            <div className="nav-logo">Cloud & Cyber Future</div>

            <div className="nav-links">
                <Link href="/" className={linkClass("/")}>
                    Start
                </Link>
                <Link href="/projekt" className={linkClass("/projekt")}>
                    Projekt
                </Link>
                <Link href="/framtidsplan" className={linkClass("/framtidsplan")}>
                    Framtidsplan
                </Link>
            </div>
        </nav>
    );
}