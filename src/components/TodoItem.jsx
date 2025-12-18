import { useState } from "react";
import EditTodoModal from "./EditTodoModal";

export default function TodoItem({ todo, onDelete, onUpdate }) {
  const [showModal, setShowModal] = useState(false);

  const overdue = todo.due && new Date(todo.due) < new Date() && !todo.completed;

  return (
    <>
      <div className={`todo ${todo.priority} ${todo.completed ? "done" : ""} ${overdue ? "overdue" : ""}`}>
        <h3>{todo.title}</h3>
        <p>{todo.desc}</p>

        <small>
          Due: {todo.due || "No date"}{" "}
          {overdue && <span style={{ color: "red" }}>(Overdue)</span>}
        </small>

        <label>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onUpdate({ ...todo, completed: !todo.completed })}
          />
          Completed
        </label>

        <div className="card-buttons">
          <button className="edit-btn" onClick={() => setShowModal(true)}>
            Edit
          </button>
          <button className="delete-btn" onClick={() => onDelete(todo.id)}>
            Delete
          </button>
        </div>
      </div>

      {showModal && (
        <EditTodoModal
          todo={todo}
          onClose={() => setShowModal(false)}
          onSave={onUpdate}
        />
      )}
    </>
  );
}
