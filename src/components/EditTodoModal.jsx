import { useState } from "react";

export default function EditTodoModal({ todo, onClose, onSave }) {
  const [title, setTitle] = useState(todo.title);
  const [desc, setDesc] = useState(todo.desc);
  const [due, setDue] = useState(todo.due);
  const [priority, setPriority] = useState(todo.priority);

  const save = () => {
    onSave({
      ...todo,
      title,
      desc,
      due,
      priority
    });
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Edit Task</h2>

        <input value={title} onChange={e => setTitle(e.target.value)} />
        <textarea value={desc} onChange={e => setDesc(e.target.value)} rows="3" />
        <input type="datetime-local" value={due} onChange={e => setDue(e.target.value)} />

        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <div className="modal-actions">
          <button onClick={save}>Save</button>
          <button className="delete-btn" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
