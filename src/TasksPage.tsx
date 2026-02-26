import { useAppDispatch, useAppSelector } from "./hooks";
import {
  addTask,
  toggleTask,
  deleteTask,
  setFilter,
  clearCompleted,
  editTask,
} from "./tasksSlice";
import { useState } from "react";
import doneIcon from "./assets/done.png";
import undoIcon from "./assets/undo.png";
import editIcon from "./assets/edit.png";
import deleteIcon from "./assets/delete.png";

export const TasksPage = () => {
  const dispatch = useAppDispatch();
  const { tasks, filter } = useAppSelector((state) => state.tasks);
  const [title, setTitle] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");

  const handleAdd = () => {
    if (!title.trim()) return;
    dispatch(addTask(title));
    setTitle("");
  };

  const startEdit = (id: string, title: string) => {
    setEditingId(id);
    setEditingTitle(title);
  };

  const commitEdit = () => {
    if (!editingId) return;
    if (!editingTitle.trim()) return;
    dispatch(editTask({ id: editingId, title: editingTitle }));
    setEditingId(null);
    setEditingTitle("");
  };

  const visibleTasks =
    filter === "all"
      ? tasks
      : filter === "active"
        ? tasks.filter((t) => !t.completed)
        : tasks.filter((t) => t.completed);

  const isActive = (value: "all" | "active" | "completed") =>
    filter === value ? "btn ghost active" : "btn ghost";

  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <main className="page">
      <div className="card">
        <h1 className="title">Task Manager</h1>

        <div className="controls">
          <input
            className="input"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAdd();
            }}
            placeholder="Add a task..."
          />
          <button
            type="button"
            className="btn"
            onClick={handleAdd}
            disabled={!title.trim()}
          >
            Add
          </button>
        </div>

        <div className="filters">
          <button
            type="button"
            className={isActive("all")}
            onClick={() => dispatch(setFilter("all"))}
          >
            All
          </button>
          <button
            type="button"
            className={isActive("active")}
            onClick={() => dispatch(setFilter("active"))}
          >
            Active
          </button>
          <button
            type="button"
            className={isActive("completed")}
            onClick={() => dispatch(setFilter("completed"))}
          >
            Completed
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={() => dispatch(clearCompleted())}
            disabled={completedCount === 0}
          >
            Clear completed
          </button>
        </div>

        <p className="meta">
          Total: {totalCount} | Completed: {completedCount}
        </p>

        <ul className="list">
          {visibleTasks.map((t) => (
            <li key={t.id} className="item">
              <div className="item-left">
                {editingId === t.id ? (
                  <input
                    className="edit"
                    type="text"
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    onBlur={commitEdit}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") commitEdit();
                      if (e.key === "Escape") {
                        setEditingId(null);
                        setEditingTitle("");
                      }
                    }}
                    autoFocus
                  />
                ) : (
                  <span className={`task-text ${t.completed ? "done" : ""}`}>{t.title}</span>
                )}
              </div>
              <div className="actions">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={t.completed ? "Undo" : "Done"}
                  onClick={() => dispatch(toggleTask(t.id))}
                >
                  <img
                    className="icon"
                    src={t.completed ? undoIcon : doneIcon}
                    alt={t.completed ? "Undo" : "Done"}
                  />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Edit"
                  onClick={() => startEdit(t.id, t.title)}
                >
                  <img className="icon" src={editIcon} alt="Edit" />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Delete"
                  onClick={() => dispatch(deleteTask(t.id))}
                >
                  <img className="icon" src={deleteIcon} alt="Delete" />
                </button>
              </div>
            </li>
          ))}
        </ul>
        {visibleTasks.length === 0 && (
          <p className="empty">No tasks here yet</p>
        )}
      </div>
    </main>
  );
};

