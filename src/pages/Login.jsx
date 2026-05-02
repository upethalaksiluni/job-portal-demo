import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { authApi } from "../services/api";

function Login({ onLogin }) {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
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
        if (!form.email) errs.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email";
        if (!form.password) errs.password = "Password is required";
        else if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }

        setLoading(true);
        try {
            const res = await authApi.login(form);
            if (onLogin) onLogin(res.data.user);
            navigate("/dashboard");
        } catch (err) {
            setApiError("Invalid email or password. Try: any@email.com + any 6+ char password");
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
                    <h1 className="auth-card__title">Welcome back</h1>
                    <p className="auth-card__subtitle">Sign in to your account to continue</p>
                </div>

                {apiError && (
                    <div style={{ background: "var(--color-error-light)", color: "#991b1b", padding: "var(--space-3) var(--space-4)", borderRadius: "var(--radius-md)", fontSize: "var(--font-size-sm)", marginTop: "var(--space-4)" }}>
                        {apiError}
                    </div>
                )}

                <form className="auth-card__form" onSubmit={handleSubmit}>
                    <Input
                        label="Email Address"
                        id="login-email"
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
                        id="login-password"
                        type="password"
                        placeholder="••••••••"
                        value={form.password}
                        onChange={change("password")}
                        error={errors.password}
                        icon="🔒"
                        required
                    />

                    <div style={{ display: "flex", justifyContent: "flex-end" }}>
                        <a href="#" style={{ fontSize: "var(--font-size-sm)", color: "var(--color-primary)", fontWeight: 500 }}>
                            Forgot password?
                        </a>
                    </div>

                    <Button type="submit" variant="primary" full size="lg" loading={loading}>
                        Sign In
                    </Button>
                </form>

                <div className="auth-card__divider">or</div>

                <button
                    style={{
                        width: "100%",
                        padding: "10px 20px",
                        border: "1.5px solid var(--color-border-default)",
                        borderRadius: "var(--radius-md)",
                        background: "white",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "10px",
                        fontFamily: "inherit",
                        fontSize: "var(--font-size-sm)",
                        fontWeight: 500,
                        color: "var(--color-text-primary)",
                        transition: "all 0.2s",
                    }}
                >
                    <span>G</span> Continue with Google
                </button>

                <div className="auth-card__footer">
                    Don't have an account?{" "}
                    <Link to="/register">Create one free</Link>
                </div>
            </div>
        </div>
    );
}

export default Login;