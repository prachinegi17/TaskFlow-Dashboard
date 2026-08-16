import { useParams, useNavigate } from "react-router-dom";
import {
  useGetTasksQuery,
  useGetTaskByIdQuery,
  useDeleteTaskMutation,
} from "../../features/tasks/tasksApiSlice";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import "./TaskDetails.css";

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [deleteTask] = useDeleteTaskMutation();

  const { data: tasks, isLoading: isListLoading } = useGetTasksQuery();
  const cachedTask = tasks?.find((task) => String(task.id) === id);
  const needsIndividualFetch = !isListLoading && !cachedTask && Number(id) > 0 && Number(id) <= 200;

  const {
    data: fetchedTask,
    isLoading: isDetailLoading,
    isError,
    refetch,
  } = useGetTaskByIdQuery(id, { skip: !needsIndividualFetch });

  const task = cachedTask || fetchedTask;
  const isLoading = isListLoading || (needsIndividualFetch && isDetailLoading);

  const handleDelete = () => {
    deleteTask(Number(id));
    navigate("/");
  };

  if (isLoading) {
    return <LoadingSpinner label="Loading task…" />;
  }

  if (isError && !task) {
    return <ErrorMessage message="We couldn't load this task." onRetry={refetch} />;
  }

  if (!task) {
    return (
      <ErrorMessage
        title="Task not found"
        message="This task may have been deleted, or the page was refreshed after it was added locally."
      />
    );
  }

  return (
    <article className="task-details">
      <button type="button" className="task-details__back" onClick={() => navigate("/")}>
        ← Back
      </button>

      <div className="task-details__card">
        <span
          className={`task-details__status ${
            task.completed ? "task-details__status--done" : "task-details__status--pending"
          }`}
        >
          {task.completed ? "Completed" : "Pending"}
        </span>

        <h1 className={`task-details__title ${task.completed ? "task-details__title--done" : ""}`}>
          {task.title}
        </h1>

        <dl className="task-details__meta">
          <div className="task-details__meta-row">
            <dt>Task ID</dt>
            <dd>{task.id}</dd>
          </div>
          <div className="task-details__meta-row">
            <dt>User ID</dt>
            <dd>{task.userId}</dd>
          </div>
          <div className="task-details__meta-row">
            <dt>Status</dt>
            <dd>{task.completed ? "Completed" : "Pending"}</dd>
          </div>
        </dl>

        <div className="task-details__description">
          <h2>Description</h2>
          <p>
            No description was provided for this task.
          </p>
        </div>

        <button type="button" className="task-details__delete" onClick={handleDelete}>
          Delete Task
        </button>
      </div>
    </article>
  );
}

export default TaskDetails;
