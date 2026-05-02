import { useParams, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { useJobs, useAppliedJobs } from "../hooks/useJobs";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import Toast from "../components/common/Toast";

function JobDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getJobById } = useJobs();
    const { applyToJob, isApplied } = useAppliedJobs();

    const job = getJobById(id);
    const [showModal, setShowModal] = useState(false);
    const [applying, setApplying] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [coverLetter, setCoverLetter] = useState("");

    if (!job) {
        return (
            <div className="page-wrapper">
                <div className="container">
                    <div className="empty-state">
                        <span className="empty-state__icon">😕</span>
                        <h3 className="empty-state__title">Job not found</h3>
                        <p className="empty-state__desc">This job listing may have been removed or expired.</p>
                        <Button variant="primary" onClick={() => navigate("/jobs")}>Browse All Jobs</Button>
                    </div>
                </div>
            </div>
        );
    }

    const applied = isApplied(job.id);

    const typeClass = { Remote: "tag-chip--remote", Hybrid: "tag-chip--hybrid", Onsite: "tag-chip--onsite" };

    const handleApply = async () => {
        setApplying(true);
        await new Promise((r) => setTimeout(r, 1000));
        applyToJob(job);
        setApplying(false);
        setShowModal(false);
        setShowToast(true);
    };

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="breadcrumb">
                    <Link to="/" className="breadcrumb__link">Home</Link>
                    <span className="breadcrumb__sep">/</span>
                    <Link to="/jobs" className="breadcrumb__link">Jobs</Link>
                    <span className="breadcrumb__sep">/</span>
                    <span>{job.title}</span>
                </div>

                <div className="two-col-layout">
                    <main>
                        <div className="job-details__hero">
                            <div className="job-details__header">
                                <div className="job-details__logo">{job.companyLogo}</div>
                                <div style={{ flex: 1 }}>
                                    <h1 className="job-details__title">{job.title}</h1>
                                    <div className="job-details__company">{job.company}</div>
                                    <div className="job-details__meta-row">
                    <span className="job-details__meta-item">
                      <span className="job-details__meta-icon">📍</span>
                        {job.location}
                    </span>
                                        <span className="job-details__meta-item">
                      <span className="job-details__meta-icon">💼</span>
                                            {job.experience} Level
                    </span>
                                        <span className="job-details__meta-item">
                      <span className="job-details__meta-icon">💰</span>
                                            {job.salary}
                    </span>
                                        <span className="job-details__meta-item">
                      <span className="job-details__meta-icon">🕐</span>
                      Posted {job.posted}
                    </span>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", marginBottom: "var(--space-6)" }}>
                                <span className={`tag-chip ${typeClass[job.type] || ""}`}>{job.type}</span>
                                {job.tags.map((tag) => (
                                    <span key={tag} className="tag-chip">{tag}</span>
                                ))}
                            </div>

                            <div className="job-details__actions">
                                {applied ? (
                                    <Button variant="success" size="lg" disabled>
                                        ✓ Applied
                                    </Button>
                                ) : (
                                    <Button variant="primary" size="lg" onClick={() => setShowModal(true)}>
                                        Apply Now
                                    </Button>
                                )}
                                <Button variant="ghost" size="lg">🔖 Save Job</Button>
                                <Button variant="ghost" size="lg">↗ Share</Button>
                            </div>
                        </div>

                        <div style={{ background: "var(--color-white)", border: "1px solid var(--color-border-light)", borderRadius: "var(--radius-xl)", padding: "var(--space-8)" }}>
                            <div className="job-details__section">
                                <h2 className="job-details__section-title">About This Role</h2>
                                <div className="job-details__desc">
                                    <p>{job.description}</p>
                                </div>
                            </div>

                            <div className="job-details__section">
                                <h2 className="job-details__section-title">Requirements</h2>
                                <ul className="job-details__list">
                                    {job.requirements.map((req, i) => (
                                        <li key={i} className="job-details__list-item">{req}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="job-details__section">
                                <h2 className="job-details__section-title">Responsibilities</h2>
                                <ul className="job-details__list">
                                    {job.responsibilities.map((r, i) => (
                                        <li key={i} className="job-details__list-item">{r}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="job-details__section">
                                <h2 className="job-details__section-title">Benefits & Perks</h2>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
                                    {job.benefits.map((b) => (
                                        <span key={b} className="badge badge--success" style={{ fontSize: "var(--font-size-sm)", padding: "6px 12px" }}>
                      ✓ {b}
                    </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </main>

                    <aside>
                        <div className="job-sidebar-card sticky-sidebar">
                            <div className="job-sidebar-card__title">Job Overview</div>
                            {[
                                { key: "Function", value: job.jobFunction },
                                { key: "Industry", value: job.industry },
                                { key: "Experience", value: job.experience },
                                { key: "Job Type", value: job.type },
                                { key: "Team Size", value: job.teamSize },
                                { key: "Deadline", value: job.deadline },
                            ].map(({ key, value }) => (
                                <div key={key} className="job-info-row">
                                    <span className="job-info-row__key">{key}</span>
                                    <span className="job-info-row__value">{value}</span>
                                </div>
                            ))}
                            <div style={{ marginTop: "var(--space-5)" }}>
                                {applied ? (
                                    <Button variant="success" full disabled>✓ Applied</Button>
                                ) : (
                                    <Button variant="primary" full onClick={() => setShowModal(true)}>Apply Now</Button>
                                )}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            <Modal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                title={`Apply for ${job.title}`}
                footer={
                    <>
                        <Button variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>
                        <Button variant="primary" loading={applying} onClick={handleApply}>
                            Submit Application
                        </Button>
                    </>
                }
            >
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
                    <div style={{ display: "flex", gap: "var(--space-3)", background: "var(--color-primary-subtle)", padding: "var(--space-4)", borderRadius: "var(--radius-lg)" }}>
                        <span style={{ fontSize: "1.5rem" }}>{job.companyLogo}</span>
                        <div>
                            <div style={{ fontWeight: 700, color: "var(--color-text-primary)" }}>{job.title}</div>
                            <div style={{ fontSize: "var(--font-size-sm)", color: "var(--color-text-secondary)" }}>{job.company} · {job.location}</div>
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Cover Letter (Optional)</label>
                        <textarea
                            value={coverLetter}
                            onChange={(e) => setCoverLetter(e.target.value)}
                            placeholder="Tell the employer why you're a great fit for this role..."
                            rows={5}
                            className="input-field"
                            style={{ height: "auto", padding: "12px 16px", resize: "vertical" }}
                        />
                    </div>

                    <div style={{ background: "var(--color-success-light)", padding: "var(--space-3) var(--space-4)", borderRadius: "var(--radius-md)", fontSize: "var(--font-size-sm)", color: "#065f46" }}>
                        ✅ Your profile and resume will be automatically attached.
                    </div>
                </div>
            </Modal>

            {showToast && (
                <Toast
                    message={`Application submitted to ${job.company}! 🎉`}
                    type="success"
                    onClose={() => setShowToast(false)}
                />
            )}
        </div>
    );
}

export default JobDetails;