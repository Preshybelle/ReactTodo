import TodoItem from "./TodoItem";

export default function TodoList({ todos, loading, filter, sort, onDelete, onUpdate }) {
  const filtered = todos
    .filter(t => {
      if (filter === "completed") return t.completed;
      if (filter === "overdue") return t.due && new Date(t.due) < new Date() && !t.completed;
      return true;
    })
    .sort((a, b) => {
      if (sort === "priority") {
        const order = { high: 1, medium: 2, low: 3 };
        return order[a.priority] - order[b.priority];
      }
      return new Date(a.due || 0) - new Date(b.due || 0);
    });

  if (loading) return <p>Loading...</p>;
  if (!filtered.length) return <h3>You have no tasks.</h3>;

  return (
    <div className="todo-container">
      {filtered.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}
