import TaskItem from "../TaskItem/TaskItem";
import "./TaskList.css";

/**
 * Dumb presentational list - just maps tasks to <TaskItem>. Loading,
 * error, and empty states are handled one level up in Dashboard.jsx
 * so this component only ever renders when there's real data.
 */
function TaskList({ tasks }) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}

export default TaskList;
