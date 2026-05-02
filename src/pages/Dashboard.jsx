import { useState } from "react";
import { useAppliedJobs } from "../hooks/useJobs";
import ProfileForm from "../components/profile/ProfileForm";
import Button from "../components/common/Button";
import { Link } from "react-router-dom";

const TABS = [
    { id: "applications", label: "My Applications", icon: "📋" },
    { id: "profile", label: "Edit Profile", icon: "👤" },
    { id: "saved", label: "Saved Jobs", icon: "🔖" },
];

const MOCK_USER = { name: "Ashan Perera", email: "ashan@example.com", avatar: "AP" };

function Dashboard() {
    const [activeTab, setActiveTab] = useState("applications");
    const { appliedJobs, withdrawApplication } = useAppliedJobs();

    const statusColors = {
        Applied: "badge--primary",
        "Under Review": "badge--warning",
        Interview: "badge--success",
        Rejected: "badge--error",
    };

    const getStatus = (i) => {
        const statuses = ["Applied", "Under Review", "Interview", "Applied"];
        return statuses[i % statuses.length];
    };

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="page-header">
                    <h1 className="page-header__title">My Dashboard</h1>
                    <p className="page-header__subtitle">Track your applications and manage your profile</p>
                </div>

                <div className="dashboard-layout">
                    <aside className="dashboard-sidebar">
                        <div className="profile-avatar-block">
                            <div className="profile-avatar">{MOCK_USER.avatar}</div>
                            <div>
                                <div className="profile-name">{MOCK_USER.name}</div>
                                <div className="profile-email">{MOCK_USER.email}</div>
                            </div>
                        </div>

                        <nav style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)", marginBottom: "var(--space-6)" }}>
                            {TABS.map((tab) => (
                                <button
                                    key={tab.id}
                                    className={`dash-nav__item${activeTab === tab.id ? " dash-nav__item--active" : ""}`}
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    <span className="dash-nav__icon">{tab.icon}</span>
                                    {tab.label}
                                </button>
                            ))}
                        </nav>

                        <div style={{ borderTop: "1px solid var(--color-border-light)", paddingTop: "var(--space-4)" }}>
                            <Link to="/jobs">
                                <Button variant="primary" full size="sm">Browse Jobs →</Button>
                            </Link>
                        </div>
                    </aside>

                    <main>
                        {activeTab === "applications" && (
                            <div className="animate-fade-in">
                                <div className="dash-stats">
                                    <div className="stat-card">
                                        <div className="stat-card__icon">📋</div>
                                        <div className="stat-card__value">{appliedJobs.length}</div>
                                        <div className="stat-card__label">Applications</div>
                                    </div>
                                    <div className="stat-card">
                                        <div className="stat-card__icon">👀</div>
                                        <div className="stat-card__value">{Math.max(0, appliedJobs.length - 1)}</div>
                                        <div className="stat-card__label">Profile Views</div>
                                    </div>
                                    <div className="stat-card">
                                        <div className="stat-card__icon">🎯</div>
                                        <div className="stat-card__value">{appliedJobs.length > 0 ? 1 : 0}</div>
                                        <div className="stat-card__label">Interviews</div>
                                    </div>
                                </div>

                                <div style={{ background: "var(--color-white)", border: "1px solid var(--color-border-light)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)" }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-5)" }}>
                                        <h3 style={{ fontWeight: 700, fontSize: "var(--font-size-lg)", color: "var(--color-text-primary)" }}>
                                            Applications
                                        </h3>
                                        <span className="badge badge--neutral">{appliedJobs.length} total</span>
                                    </div>

                                    {appliedJobs.length === 0 ? (
                                        <div className="empty-state" style={{ padding: "var(--space-12) var(--space-6)" }}>
                                            <span className="empty-state__icon">📭</span>
                                            <h3 className="empty-state__title">No applications yet</h3>
                                            <p className="empty-state__desc">Start applying to jobs and track your progress here.</p>
                                            <Link to="/jobs">
                                                <Button variant="primary">Browse Jobs</Button>
                                            </Link>
                                        </div>
                                    ) : (
                                        appliedJobs.map((job, i) => {
                                            const status = getStatus(i);
                                            return (
                                                <div key={job.id} className="applied-job-row">
                                                    <div className="applied-job-row__logo">{job.companyLogo}</div>
                                                    <div className="applied-job-row__info">
                                                        <div className="applied-job-row__title">{job.title}</div>
                                                        <div className="applied-job-row__company">{job.company} · {job.location}</div>
                                                    </div>
                                                    <span className={`badge ${statusColors[status]}`}>{status}</span>
                                                    <span className="applied-job-row__date">{job.appliedAt}</span>
                                                    <button
                                                        onClick={() => withdrawApplication(job.id)}
                                                        style={{
                                                            fontSize: "var(--font-size-xs)",
                                                            color: "var(--color-text-tertiary)",
                                                            background: "none",
                                                            border: "none",
                                                            cursor: "pointer",
                                                            padding: "0",
                                                            flexShrink: 0,
                                                        }}
                                                        title="Withdraw application"
                                                    >
                                                        ✕
                                                    </button>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === "profile" && (
                            <div className="animate-fade-in" style={{ background: "var(--color-white)", border: "1px solid var(--color-border-light)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)" }}>
                                <h3 style={{ fontWeight: 700, fontSize: "var(--font-size-lg)", marginBottom: "var(--space-6)", color: "var(--color-text-primary)" }}>
                                    Edit Profile
                                </h3>
                                <ProfileForm user={MOCK_USER} />
                            </div>
                        )}

                        {activeTab === "saved" && (
                            <div className="animate-fade-in" style={{ background: "var(--color-white)", border: "1px solid var(--color-border-light)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)" }}>
                                <div className="empty-state" style={{ padding: "var(--space-12) var(--space-6)" }}>
                                    <span className="empty-state__icon">🔖</span>
                                    <h3 className="empty-state__title">No saved jobs</h3>
                                    <p className="empty-state__desc">Bookmark jobs to save them for later and apply when you're ready.</p>
                                    <Link to="/jobs">
                                        <Button variant="primary">Find Jobs to Save</Button>
                                    </Link>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;