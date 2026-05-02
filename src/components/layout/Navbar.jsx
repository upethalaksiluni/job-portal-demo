import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Button from "../common/Button";

const NAV_LINKS = [
    { label: "Find Jobs", to: "/jobs" },
    { label: "Companies", to: "/companies" },
    { label: "Dashboard", to: "/dashboard" },
];

function Navbar({ user, onLogout }) {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar__inner">
                <Link to="/" className="navbar__logo">
                    <div className="navbar__logo-mark">H</div>
                    <span className="navbar__logo-text">Hire<span>Hub</span></span>
                </Link>

                <div className="navbar__nav">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={`navbar__link${location.pathname === link.to ? " navbar__link--active" : ""}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="navbar__actions">
                    {user ? (
                        <>
                            <Link to="/dashboard" className="navbar__avatar" title={user.name}>
                                {user.avatar}
                            </Link>
                            <Button variant="ghost" size="sm" onClick={onLogout}>
                                Logout
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">
                                <Button variant="ghost" size="sm">Sign In</Button>
                            </Link>
                            <Link to="/register">
                                <Button variant="primary" size="sm">Post a Job</Button>
                            </Link>
                        </>
                    )}
                </div>

                <button
                    className="navbar__hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? "✕" : "☰"}
                </button>
            </div>

            {menuOpen && (
                <div
                    style={{
                        position: "absolute",
                        top: "var(--nav-height)",
                        left: 0,
                        right: 0,
                        background: "var(--color-white)",
                        borderBottom: "1px solid var(--color-border-light)",
                        padding: "var(--space-4) var(--space-6)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "var(--space-2)",
                        zIndex: "var(--z-dropdown)",
                        boxShadow: "var(--shadow-lg)",
                    }}
                >
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={`navbar__link${location.pathname === link.to ? " navbar__link--active" : ""}`}
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    {!user && (
                        <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-2)" }}>
                            <Link to="/login" onClick={() => setMenuOpen(false)}>
                                <Button variant="ghost" size="sm">Sign In</Button>
                            </Link>
                            <Link to="/register" onClick={() => setMenuOpen(false)}>
                                <Button variant="primary" size="sm">Get Started</Button>
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
}

export default Navbar;