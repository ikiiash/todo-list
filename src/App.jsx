import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import CategoryLayout from "./layouts/CategoryLayout";
import TaskListPage from "./pages/TaskListPage";
import WeekPage from "./pages/WeekPage";
import AddTaskPanel from "./components/AddTaskPanel";
import "./styles/globals.css"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="today" replace />} />

        <Route path="today" element={<CategoryLayout type="today" />}>
          <Route index element={<TaskListPage type="today" />} />
          <Route path="new" element={<AddTaskPanel />} />
        </Route>

        <Route path="all" element={<CategoryLayout type="all" />}>
          <Route index element={<TaskListPage type="all" />} />
          <Route path="new" element={<AddTaskPanel />} />
        </Route>

        <Route path="week" element={<CategoryLayout type="week" />}>
          <Route index element={<WeekPage />} />
          <Route path=":dayId" element={<TaskListPage type="week" />}>
            <Route path="new" element={<AddTaskPanel />} />
          </Route>
        </Route>

        <Route path="overdue" element={<CategoryLayout type="overdue" />}>
          <Route index element={<TaskListPage type="overdue" />} />
        </Route>

        <Route path="completed" element={<CategoryLayout type="completed" />}>
          <Route index element={<TaskListPage type="completed" />} />
        </Route>

        <Route path="category/:id" element={<CategoryLayout type="category" />}>
          <Route index element={<TaskListPage type="category" />} />
          <Route path="new" element={<AddTaskPanel />} />
        </Route>
      </Route>
    </Routes>
  );
}
