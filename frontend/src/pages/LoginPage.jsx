import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { saveUserSession } from "../utils/auth";

function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

const handleLogin = async (e) => {

    e.preventDefault();

    try {

        const response = await api.post("/account/login", {

            email,

            password

        });

        saveUserSession(response.data.token,response.data.data);

        navigate("/dashboard");

    } catch (error) {

        alert(error.response.data.message);

    }

};

    return (
        <main className="auth-page">
            <section className="auth-brand">
                <div>
                    <span className="eyebrow">AI SOC Copilot</span>
                    <h1>Welcome back to your security desk.</h1>
                    <p>
                        Sign in to review recent reports, continue investigations, and ask focused questions against uploaded evidence.
                    </p>
                </div>

                <p className="auth-footnote">
                    Built for fast triage across analyst workflows and smaller screens.
                </p>
            </section>

            <section className="auth-content">
                <div className="auth-card">
                    <h2>Sign in</h2>
                    <p className="mb-4">
                        Use your account credentials to open the dashboard.
                    </p>

                    <form onSubmit={handleLogin}>
                        <div className="mb-3">
                            <label className="form-label" htmlFor="login-email">
                                Email
                            </label>

                            <input
                                id="login-email"
                                type="email"
                                className="form-control"
                                placeholder="analyst@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label" htmlFor="login-password">
                                Password
                            </label>

                            <input
                                id="login-password"
                                type="password"
                                className="form-control"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button className="btn btn-primary w-100">
                            Login
                        </button>
                    </form>

                    <div className="auth-switch mt-4">
                        <span className="text-muted">New here?</span>
                        <button
                            className="btn btn-secondary"
                            type="button"
                            onClick={() => navigate("/register")}
                        >
                            Create account
                        </button>
                    </div>
                </div>
            </section>
        </main>

    );

}

export default LoginPage;
