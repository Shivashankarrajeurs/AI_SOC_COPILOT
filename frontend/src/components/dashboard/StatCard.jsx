function StatCard({ title, value, color }) {
  return (
      <div className={`card stat-card tone-${color}`}>
        <div className="card-body">

          <p className="stat-label">
            {title}
          </p>

          <h2 className="stat-value">
            {value}
          </h2>

        </div>
      </div>
  );
}

export default StatCard;
