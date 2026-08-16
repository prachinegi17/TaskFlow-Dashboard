import "./ErrorMessage.css";

function ErrorMessage({
  title = "Something went wrong",
  message = "We couldn't load your tasks. Check your connection and try again.",
  onRetry,
}) {
  return (
    <div className="error-message" role="alert">
      <span className="error-message__icon" aria-hidden="true">
        !
      </span>
      <h2 className="error-message__title">{title}</h2>
      <p className="error-message__text">{message}</p>
      {onRetry && (
        <button type="button" className="error-message__retry" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
