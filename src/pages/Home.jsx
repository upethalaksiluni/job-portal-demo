import { useState } from "react";
import { useNavigate } from "react-router-dom";
import JobCard from "../components/job/JobCard";
import CompanyCard from "../components/company/CompanyCard";
import Button from "../components/common/Button";
import { useJobs } from "../hooks/useJobs";
import { COMPANIES } from "../data/jobs.mock";

function Home() {
    const navigate = useNavigate();
    const [searchValue, setSearchValue] = useState("");
    const { featuredJobs } = useJobs();

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/jobs${searchValue ? `?q=${encodeURIComponent(searchValue)}` : ""}`);
    };

    const TRENDING = ["React Developer", "Product Designer", "DevOps", "Data Scientist", "Node.js"];

    return (
        <div>
            <section className="hero">
                <div className="container">
                    <div className="hero__content">
                        <div className="hero__eyebrow">
                            <span>🚀</span>
                            <span>Over 1,200 new jobs posted this week</span>
                        </div>

                        <h1 className="hero__title">
                            Find Your <span>Dream Job</span>
                            <br />
                            in Sri Lanka & Beyond
                        </h1>

                        <p className="hero__subtitle">
                            Discover top companies hiring now. Connect with your next career opportunity in tech, design, and more.
                        </p>

                        <form onSubmit={handleSearch} className="hero__search-box">
                            <div className="hero__search-field">
                                <span className="hero__search-icon">🔍</span>
                                <input
                                    className="hero__search-input"
                                    type="text"
                                    placeholder="Search jobs, companies, skills..."
                                    value={searchValue}
                                    onChange={(e) => setSearchValue(e.target.value)}
                                />
                            </div>
                            <Button type="submit" variant="primary" size="lg">
                                Search Jobs
                            </Button>
                        </form>

                        <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "var(--font-size-sm)", marginBottom: "var(--space-8)" }}>
                            <span style={{ marginRight: "var(--space-3)" }}>Trending:</span>
                            {TRENDING.map((t) => (
                                <button
                                    key={t}
                                    onClick={() => navigate(`/jobs?q=${encodeURIComponent(t)}`)}
                                    style={{
                                        background: "rgba(255,255,255,0.1)",
                                        border: "1px solid rgba(255,255,255,0.15)",
                                        color: "rgba(255,255,255,0.85)",
                                        padding: "3px 12px",
                                        borderRadius: "999px",
                                        cursor: "pointer",
                                        marginRight: "8px",
                                        marginBottom: "8px",
                                        fontSize: "var(--font-size-xs)",
                                        fontFamily: "inherit",
                                        transition: "all 0.2s",
                                    }}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>

                        <div className="hero__stats">
                            {[
                                { value: "12K+", label: "Active Jobs" },
                                { value: "4.2K+", label: "Companies" },
                                { value: "98K+", label: "Job Seekers" },
                                { value: "88%", label: "Hire Rate" },
                            ].map((s) => (
                                <div key={s.label} className="hero__stat">
                                    <span className="hero__stat-value">{s.value}</span>
                                    <span className="hero__stat-label">{s.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" style={{ paddingTop: "var(--space-20)" }}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-eyebrow">⭐ Featured</span>
                        <h2 className="section-title">Featured Opportunities</h2>
                        <p className="section-desc">
                            Handpicked jobs from top-tier companies actively hiring right now.
                        </p>
                    </div>
                    <div className="grid-2" style={{ marginBottom: "var(--space-8)" }}>
                        {featuredJobs.map((job) => (
                            <JobCard key={job.id} job={job} featured />
                        ))}
                    </div>
                    <div style={{ textAlign: "center" }}>
                        <Button variant="secondary" size="lg" onClick={() => navigate("/jobs")}>
                            Browse All Jobs →
                        </Button>
                    </div>
                </div>
            </section>

            <section className="section" style={{ background: "var(--color-white)", borderTop: "1px solid var(--color-border-light)", borderBottom: "1px solid var(--color-border-light)" }}>
                <div className="container">
                    <div className="section-header section-header--center">
                        <span className="section-eyebrow">🏢 Companies</span>
                        <h2 className="section-title">Top Companies Hiring</h2>
                        <p className="section-desc" style={{ margin: "0 auto" }}>
                            Join innovative teams shaping the future of technology.
                        </p>
                    </div>
                    <div className="grid-3">
                        {COMPANIES.map((c) => (
                            <CompanyCard key={c.id} company={c} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div
                        style={{
                            background: "linear-gradient(135deg, var(--color-primary) 0%, #1d4ed8 100%)",
                            borderRadius: "var(--radius-2xl)",
                            padding: "var(--space-14) var(--space-12)",
                            textAlign: "center",
                            position: "relative",
                            overflow: "hidden",
                        }}
                    >
                        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08), transparent 60%)" }} />
                        <div style={{ position: "relative" }}>
                            <h2 style={{ fontSize: "var(--font-size-3xl)", fontWeight: 800, color: "white", letterSpacing: "-0.03em", marginBottom: "var(--space-3)" }}>
                                Ready to find your next role?
                            </h2>
                            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "var(--font-size-lg)", marginBottom: "var(--space-8)" }}>
                                Create a free profile and let top companies find you.
                            </p>
                            <div style={{ display: "flex", gap: "var(--space-4)", justifyContent: "center", flexWrap: "wrap" }}>
                                <Button
                                    variant="ghost"
                                    size="xl"
                                    style={{ background: "white", color: "var(--color-primary)", borderColor: "white" }}
                                    onClick={() => navigate("/register")}
                                >
                                    Get Started Free
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="xl"
                                    style={{ color: "white", borderColor: "rgba(255,255,255,0.4)" }}
                                    onClick={() => navigate("/jobs")}
                                >
                                    Browse Jobs
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;