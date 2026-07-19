import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/layout/Navbar";
import StatCard from "../components/dashboard/StatCard";
import ReportCard from "../components/dashboard/ReportCard";
import UploadButton from "../components/dashboard/UploadButton";
import UploadModal from "../components/dashboard/UploadModel";

function Dashboard() {
    const [reports, setReports] = useState([]);
   const [showUploadModal, setShowUploadModal] = useState(false);
    const [stats, setStats] = useState({
  totalReports: 0,
  high: 0,
  medium: 0,
  low: 0,
  critical: 0,
});

      const fetchDashboardStats = async () => {

    try {

      const response = await api.get(
        "/report/dashboard/stats"
      );

      setStats(response.data.stats);

    } catch (error) {

      console.log(error);

    }

  };

  const fetchReports = async () => {

    try {

        const response = await api.get("/report");

        setReports(response.data.reports);

    } catch (error) {

        console.log(error);

    }

};

  const handleUploadSuccess = ()=>{

    fetchDashboardStats();

    fetchReports();

}

    useEffect(() => {



  fetchDashboardStats();
  fetchReports();

}, []);

  return (
    <>
      <Navbar /> 
      <main className="dashboard-page">
        <div className="app-container">
          <header className="dashboard-header">
            <div>
              <span className="eyebrow">Operations dashboard</span>
              <h1>Security reports</h1>
              <p>
                Track uploaded findings, monitor severity distribution, and open any report for AI-assisted investigation.
              </p>
            </div>

            <button
              className="btn btn-primary"
              onClick={() => setShowUploadModal(true)}
            >
              Upload Report
            </button>
          </header>

          <section className="stats-grid" aria-label="Report severity statistics">
            <StatCard
              title="Total Reports"
              value={stats.totalReports}
              color="primary"
            />

            <StatCard
              title="Critical"
              value={stats.critical}
              color="danger"
            />

            <StatCard
              title="High"
              value={stats.high}
              color="danger"
            />

            <StatCard
              title="Medium"
              value={stats.medium}
              color="warning"
            />

            <StatCard
              title="Low"
              value={stats.low}
              color="success"
            />
          </section>

          <section className="reports-section">
            <div className="section-heading">
              <div>
                <h2>Recent Reports</h2>
                <p>Open a report to inspect recommendations and ask the copilot.</p>
              </div>
            </div>

            {
              reports.length === 0 ?

              (
                <div className="empty-state">
                  No reports found. Upload a report to start analysis.
                </div>
              )

              :

              (
                <div className="report-list">
                  {reports.map((report) => (

                    <ReportCard
                      key={report._id}
                      report={report}
                    />

                  ))}
                </div>
              )

            }
          </section>
        </div>
      </main>

      <UploadButton
        onClick={() => setShowUploadModal(true)}
      />

      <UploadModal
        show={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUploadSuccess={handleUploadSuccess}
      />

    </>
  );
}

export default Dashboard;
