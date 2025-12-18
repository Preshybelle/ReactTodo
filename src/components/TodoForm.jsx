import { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [due, setDue] = useState("");
  const [priority, setPriority] = useState("low");

  const submit = () => {
    if (!title.trim()) return alert("Title required");

    onAdd({
      title,
      desc,
      due,
      priority,
      completed: false
    });

    setTitle("");
    setDesc("");
    setDue("");
    setPriority("low");
  };

  return (
    <div className="todo-form">
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title..." />
      <textarea value={desc} onChange={e => setDesc(e.target.value)} rows="3" placeholder="Task description..." />
      <input type="datetime-local" value={due} onChange={e => setDue(e.target.value)} />

      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="low">Low Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="high">High Priority</option>
      </select>

      <button className="add-btn" onClick={submit}>Add Task</button>
    </div>
  );
}
