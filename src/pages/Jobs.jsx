import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import JobFilter from "../components/job/JobFilter";
import JobList from "../components/job/JobList";
import { useJobs } from "../hooks/useJobs";

function Jobs() {
    const [searchParams] = useSearchParams();
    const [localKeyword, setLocalKeyword] = useState(searchParams.get("q") || "");

    const {
        jobs,
        isLoading,
        selectedTypes,
        selectedExperience,
        sortBy,
        setSortBy,
        toggleType,
        toggleExperience,
        clearFilters,
        searchJobs,
        activeFilterCount,
    } = useJobs();

    useEffect(() => {
        const q = searchParams.get("q") || "";
        setLocalKeyword(q);
        searchJobs(q);
    }, [searchParams, searchJobs]);

    const handleSearch = (e) => {
        e.preventDefault();
        searchJobs(localKeyword);
    };

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="page-header">
                    <h1 className="page-header__title">Browse Jobs</h1>
                    <p className="page-header__subtitle">Explore {jobs.length}+ opportunities from leading companies</p>
                </div>

                <form onSubmit={handleSearch} className="search-bar">
                    <div className="search-bar__field">
                        <span className="search-bar__icon">🔍</span>
                        <input
                            className="search-bar__input"
                            type="text"
                            placeholder="Search by job title, company, or skill..."
                            value={localKeyword}
                            onChange={(e) => setLocalKeyword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn--primary">Search</button>
                </form>

                <div className="two-col-layout">
                    <JobFilter
                        selectedTypes={selectedTypes}
                        selectedExperience={selectedExperience}
                        onToggleType={toggleType}
                        onToggleExperience={toggleExperience}
                        onClear={clearFilters}
                        activeFilterCount={activeFilterCount}
                    />

                    <main>
                        <JobList
                            jobs={jobs}
                            isLoading={isLoading}
                            sortBy={sortBy}
                            onSortChange={setSortBy}
                        />
                    </main>
                </div>
            </div>
        </div>
    );
}

export default Jobs;