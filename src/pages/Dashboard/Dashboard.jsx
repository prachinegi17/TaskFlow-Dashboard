import { useGetTasksQuery } from "../../features/tasks/tasksApiSlice";
import AddTaskForm from "../../components/AddTaskForm/AddTaskForm";
import TaskList from "../../components/TaskList/TaskList";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import EmptyState from "../../components/EmptyState/EmptyState";
import "./Dashboard.css";

function Dashboard() {
  const { data: tasks, isLoading, isError, refetch } = useGetTasksQuery();

  return (
    <section className="dashboard">
      <AddTaskForm />

      {isLoading && <LoadingSpinner label="Loading tasks…" />}

      {isError && (
        <ErrorMessage
          message="We couldn't load your tasks from the server. Check your connection and try again."
          onRetry={refetch}
        />
      )}

      {!isLoading && !isError && tasks?.length === 0 && <EmptyState />}

      {!isLoading && !isError && tasks?.length > 0 && <TaskList tasks={tasks} />}
    </section>
  );
}

export default Dashboard;
