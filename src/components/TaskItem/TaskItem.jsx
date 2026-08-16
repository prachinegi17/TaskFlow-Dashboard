import { useNavigate } from "react-router-dom";
import { useUpdateTaskMutation, useDeleteTaskMutation } from "../../features/tasks/tasksApiSlice";
import "./TaskItem.css";

function TaskItem({ task }) {
  const navigate = useNavigate();
  const [updateTask] = useUpdateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const handleToggle = (event) => {
    event.stopPropagation();
    updateTask({ id: task.id, completed: !task.completed });
  };

  const handleDelete = (event) => {
    event.stopPropagation();
    deleteTask(task.id);
  };

  const handleRowClick = () => {
    navigate(`/tasks/${task.id}`);
  };

  return (
    <li
      className={`task-item ${task.completed ? "task-item--completed" : ""}`}
      onClick={handleRowClick}
    >
      <input
        type="checkbox"
        className="task-item__checkbox"
        checked={task.completed}
        onChange={handleToggle}
        onClick={(event) => event.stopPropagation()}
        aria-label={`Mark "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
      />
      <span className="task-item__title">{task.title}</span>
      <button
        type="button"
        className="task-item__delete"
        onClick={handleDelete}
        aria-label={`Delete "${task.title}"`}
      >
        Delete
      </button>
    </li>
  );
}

export default TaskItem;
