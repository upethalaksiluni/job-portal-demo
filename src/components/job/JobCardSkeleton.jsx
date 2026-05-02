function JobCardSkeleton() {
    return (
        <div className="skeleton-card">
            <div className="flex gap-4" style={{ marginBottom: "var(--space-4)" }}>
                <div className="skeleton skeleton-avatar" />
                <div style={{ flex: 1 }}>
                    <div className="skeleton skeleton-line skeleton-line--short" style={{ marginBottom: "8px" }} />
                    <div className="skeleton skeleton-line skeleton-line--medium skeleton-line--lg" />
                    <div className="skeleton skeleton-line skeleton-line--short skeleton-line--sm" style={{ marginTop: "6px" }} />
                </div>
            </div>
            <div className="flex gap-2" style={{ marginBottom: "var(--space-4)" }}>
                {[80, 70, 60].map((w, i) => (
                    <div key={i} className="skeleton" style={{ width: `${w}px`, height: "24px", borderRadius: "999px" }} />
                ))}
            </div>
            <div className="flex justify-between">
                <div className="skeleton skeleton-line skeleton-line--short" style={{ width: "120px", height: "12px" }} />
                <div className="skeleton skeleton-line" style={{ width: "80px", height: "12px" }} />
            </div>
        </div>
    );
}

export default JobCardSkeleton;