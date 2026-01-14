import { createSelector } from "@reduxjs/toolkit";

export const selectFilteredTasks = ({ sectionType, categoryId, date }) =>
  createSelector(
    [(state) => state.tasks],
    (tasks) => {
      const today = new Date().toISOString().split("T")[0];

      switch (sectionType) {
        case "today":
          return tasks.filter(task => task.dueDate?.startsWith(today));

        case "overdue":
          return tasks.filter(
            task => task.dueDate && task.dueDate < today && !task.completed
          );

        case "completed":
          return tasks.filter(task => task.completed);

        case "category":
          return tasks.filter(task => String(task.categoryId) === String(categoryId));

        case "week":
          if (!date) return [];
          return tasks.filter(task => task.dueDate?.startsWith(date));

        case "date":
          if (!date) return [];
          return tasks.filter(task => task.dueDate?.startsWith(date));

        case "all":
        default:
          return tasks.map(t => ({ ...t }));
      }
    }
  );
