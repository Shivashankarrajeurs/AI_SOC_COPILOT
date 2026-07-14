import { useNavigate } from "react-router-dom";

function LandingPage() {

    const navigate = useNavigate();

    return (

        <div
            className="d-flex justify-content-center align-items-center vh-100 bg-dark text-white"
        >

            <div className="text-center">

                <h1 className="display-3 fw-bold">
                    AI SOC Copilot
                </h1>

                <p className="lead mb-5">
                    AI Powered Security Report Analyzer
                </p>

                <button
                    className="btn btn-primary btn-lg me-3"
                    onClick={() => navigate("/login")}
                >
                    Sign In
                </button>

                <button
                    className="btn btn-outline-light btn-lg"
                    onClick={() => navigate("/register")}
                >
                    Sign Up
                </button>

            </div>

        </div>

    );
}

export default LandingPage;