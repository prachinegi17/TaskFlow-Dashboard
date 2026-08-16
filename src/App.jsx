import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Dashboard from "./pages/Dashboard/Dashboard";
import TaskDetails from "./pages/TaskDetails/TaskDetails";
import NotFound from "./pages/NotFound/NotFound";
import { useGetTasksQuery } from "./features/tasks/tasksApiSlice";
import "./App.css";

function App() {
  const { data: tasks = [] } = useGetTasksQuery();
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div className="app-shell">
      <Header completedCount={completedCount} totalCount={tasks.length} />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks/:id" element={<TaskDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
