import "./ProgressRing.css";


function ProgressRing({ completed, total }) {
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? completed / total : 0;
  const offset = circumference * (1 - ratio);

  return (
    <div className="progress-ring" role="img" aria-label={`${completed} of ${total} tasks completed`}>
      <svg viewBox="0 0 56 56" width="56" height="56">
        <circle className="progress-ring__track" cx="28" cy="28" r={radius} />
        <circle
          className="progress-ring__fill"
          cx="28"
          cy="28"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="progress-ring__label">
        <span className="progress-ring__count">{completed}</span>
        <span className="progress-ring__total">/{total}</span>
      </div>
    </div>
  );
}

export default ProgressRing;
