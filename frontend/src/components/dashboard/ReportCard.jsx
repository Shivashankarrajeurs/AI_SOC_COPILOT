import { useNavigate } from "react-router-dom";

function ReportCard({ report }) {

    const navigate = useNavigate();

    const getBadgeColor = (severity) => {

        switch (severity) {

            case "Critical":
                return "danger";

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

    return (

        <article className="card report-card">

            <div className="card-body">

                <div>

                    <h3>{report.attack}</h3>

                    <p>

                        {report.summary}

                    </p>

                    <span className={`badge bg-${getBadgeColor(report.severity)}`}>

                        {report.severity}

                    </span>

                </div>

                <button
                    className="btn btn-primary"
                    onClick={() => navigate(`/report/${report._id}`)}
                >
                    View Report
                </button>

            </div>

        </article>

    );

}

export default ReportCard;
