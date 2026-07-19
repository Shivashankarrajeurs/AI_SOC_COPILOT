import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";
function RegisterPage() {

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const isStrongPassword = (password) => {

    const regex = /^(?=(?:.*\d){3,})(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;

    return regex.test(password);

};

   const handleSubmit = async (e) => {
   
    e.preventDefault();
    if (!isStrongPassword(password)) {

    alert("Password must be at least 6 characters long and contain at least 3 digits and 1 special character.");

    return;

}

    try {

        const response = await api.post("/account/register", {

            name,

            email,

            password

        });

        alert(response.data.message);

        navigate("/login");

    } catch (error) {

        alert(error.response.data.message);

    }

};

    return (
        <main className="auth-page">
            <section className="auth-brand">
                <div>
                    <span className="eyebrow">Start triage faster</span>
                    <h1>Create your analyst workspace.</h1>
                    <p>
                        Register to upload reports, track severity trends, and keep each investigation organized from dashboard to AI response.
                    </p>
                </div>

                <p className="auth-footnote">
                    Use a strong password so report data stays protected.
                </p>
            </section>

            <section className="auth-content">
                <div className="auth-card">
                    <h2>Create account</h2>
                    <p className="mb-4">
                        Set up access for the AI SOC Copilot dashboard.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label" htmlFor="register-name">
                                Name
                            </label>

                            <input
                                id="register-name"
                                className="form-control"
                                placeholder="Your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label" htmlFor="register-email">
                                Email
                            </label>

                            <input
                                id="register-email"
                                type="email"
                                className="form-control"
                                placeholder="analyst@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label" htmlFor="register-password">
                                Password
                            </label>

                            <input
                                id="register-password"
                                type="password"
                                className="form-control"
                                placeholder="Minimum 6 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <div className="form-text">
                                Use at least 6 characters, 3 digits, and 1 special symbol.
                            </div>
                        </div>

                        <button className="btn btn-success w-100">
                            Register
                        </button>
                    </form>

                    <div className="auth-switch mt-4">
                        <span className="text-muted">Already registered?</span>
                        <button
                            className="btn btn-secondary"
                            type="button"
                            onClick={() => navigate("/login")}
                        >
                            Sign in
                        </button>
                    </div>
                </div>
            </section>
        </main>

    );

}

export default RegisterPage;
