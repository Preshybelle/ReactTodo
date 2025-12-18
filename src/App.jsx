import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import Controls from "./components/Controls";
import TodoList from "./components/TodoList";

const APIlink = "https://692c257ac829d464006ea9f8.mockapi.io/MyToDo/MyToDo";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("date");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setLoading(true);
    const res = await fetch(APIlink);
    const data = await res.json();
    setTodos(data);
    setLoading(false);
  };

  const addTodo = async (todo) => {
    const res = await fetch(APIlink, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todo)
    });
    const created = await res.json();
    setTodos(prev => [...prev, created]);
  };

  const deleteTodo = async (id) => {
    if (!confirm("Confirm deletion?")) return;
    await fetch(`${APIlink}/${id}`, { method: "DELETE" });
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const updateTodo = async (updated) => {
    const res = await fetch(`${APIlink}/${updated.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated)
    });
    const data = await res.json();
    setTodos(prev => prev.map(t => (t.id === data.id ? data : t)));
  };

  return (
    <div className="app">
      <h1>Todo List</h1>

      <TodoForm onAdd={addTodo} />
      <Controls setFilter={setFilter} setSort={setSort} />

      <TodoList
        todos={todos}
        loading={loading}
        filter={filter}
        sort={sort}
        onDelete={deleteTodo}
        onUpdate={updateTodo}
      />
    </div>
  );
}


