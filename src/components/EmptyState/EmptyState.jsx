import "./EmptyState.css";

function EmptyState({
  title = "No tasks yet",
  message = "Add your first task above to start tracking your flow.",
}) {
  return (
    <div className="empty-state">
      <span className="empty-state__mark" aria-hidden="true" />
      <h2 className="empty-state__title">{title}</h2>
      <p className="empty-state__text">{message}</p>
    </div>
  );
}

export default EmptyState;
