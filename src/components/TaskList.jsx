// components/TaskList.jsx
import "../styles/TaskList.css";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks }) {
  return (
    <div className="task-list">
      {tasks.length === 0 && <p className="empty">No tasks yet</p>}
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
