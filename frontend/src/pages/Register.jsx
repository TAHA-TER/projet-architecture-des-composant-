import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/axios";

export default function Register() {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        role: "USER",
    });

    const [toast, setToast] = useState({ type: "", text: "" });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setToast({ type: "", text: "" });
        setLoading(true);

        try {
            await api.post("/api/auth/register", {
                username: form.username,
                email: form.email,
                password: form.password,
                role: form.role,
            });

            setToast({ type: "ok", text: "Inscription réussie ! Tu peux te connecter." });
            setForm({
                username: "",
                email: "",
                password: "",
                role: "USER",
            });
        } catch (err) {
            const data = err.response?.data;
            const message =
                data?.message ||
                (data?.errors ? JSON.stringify(data.errors) : null) ||
                err.message;

            setToast({ type: "err", text: message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ maxWidth: 520, paddingTop: 28 }}>
            <div className="card">
                <div className="rowBetween">
                    <h2 className="h2" style={{ margin: 0 }}>Inscription</h2>
                    <span className="badge badgeType">🔐 JWT</span>
                </div>

                <div className="muted" style={{ marginTop: 8 }}>
                    Crée un compte pour accéder aux événements et réservations.
                </div>

                {toast.text && (
                    <div className={`toast ${toast.type === "ok" ? "toastOk" : "toastErr"}`}>
                        {toast.type === "ok" ? "✅ " : "❌ "} {toast.text}
                    </div>
                )}

                <form onSubmit={handleRegister} style={{ marginTop: 12 }}>
                    <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>Username</div>
                    <input
                        className="field"
                        name="username"
                        placeholder="ex: john_doe"
                        value={form.username}
                        onChange={handleChange}
                        autoComplete="username"
                        required
                    />

                    <div style={{ height: 10 }} />

                    <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>Email</div>
                    <input
                        className="field"
                        name="email"
                        type="email"
                        placeholder="ex: john@example.com"
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                    />

                    <div style={{ height: 10 }} />

                    <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>Password</div>
                    <input
                        className="field"
                        name="password"
                        placeholder="••••••••"
                        type="password"
                        value={form.password}
                        onChange={handleChange}
                        autoComplete="new-password"
                        required
                    />

                    <div style={{ height: 10 }} />

                    <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>Rôle</div>
                    <select
                        className="field"
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                    >
                        <option value="USER">👤 Utilisateur</option>
                        <option value="ORGANIZER">🎯 Organisateur</option>
                    </select>

                    <div style={{ height: 12 }} />

                    <button className="btn btnPrimary" type="submit" disabled={loading} style={{ width: "100%" }}>
                        {loading ? (
                            <>
                                <span className="spinner" style={{ marginRight: 8 }} />
                                Inscription...
                            </>
                        ) : (
                            "S'inscrire"
                        )}
                    </button>

                    <div className="muted" style={{ fontSize: 12, marginTop: 12, textAlign: "center" }}>
                        Déjà un compte ? <Link className="pill" to="/login">Se connecter</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
