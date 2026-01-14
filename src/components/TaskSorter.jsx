import { useState } from "react";
import "../styles/TaskSorter.css";

export default function TaskSorter({ onChange }) {
  const [sortBy, setSortBy] = useState("priority");

  const handleChange = (e) => {
    const value = e.target.value;
    setSortBy(value);
    onChange(value);
  };

  return (
    <div className="task-sorter">
      <label htmlFor="sort-select">Sort by:</label>
      <select id="sort-select" value={sortBy} onChange={handleChange}>
        <option value="createdAt">Date created</option>
        <option value="title">Title</option>
        <option value="priority">Priority</option>
      </select>
    </div>
  );
}
