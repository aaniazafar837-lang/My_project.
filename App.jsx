import React, { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Complete assignment", done: false },
    { id: 2, title: "Study React JS", done: true },
    { id: 3, title: "Prepare presentation", done: false }
  ]);

  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("All");

  const addTask = () => {
    if (!input.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), title: input.trim(), done: false }
    ]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id) => {
    const task = tasks.find(t => t.id === id);
    const updated = prompt("Edit your task:", task.title);

    if (updated && updated.trim()) {
      setTasks(tasks.map(t =>
        t.id === id ? { ...t, title: updated.trim() } : t
      ));
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "Completed") return task.done;
    if (filter === "Pending") return !task.done;
    return true;
  });

  const completed = tasks.filter(t => t.done).length;
  const pending = tasks.length - completed;

  const styles = `
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: #f5f3ff;
      color: #292344;
    }
    .app {
      max-width: 950px;
      margin: 40px auto;
      padding: 25px;
    }
    header {
      background: linear-gradient(135deg,#7655d9,#a78bfa);
      color: white;
      padding: 35px;
      border-radius: 18px;
      margin-bottom: 25px;
    }
    header h1 { margin: 0 0 10px; }
    header p { margin: 0; }
    .stats {
      display: grid;
      grid-template-columns: repeat(3,1fr);
      gap: 15px;
      margin-bottom: 25px;
    }
    .stat {
      background: white;
      padding: 22px;
      border-radius: 14px;
      box-shadow: 0 3px 12px #ddd;
    }
    .stat h2 { color: #7655d9; margin: 5px 0; }
    .add-box, .task-box {
      background: white;
      padding: 22px;
      border-radius: 14px;
      margin-bottom: 20px;
    }
    .add-row {
      display: flex;
      gap: 10px;
    }
    input {
      flex: 1;
      padding: 13px;
      border: 1px solid #ccc;
      border-radius: 8px;
      min-width: 0;
    }
    button {
      border: none;
      border-radius: 8px;
      padding: 11px 15px;
      cursor: pointer;
      background: #7655d9;
      color: white;
      font-weight: bold;
    }
    button:hover { opacity: .85; }
    .filters {
      display: flex;
      gap: 10px;
      margin: 15px 0;
      flex-wrap: wrap;
    }
    .filters button { background: #e9e3ff; color: #6045ad; }
    .filters button.active { background: #7655d9; color: white; }
    .task {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px 0;
      border-bottom: 1px solid #eee;
    }
    .task span { flex: 1; overflow-wrap: anywhere; }
    .done { text-decoration: line-through; color: #999; }
    .edit { background: #e8a83e; }
    .delete { background: #e45b70; }
    .empty { color: #888; text-align: center; padding: 25px; }
    footer { text-align: center; color: #888; margin-top: 30px; }
    @media(max-width:600px) {
      .app { margin: 10px auto; padding: 12px; }
      .stats { gap: 8px; }
      .stat { padding: 12px; }
      .add-row { flex-wrap: wrap; }
    }
  `;

  return (
    <>
      <style>{styles}</style>

      <main className="app">
        <header>
          <h1>AlinaTaskFlow ✨</h1>
          <p>Organize your day. Manage your tasks. Achieve your goals!</p>
        </header>

        <section className="stats">
          <div className="stat">
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>
          <div className="stat">
            <p>Pending Tasks</p>
            <h2>{pending}</h2>
          </div>
          <div className="stat">
            <p>Completed Tasks</p>
            <h2>{completed}</h2>
          </div>
        </section>

        <section className="add-box">
          <h2>+ Add New Task</h2>
          <div className="add-row">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && addTask()}
              placeholder="Enter your task..."
            />
            <button onClick={addTask}>Add Task</button>
          </div>
        </section>

        <section className="task-box">
          <h2>My Tasks 📋</h2>

          <div className="filters">
            {["All", "Pending", "Completed"].map(f => (
              <button
                key={f}
                className={filter === f ? "active" : ""}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          {filteredTasks.length === 0 ? (
            <p className="empty">No tasks found!</p>
          ) : (
            filteredTasks.map(task => (
              <div className="task" key={task.id}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  style={{ flex: "none" }}
                />
                <span className={task.done ? "done" : ""}>
                  {task.title}
                </span>
                <button className="edit" onClick={() => editTask(task.id)}>
                  Edit
                </button>
                <button className="delete" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </section>

        <footer>
          <p>© 2026 AlinaTaskFlow | Stay Organized 🌸</p>
        </footer>
      </main>
    </>
  );
}
