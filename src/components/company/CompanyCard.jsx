function CompanyCard({ company }) {
    return (
        <div className="company-card">
            <div className="company-card__logo">{company.logo}</div>
            <div className="company-card__name">{company.name}</div>
            <div className="company-card__industry">{company.industry} · {company.size} employees</div>
            <div className="company-card__jobs">{company.openJobs} open positions →</div>
        </div>
    );
}

export default CompanyCard;