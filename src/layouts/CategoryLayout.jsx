import { Outlet, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import "../styles/CategotyLayout.css";

export default function CategoryLayout({ type }) {
  const { id, dayId } = useParams();
  const categories = useSelector((state) => state.categories);

  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getTitle = () => {
    switch (type) {
      case "today":
        return "Today";
      case "all":
        return "All tasks";
      case "overdue":
        return "Overdue";
      case "completed":
        return "Completed";
      case "category": {
        const category = categories.find((cat) => cat.id === id);
        return category ? category.name : "Category";
      }
      case "week":
        return dayId ? `Tasks for ${dayId}` : "Week";
      default:
        return "";
    }
  };

  return (
    <div className="category-layout">
      <div className="category-header">
        <h1>{getTitle()}</h1>
        <div className="datetime">
          <div className="date">{now.toLocaleDateString()}</div>
          <div className="time">{now.toLocaleTimeString()}</div>
        </div>
      </div>
      <Outlet context={{ sectionType: type, categoryId: id, date: dayId }} />
    </div>
  );
}
