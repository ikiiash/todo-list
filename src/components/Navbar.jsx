import "../styles/Navbar.css";
import {NavLink, useNavigate} from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState, useRef } from "react";
import AddCategoryForm from "./AddCategoryForm.jsx";
import RenameCategoryForm from "./RenameCategoryForm.jsx";
import { removeCategory, reorderCategories } from "../features/categories/categoriesSlice.js";
import { useClickOutside } from "../hooks/useClickOutside.js";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export default function Navbar() {
  const categories = useSelector((state) => state.categories);
  const dispatch = useDispatch();
  const [adding, setAdding] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [renamingId, setRenamingId] = useState(null);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useClickOutside(menuRef, () => setOpenMenuId(null));

  const toggleMenu = (id) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    dispatch(
      reorderCategories({
        sourceIndex: result.source.index,
        destinationIndex: result.destination.index
      })
    );
  };

  return (
    <nav>
      <div className="static-links">
        <NavLink to="/all" className="nav-item">All tasks</NavLink>
        <NavLink to="/today" className="nav-item">Today</NavLink>
        {/*<NavLink to="/week" className="nav-item">Week</NavLink>*/}
        <NavLink to="/overdue" className="nav-item">Overdue</NavLink>
        <NavLink to="/completed" className="nav-item">Completed</NavLink>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="categories">
          {(provided) => (
            <div
              className="custom-categories"
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              <p className="categories-title">My categories</p>

              {categories.map((category, index) => (
                <Draggable key={category.id} draggableId={category.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      className="category-item"
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{
                        ...provided.draggableProps.style,
                        background: snapshot.isDragging ? "#eef6ff" : "transparent"
                      }}
                    >
                      {renamingId === category.id ? (
                        <RenameCategoryForm
                          category={category}
                          onFinish={() => {
                            setRenamingId(null);
                          }}
                        />
                      ) : (
                        <>
                          <NavLink to={`/category/${category.id}`} className="nav-item">
                            {category.name}
                          </NavLink>

                          <button className="menu-btn" onClick={() => toggleMenu(category.id)}>
                            ⋮
                          </button>

                          {openMenuId === category.id && (
                            <div className="category-menu" ref={menuRef}>
                              <button
                                onClick={() => {
                                  dispatch(removeCategory(category.id));
                                  navigate("all");
                                  setOpenMenuId(null);
                                }}
                              >
                                Delete
                              </button>
                              <button
                                onClick={() => {
                                  setRenamingId(category.id);
                                  setOpenMenuId(null);
                                }}
                              >
                                Rename
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </Draggable>
              ))}

              {provided.placeholder}

              {adding ? (
                <AddCategoryForm onFinish={() => setAdding(false)} />
              ) : (
                <button className="nav-item add-btn" onClick={() => setAdding(true)}>
                  + Add category
                </button>
              )}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </nav>
  );
}
