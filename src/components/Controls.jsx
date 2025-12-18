export default function Controls({ setFilter, setSort }) {
  return (
    <div className="controls">
      <h3>Filter:</h3>
      <button onClick={() => setFilter("all")}>All</button>
      <button onClick={() => setFilter("completed")}>Completed</button>
      <button onClick={() => setFilter("overdue")}>Overdue</button>

      <h3>Sort:</h3>
      <button onClick={() => setSort("date")}>By Date</button>
      <button onClick={() => setSort("priority")}>By Priority</button>
    </div>
  );
}
