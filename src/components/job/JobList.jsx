import JobCard from "./JobCard";
import JobCardSkeleton from "./JobCardSkeleton";

function JobList({ jobs, isLoading, savedJobs = [], onSave, sortBy, onSortChange }) {
    if (isLoading) {
        return (
            <div>
                <div className="job-list__header">
                    <span className="job-list__count">Loading jobs...</span>
                </div>
                <div className="job-list__grid">
                    {[...Array(5)].map((_, i) => <JobCardSkeleton key={i} />)}
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="job-list__header">
        <span className="job-list__count">
          <strong>{jobs.length}</strong> job{jobs.length !== 1 ? "s" : ""} found
        </span>
                <div className="job-list__sort">
                    <span>Sort:</span>
                    <select
                        className="sort-select"
                        value={sortBy}
                        onChange={(e) => onSortChange(e.target.value)}
                    >
                        <option value="newest">Newest First</option>
                        <option value="salary">Highest Salary</option>
                    </select>
                </div>
            </div>

            {jobs.length === 0 ? (
                <div className="empty-state">
                    <span className="empty-state__icon">🔍</span>
                    <h3 className="empty-state__title">No jobs found</h3>
                    <p className="empty-state__desc">
                        Try adjusting your filters or search with a different keyword.
                    </p>
                </div>
            ) : (
                <div className="job-list__grid">
                    {jobs.map((job, i) => (
                        <div
                            key={job.id}
                            style={{ animationDelay: `${i * 40}ms` }}
                            className="animate-fade-in"
                        >
                            <JobCard
                                job={job}
                                saved={savedJobs.includes(job.id)}
                                onSave={onSave}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default JobList;