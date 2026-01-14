import { createSlice } from "@reduxjs/toolkit";
import { storage } from "../../utils/localStorage.js";

const STORAGE_KEY = "categories";

const generateId = (name) =>
  name.toLowerCase().trim().replace(/\s+/g, "-");

const initialState =
  storage.get(STORAGE_KEY, [
    { id: "work", name: "Work" },
    { id: "personal", name: "Personal" },
    { id: "study", name: "Study" }
  ]);

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    addCategory: {
      reducer: (state, action) => {
        state.push(action.payload);
        storage.set(STORAGE_KEY, state);
      },
      prepare: (name) => {
        const id = generateId(name);
        return { payload: { id, name } };
      }
    },
    removeCategory: (state, action) => {
      const newState = state.filter(cat => cat.id !== action.payload);
      storage.set(STORAGE_KEY, newState);
      return newState;
    },
    updateCategoryName: (state, action) => {
      const { id, newName } = action.payload;
      const category = state.find(cat => cat.id === id);
      if (category) {
        category.name = newName;
        category.id = generateId(newName);
        storage.set(STORAGE_KEY, state);
      }
    },
    reorderCategories: (state, action) => {
      const { sourceIndex, destinationIndex } = action.payload;
      const newState = Array.from(state);
      const [moved] = newState.splice(sourceIndex, 1);
      newState.splice(destinationIndex, 0, moved);
      storage.set(STORAGE_KEY, newState);
      return newState;
    }
  }
});

export const {
  addCategory,
  removeCategory,
  updateCategoryName,
  reorderCategories
} = categoriesSlice.actions;

export default categoriesSlice.reducer;
