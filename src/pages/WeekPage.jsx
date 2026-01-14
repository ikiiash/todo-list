import { Link } from "react-router-dom";
import "../styles/WeekPage.css";

export default function WeekPage() {
  const today = new Date();

  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i + 1); // начинаем с завтра
    return date;
  });

  const formatDate = (date) =>
    date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });

  return (
    <div className="week-page">
      <h2>Pick a day</h2>
      <ul className="week-list">
        {days.map((day) => {
          const id = day.toISOString().split("T")[0]; // YYYY-MM-DD
          return (
            <li key={id} className="week-item">
              <Link to={`/week/${id}`} className="week-link">
                {formatDate(day)}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
