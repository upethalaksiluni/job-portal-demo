import { Link } from "react-router-dom";

function JobCard({ job, saved = false, onSave, featured = false }) {
    const typeClass = {
        Remote: "tag-chip--remote",
        Hybrid: "tag-chip--hybrid",
        Onsite: "tag-chip--onsite",
    };

    return (
        <Link
            to={`/jobs/${job.id}`}
            className={`job-card${featured ? " job-card--featured" : ""}`}
        >
            <div className="job-card__header">
                <div className="job-card__logo">{job.companyLogo}</div>
                <div className="job-card__info">
                    <div className="job-card__company">{job.company}</div>
                    <div className="job-card__title">{job.title}</div>
                    <div className="job-card__location">
                        <span>📍</span>
                        {job.location}
                    </div>
                </div>
                {onSave && (
                    <button
                        className={`job-card__bookmark${saved ? " job-card__bookmark--saved" : ""}`}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onSave(job.id);
                        }}
                        aria-label={saved ? "Unsave job" : "Save job"}
                    >
                        {saved ? "🔖" : "🏷️"}
                    </button>
                )}
            </div>

            <div className="job-card__tags">
                <span className={`tag-chip ${typeClass[job.type] || ""}`}>{job.type}</span>
                <span className="tag-chip tag-chip--fulltime">{job.experience}</span>
                {job.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="tag-chip">{tag}</span>
                ))}
            </div>

            <div className="job-card__meta">
                <span className="job-card__salary">{job.salary}</span>
                <span className="job-card__date">🕐 {job.posted}</span>
            </div>
        </Link>
    );
}

export default JobCard;