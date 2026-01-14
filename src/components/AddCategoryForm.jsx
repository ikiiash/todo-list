import { useState, useRef, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addCategory } from "../features/categories/categoriesSlice.js";
import { useNavigate } from "react-router-dom";
import { useClickOutside } from "../hooks/useClickOutside.js";
import "../styles/AddCategoryForm.css";

export default function AddCategoryForm({ onFinish }) {
  const [name, setName] = useState("");
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useClickOutside(wrapperRef, onFinish);

  const saveCategory = () => {
    if (!name.trim()) {
      onFinish?.();
      return;
    }
    const action = addCategory(name);
    dispatch(action);
    navigate(`/category/${action.payload.id}`);
    onFinish?.();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveCategory();
  };

  return (
    <form
      className="add-category-form"
      onSubmit={handleSubmit}
      ref={wrapperRef}
    >
      <input
        ref={inputRef}
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="New category"
        className="add-category-input"
      />
      <button type="submit" className="confirm-btn">✓</button>
    </form>
  );
}
