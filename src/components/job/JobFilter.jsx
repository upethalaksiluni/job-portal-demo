import { JOB_TYPES, EXPERIENCE_LEVELS } from "../../data/jobs.mock";

function FilterOption({ label, count, checked, onChange }) {
    return (
        <label className="filter-option">
            <div className={`filter-option__checkbox${checked ? " filter-option__checkbox--checked" : ""}`}>
                {checked && <span style={{ fontSize: "9px", lineHeight: 1 }}>✓</span>}
            </div>
            <span className="filter-option__label">{label}</span>
            {count !== undefined && <span className="filter-option__count">{count}</span>}
            <input
                type="checkbox"
                style={{ display: "none" }}
                checked={checked}
                onChange={onChange}
            />
        </label>
    );
}

function JobFilter({ selectedTypes, selectedExperience, onToggleType, onToggleExperience, onClear, activeFilterCount }) {
    return (
        <aside className="job-filter sticky-sidebar">
            <div className="filter-header">
        <span className="filter-header__title">
          Filters {activeFilterCount > 0 && (
            <span className="badge badge--primary" style={{ marginLeft: "6px" }}>
              {activeFilterCount}
            </span>
        )}
        </span>
                {activeFilterCount > 0 && (
                    <button className="filter-clear-btn" onClick={onClear}>
                        Clear all
                    </button>
                )}
            </div>

            <div className="filter-section">
                <div className="filter-section__title">Job Type</div>
                {JOB_TYPES.map((type) => (
                    <FilterOption
                        key={type}
                        label={type}
                        checked={selectedTypes.includes(type)}
                        onChange={() => onToggleType(type)}
                    />
                ))}
            </div>

            <div className="filter-section">
                <div className="filter-section__title">Experience</div>
                {EXPERIENCE_LEVELS.map((level) => (
                    <FilterOption
                        key={level}
                        label={level}
                        checked={selectedExperience.includes(level)}
                        onChange={() => onToggleExperience(level)}
                    />
                ))}
            </div>
        </aside>
    );
}

export default JobFilter;