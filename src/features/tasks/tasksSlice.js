import { createSlice } from "@reduxjs/toolkit";
import { storage } from "../../utils/localStorage.js";

const STORAGE_KEY = "tasks";

const initialState = storage.get(STORAGE_KEY, []);

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.push(action.payload);
        storage.set(STORAGE_KEY, state);
      },
      prepare(payload) {
        const now = new Date();
        const timestamp = now.getTime();
        return {
          payload: {
            id: timestamp,
            title: payload.title?.trim() || "Untitled",
            description: payload.description?.trim() || "",
            dueDate: payload.dueDate || null,
            categoryId: payload.categoryId || null,
            completed: payload.completed ?? false,
            priority: payload.priority || "low",
            createdAt: now.toISOString(),
            updatedAt: now.toISOString(),
          },
        };
      },
    },

    removeTask(state, action) {
      const newState = state.filter(task => task.id !== action.payload);
      storage.set(STORAGE_KEY, newState);
      return newState;
    },

    updateTask(state, action) {
      const { id, changes } = action.payload;
      const task = state.find(t => t.id === id);
      if (task) {
        Object.assign(task, changes);
        task.updatedAt = new Date().toISOString();
        storage.set(STORAGE_KEY, state);
      }
    },

    toggleComplete(state, action) {
      const task = state.find(t => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
        task.updatedAt = new Date().toISOString();
        storage.set(STORAGE_KEY, state);
      }
    },
  },
});

export const { addTask, removeTask, updateTask, toggleComplete } =
  tasksSlice.actions;
export default tasksSlice.reducer;
