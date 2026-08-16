import "./LoadingSpinner.css";

function LoadingSpinner({ label = "Loading tasks…" }) {
  return (
    <div className="loading-spinner" role="status" aria-live="polite">
      <span className="loading-spinner__circle" aria-hidden="true" />
      <p className="loading-spinner__label">{label}</p>
    </div>
  );
}

export default LoadingSpinner;
