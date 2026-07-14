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

        <div className="card shadow-sm mb-3">

            <div className="card-body d-flex justify-content-between align-items-center">

                <div>

                    <h5>{report.attack}</h5>

                    <p className="mb-1 text-muted">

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
                    View
                </button>

            </div>

        </div>

    );

}

export default ReportCard;