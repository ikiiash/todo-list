import { useState } from "react";
import AddTaskForm from "../components/AddTaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import TaskSorter from "../components/TaskSorter.jsx";
import "../styles/TaskListPage.css";
import { useSelector } from "react-redux";
import { useOutletContext } from "react-router-dom";
import { selectFilteredTasks } from "../features/tasks/taskSelectors.js";

export default function TaskListPage() {
  const { sectionType, categoryId, date } = useOutletContext();
  const tasks = useSelector(
    selectFilteredTasks({ sectionType, categoryId, date })
  );

  const [sortBy, setSortBy] = useState("priority");

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;

    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    }
    if (sortBy === "priority") {
      const order = { high: 1, medium: 2, low: 3 };
      return order[a.priority] - order[b.priority];
    }

    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <div className="task-list-page">
      {sectionType !== "all" && (
        <AddTaskForm
          defaultCategoryId={sectionType === "category" ? categoryId : null}
          defaultDate={
            sectionType === "today"
              ? new Date().toISOString().split("T")[0]
              : date || null
          }
        />
      )}

      <TaskSorter onChange={setSortBy} />

      <TaskList tasks={sortedTasks} />
    </div>
  );
}
