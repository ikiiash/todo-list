import { useState, useRef, useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateCategoryName } from "../features/categories/categoriesSlice.js";
import { useClickOutside } from "../hooks/useClickOutside.js";
import "../styles/AddCategoryForm.css";
import {useNavigate} from "react-router-dom";

export default function RenameCategoryForm({ category, onFinish }) {
  const [name, setName] = useState(category.name);
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useClickOutside(wrapperRef, onFinish);

  const handleSave = () => {
    if (!name.trim()) {
      onFinish?.();
      return;
    }
    const newId = name.toLowerCase().trim().replace(/\s+/g, "-");
    dispatch(updateCategoryName({ id: category.id, newName: name }));
    navigate(`/category/${newId}`);

    onFinish?.();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSave();
  };

  return (
    <form className="add-category-form" onSubmit={handleSubmit} ref={wrapperRef}>
      <input
        ref={inputRef}
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="add-category-input"
      />
      <button type="submit" className="confirm-btn">✓</button>
    </form>
  );
}
