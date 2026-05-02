import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__grid">
                    <div>
                        <div className="footer__brand-name">Hire<span>Hub</span></div>
                        <p className="footer__brand-desc">
                            Connecting top talent with world-class companies. Build your career or find your next star hire.
                        </p>
                    </div>

                    <div>
                        <div className="footer__heading">For Job Seekers</div>
                        <ul className="footer__links">
                            <li><Link to="/jobs" className="footer__link">Browse Jobs</Link></li>
                            <li><Link to="/companies" className="footer__link">Companies</Link></li>
                            <li><Link to="/dashboard" className="footer__link">My Applications</Link></li>
                            <li><Link to="/register" className="footer__link">Create Account</Link></li>
                        </ul>
                    </div>

                    <div>
                        <div className="footer__heading">For Employers</div>
                        <ul className="footer__links">
                            <li><a href="#" className="footer__link">Post a Job</a></li>
                            <li><a href="#" className="footer__link">Browse Talent</a></li>
                            <li><a href="#" className="footer__link">Pricing</a></li>
                            <li><a href="#" className="footer__link">Enterprise</a></li>
                        </ul>
                    </div>

                    <div>
                        <div className="footer__heading">Company</div>
                        <ul className="footer__links">
                            <li><a href="#" className="footer__link">About</a></li>
                            <li><a href="#" className="footer__link">Blog</a></li>
                            <li><a href="#" className="footer__link">Privacy</a></li>
                            <li><a href="#" className="footer__link">Terms</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer__bottom">
                    <span>© 2025 HireHub. All rights reserved.</span>
                    <span>Made with ❤️ in Sri Lanka</span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;