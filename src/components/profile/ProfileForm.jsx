import { useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";

function ProfileForm({ user, onSave }) {
    const [form, setForm] = useState({
        name: user?.name || "",
        email: user?.email || "",
        phone: "",
        location: "Colombo, Sri Lanka",
        title: "Software Engineer",
        bio: "",
    });
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const handleChange = (field) => (e) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
        setSaved(false);
    };

    const handleSubmit = async () => {
        setSaving(true);
        await new Promise((r) => setTimeout(r, 800));
        setSaving(false);
        setSaved(true);
        if (onSave) onSave(form);
    };

    return (
        <div>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
                <div className="grid-2">
                    <Input
                        label="Full Name"
                        id="profile-name"
                        value={form.name}
                        onChange={handleChange("name")}
                        placeholder="Your full name"
                        required
                    />
                    <Input
                        label="Email Address"
                        id="profile-email"
                        type="email"
                        value={form.email}
                        onChange={handleChange("email")}
                        placeholder="you@email.com"
                        required
                    />
                </div>
                <div className="grid-2">
                    <Input
                        label="Phone"
                        id="profile-phone"
                        value={form.phone}
                        onChange={handleChange("phone")}
                        placeholder="+94 77 000 0000"
                    />
                    <Input
                        label="Location"
                        id="profile-location"
                        value={form.location}
                        onChange={handleChange("location")}
                        placeholder="City, Country"
                    />
                </div>
                <Input
                    label="Job Title"
                    id="profile-title"
                    value={form.title}
                    onChange={handleChange("title")}
                    placeholder="e.g. Senior Frontend Engineer"
                />
                <div className="input-group">
                    <label className="input-label" htmlFor="profile-bio">Bio</label>
                    <textarea
                        id="profile-bio"
                        value={form.bio}
                        onChange={handleChange("bio")}
                        placeholder="A brief bio about yourself..."
                        rows={4}
                        className="input-field"
                        style={{ height: "auto", padding: "12px 16px", resize: "vertical" }}
                    />
                </div>
                <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
                    <Button variant="primary" onClick={handleSubmit} loading={saving}>
                        Save Changes
                    </Button>
                    {saved && (
                        <span style={{ fontSize: "var(--font-size-sm)", color: "var(--color-success)", fontWeight: 600 }}>
              ✓ Profile saved!
            </span>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProfileForm;