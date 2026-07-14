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
      <UploadButton

        onClick={() => setShowUploadModal(true)}

    />
    <UploadModal

    show={showUploadModal}

    onClose={() => setShowUploadModal(false)}
    onUploadSuccess={handleUploadSuccess}
/>

        <div className="container mt-4">

  <div className="row">

    <StatCard
      title="Total Reports"
      value={stats.totalReports}
      color="primary"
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

  </div>

</div>

 <div className="mt-5">

    <h3 className="mb-4">

        Recent Reports

    </h3>

    {

        reports.length === 0 ?

        (

            <p>No reports found.</p>

        )

        :

        (

            reports.map((report) => (

                <ReportCard
                    key={report._id}
                    report={report}
                />

            ))

        )

    }

</div>

    </>
  );
}

export default Dashboard;