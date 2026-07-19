import { useNavigate } from "react-router-dom";

function LandingPage() {
    const navigate = useNavigate();

    return (
        <main className="landing-page">
            <section className="landing-panel">
                <div>
                    <span className="eyebrow">
                        Security report intelligence
                    </span>

                    <h1 className="landing-title">
                    AI SOC Copilot
                    </h1>

                    <p className="landing-copy">
                        Analyze security reports, summarize attack context, prioritize severity, and ask AI follow-up questions from one responsive operations workspace.
                    </p>

                    <div className="landing-actions">
                        <button
                            className="btn btn-primary btn-lg"
                            onClick={() => navigate("/login")}
                        >
                            Sign In
                        </button>

                        <button
                            className="btn btn-outline-light btn-lg"
                            onClick={() => navigate("/register")}
                        >
                            Create Account
                        </button>
                    </div>
                </div>

                <div className="signal-board" aria-label="Platform capabilities">
                    <div className="signal-card">
                        <strong>01</strong>
                        <span>Upload logs, PDFs, CSV, JSON, and text reports.</span>
                    </div>

                    <div className="signal-card">
                        <strong>02</strong>
                        <span>Review severity, confidence, summaries, and recommendations.</span>
                    </div>

                    <div className="signal-card">
                        <strong>03</strong>
                        <span>Question the AI copilot directly inside each report.</span>
                    </div>
                </div>
            </section>
        </main>

    );
}

export default LandingPage;
