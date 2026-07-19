import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import api from "../api/axios";

function ReportDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [asking, setAsking] = useState(false);

  const getBadgeColor = (severity) => {
    switch (severity) {
      case "Critical":
      case "High":
        return "danger";
      case "Medium":
        return "warning";
      case "Low":
        return "success";
      default:
        return "secondary";
    }
  };

  const handleAskAI = async () => {
    if (!question.trim()) {
      alert("Please enter a question.");
      return;
    }

    try {
      setAsking(true);
      setAnswer("");

      const response = await api.post(`/report/${id}/chat`, {
        question,
      });

      setAnswer(response.data.answer);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to get AI response.");
    } finally {
      setAsking(false);
      setQuestion("");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this report?"
    );

    if (!confirmDelete) return;

    try {
      setDeleting(true);
      await api.delete(`/report/${id}`);
      alert("Report deleted successfully.");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed.");
    } finally {
      setDeleting(false);
    }
  };

  const fetchReport = async () => {
    try {
      const response = await api.get(`/report/${id}`);
      setReport(response.data.report);
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to fetch report.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />

        <main className="details-page">
          <div className="app-container empty-state">
            <h3>Loading Report...</h3>
          </div>
        </main>
      </>
    );
  }

  if (!report) {
    return (
      <>
        <Navbar />

        <main className="details-page">
          <div className="app-container empty-state">
            <h3>Report Not Found</h3>

            <button
              className="btn btn-primary mt-3"
              onClick={() => navigate("/dashboard")}
            >
              Back to Dashboard
            </button>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="details-page">
        <div className="app-container">
          <button
            className="btn btn-secondary mb-4"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>

          <article className="card details-card">
            <div className="card-body">
              <div className="details-title">
                <div>
                  <span className="eyebrow">Report analysis</span>
                  <h1>{report.attack}</h1>
                </div>

                <span className={`badge bg-${getBadgeColor(report.severity)}`}>
                  {report.severity}
                </span>
              </div>

              <div className="metric-row">
                <div className="metric-box">
                  <span>Severity</span>
                  <strong>{report.severity}</strong>
                </div>

                <div className="metric-box">
                  <span>Confidence</span>
                  <strong>{report.confidence}</strong>
                </div>
              </div>

              <section className="content-section">
                <h2>Summary</h2>
                <p>{report.summary}</p>
              </section>

              <section className="content-section">
                <h2>Recommendations</h2>
                <ul className="recommendation-list">
                  {report.recommendations.map((recommendation, index) => (
                    <li key={index}>{recommendation}</li>
                  ))}
                </ul>
              </section>

              <div className="report-actions justify-content-between mt-5">
                <button
                  className="btn btn-secondary"
                  onClick={() => navigate("/dashboard")}
                >
                  Back
                </button>

                <button
                  className="btn btn-danger"
                  disabled={deleting}
                  onClick={handleDelete}
                >
                  {deleting ? "Deleting..." : "Delete Report"}
                </button>
              </div>

              <section className="content-section">
                <h2>Ask AI</h2>

                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Ask anything about this report..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />

                <button
                  className="btn btn-primary mt-3"
                  disabled={asking}
                  onClick={handleAskAI}
                >
                  {asking ? "Asking AI..." : "Ask AI"}
                </button>
              </section>

              {answer && (
                <div className="card ai-response-card mt-4">
                  <div className="card-body">
                    <h5>AI Response</h5>

                    <div style={{ whiteSpace: "pre-wrap" }}>{answer}</div>
                  </div>
                </div>
              )}

              <div className="text-end mt-4">
                <small className="text-muted">
                  Created: {new Date(report.createdAt).toLocaleString()}
                </small>
              </div>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}

export default ReportDetails;
