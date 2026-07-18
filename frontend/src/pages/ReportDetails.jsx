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
    
    const handleAskAI = async () => {

    if (!question.trim()) {

        alert("Please enter a question.");

        return;

    }

    try {

        setAsking(true);

        setAnswer("");

        const response = await api.post(

            `/report/${id}/chat`,

            {
                question
            }

        );

        setAnswer(response.data.answer);

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Failed to get AI response."

        );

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

        alert(
            error.response?.data?.message ||
            "Delete failed."
        );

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

      alert(
        error.response?.data?.message ||
          "Failed to fetch report."
      );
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

        <div className="container mt-5 text-center">
          <h3>Loading Report...</h3>
        </div>
      </>
    );
  }

  if (!report) {
    return (
      <>
        <Navbar />

        <div className="container mt-5 text-center">
          <h3>Report Not Found</h3>

          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <button
          className="btn btn-secondary mb-4"
          onClick={() => navigate("/dashboard")}
        >
          ← Back
        </button>

        <div className="card shadow">

          <div className="card-body">

            <h2 className="mb-4">
              {report.attack}
            </h2>

            <hr />

            <div className="row">

              <div className="col-md-6">

                <h5>Severity</h5>

                <p>{report.severity}</p>

              </div>

              <div className="col-md-6">

                <h5>Confidence</h5>

                <p>{report.confidence}</p>

              </div>

            </div>

            <hr />

            <h4>Summary</h4>

            <p>{report.summary}</p>

            <hr />

            <h4>Recommendations</h4>

            <ul>

              {report.recommendations.map(
                (recommendation, index) => (

                  <li key={index}>

                    {recommendation}

                  </li>

                )
              )}

            </ul>

            <hr />


            <div className="d-flex justify-content-between mt-5">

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

    {

        deleting

        ?

        "Deleting..."

        :

        "Delete Report"

    }

</button>

       </div>

           <hr />

<h4 className="mt-4">

    Ask AI

</h4>

<textarea
    className="form-control"
    rows="4"
    placeholder="Ask anything about this report..."
    value={question}
    onChange={(e)=>setQuestion(e.target.value)}
/>

      <button

    className="btn btn-primary mt-3"

   disabled={asking}

   onClick={handleAskAI}

   >  

   {

    asking

    ?

    "Asking AI..."

   :

   "Ask AI"

   }

    </button>
                  {

    answer && (

    <div className="card mt-4">

    <div className="card-body">

     <h5>

    AI Response

   </h5>

        <div
    style={{
        whiteSpace: "pre-wrap"
    }}
>

    {answer}

</div>

   </div>

   </div>

   )

  }

            <div className="text-end">

              <small className="text-muted">

                Created :

                {" "}

                {new Date(
                  report.createdAt
                ).toLocaleString()}

              </small>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default ReportDetails;