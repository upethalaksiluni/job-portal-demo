import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { authApi } from "../services/api";

function Register({ onLogin }) {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState("");

    const change = (field) => (e) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
        setErrors((prev) => ({ ...prev, [field]: "" }));
        setApiError("");
    };

    const validate = () => {
        const errs = {};
        if (!form.name.trim()) errs.name = "Full name is required";
        if (!form.email) errs.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email";
        if (!form.password) errs.password = "Password is required";
        else if (form.password.length < 6) errs.password = "At least 6 characters required";
        if (form.password !== form.confirm) errs.confirm = "Passwords do not match";
        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }

        setLoading(true);
        try {
            const res = await authApi.register(form);
            if (onLogin) onLogin(res.data.user);
            navigate("/dashboard");
        } catch (err) {
            setApiError("Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-card__logo">
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ width: 40, height: 40, background: "var(--color-primary)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800, fontFamily: "var(--font-family-display)", fontSize: "1.1rem" }}>H</div>
                        <span style={{ fontFamily: "var(--font-family-display)", fontWeight: 800, fontSize: "1.3rem", letterSpacing: "-0.03em", color: "var(--color-text-primary)" }}>Hire<span style={{ color: "var(--color-primary)" }}>Hub</span></span>
                    </div>
                </div>

                <div>
                    <h1 className="auth-card__title">Create an account</h1>
                    <p className="auth-card__subtitle">Start your job search journey today — it's free</p>
                </div>

                {apiError && (
                    <div style={{ background: "var(--color-error-light)", color: "#991b1b", padding: "var(--space-3) var(--space-4)", borderRadius: "var(--radius-md)", fontSize: "var(--font-size-sm)", marginTop: "var(--space-4)" }}>
                        {apiError}
                    </div>
                )}

                <form className="auth-card__form" onSubmit={handleSubmit}>
                    <Input
                        label="Full Name"
                        id="reg-name"
                        placeholder="Ashan Perera"
                        value={form.name}
                        onChange={change("name")}
                        error={errors.name}
                        icon="👤"
                        required
                    />
                    <Input
                        label="Email Address"
                        id="reg-email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={change("email")}
                        error={errors.email}
                        icon="✉️"
                        required
                    />
                    <Input
                        label="Password"
                        id="reg-password"
                        type="password"
                        placeholder="Min. 6 characters"
                        value={form.password}
                        onChange={change("password")}
                        error={errors.password}
                        icon="🔒"
                        required
                    />
                    <Input
                        label="Confirm Password"
                        id="reg-confirm"
                        type="password"
                        placeholder="Re-enter password"
                        value={form.confirm}
                        onChange={change("confirm")}
                        error={errors.confirm}
                        icon="🔒"
                        required
                    />

                    <div style={{ fontSize: "var(--font-size-xs)", color: "var(--color-text-tertiary)", lineHeight: "1.5" }}>
                        By creating an account you agree to our{" "}
                        <a href="#" style={{ color: "var(--color-primary)" }}>Terms of Service</a> and{" "}
                        <a href="#" style={{ color: "var(--color-primary)" }}>Privacy Policy</a>.
                    </div>

                    <Button type="submit" variant="primary" full size="lg" loading={loading}>
                        Create Account
                    </Button>
                </form>

                <div className="auth-card__footer">
                    Already have an account?{" "}
                    <Link to="/login">Sign in</Link>
                </div>
            </div>
        </div>
    );
}

export default Register;