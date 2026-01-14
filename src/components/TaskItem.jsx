import { useDispatch } from "react-redux";
import { removeTask, toggleComplete, updateTask } from "../features/tasks/tasksSlice.js";
import { useState } from "react";
import "../styles/TaskItem.css";

export default function TaskItem({ task }) {
  const dispatch = useDispatch();
  const [expanded, setExpanded] = useState(false);

  const handleToggleComplete = () => {
    dispatch(toggleComplete(task.id));
  };

  const handleUpdate = (changes) => {
    dispatch(updateTask({ id: task.id, changes }));
  };

  const handleCardClick = (e) => {
    const tag = e.target.tagName.toLowerCase();
    if (!["textarea", "input", "select", "button"].includes(tag)) {
      setExpanded(!expanded);
    }
  };

  return (
    <div
      className={`task-item ${task.completed ? "completed" : ""} ${
        task.pinned ? "pinned" : ""
      }`}
      style={{ borderLeft: `10px solid ${task.color || "#ccc"}` }}
      onClick={handleCardClick}
    >
      <div className="task-header">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={(e) => {
            e.stopPropagation();
            handleToggleComplete();
          }}
        />

        <span className="task-title">{task.title}</span>

        <div className={`task-details ${expanded ? "open" : ""}`}>
        <textarea
          className="task-desc"
          value={task.description}
          placeholder="Add description..."
          onChange={(e) => handleUpdate({description: e.target.value})}
        />
          <div className="task-options">
            <label className="task-color">
              Color
              <input
                type="color"
                value={task.color}
                onChange={(e) => handleUpdate({color: e.target.value})}
              />
            </label>
            <label className="task-priority">
              Priority
              <select
                value={task.priority}
                onChange={(e) => handleUpdate({priority: e.target.value})}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
          </div>
        </div>

        <div className="task-actions">
          <button
            className={`pin-btn ${task.pinned ? "active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              handleUpdate({pinned: !task.pinned});
            }}
          >
            📌
          </button>
          <button
            className="delete-btn"
            onClick={(e) => {
              e.stopPropagation();
              dispatch(removeTask(task.id));
            }}
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
