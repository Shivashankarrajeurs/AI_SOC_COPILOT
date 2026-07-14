function StatCard({ title, value, color }) {
  return (
    <div className="col-lg-3 col-md-6 mb-4">
      <div className={`card border-${color} shadow-sm h-100`}>
        <div className="card-body text-center">

          <h6 className="text-muted">
            {title}
          </h6>

          <h2 className={`text-${color}`}>
            {value}
          </h2>

        </div>
      </div>
    </div>
  );
}

export default StatCard;