import { useState } from "react";
import { useAddTaskMutation } from "../../features/tasks/tasksApiSlice";
import "./AddTaskForm.css";


function AddTaskForm() {
  const [title, setTitle] = useState("");
  const [addTask, { isLoading }] = useAddTaskMutation();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    try {
      await addTask({ title: trimmed, completed: false, userId: 1 }).unwrap();
      setTitle("");
    } catch {
    }
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="add-task-form__input"
        placeholder="Add a new task…"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        disabled={isLoading}
        aria-label="New task title"
      />
      <button
        type="submit"
        className="add-task-form__button"
        disabled={isLoading || !title.trim()}
      >
        {isLoading ? "Adding" : "Add Task"}
      </button>
    </form>
  );
}

export default AddTaskForm;
