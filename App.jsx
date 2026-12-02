import "./App.css";
import { useState, useEffect } from "react";

const API_URL = "https://taskmanager-6-gbpn.onrender.com";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/`)
      .then((res) => res.json())
      .then((data) => {
        setTasks(data.data);
      })
      .catch((error) => console.error("Fetch error:", error));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const task = {
      title,
      description,
    };

    if (!title || !description) {
      alert("Please check all fields");
      return;
    }

    // UPDATE
    if (editId) {
      const response = await fetch(
        `${API_URL}/tasks/${editId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(task),
        }
      );

      const data = await response.json();

      setTasks(
        tasks.map((t) =>
          t._id === editId ? data.data : t
        )
      );

      setEditId(null);
    }

    // CREATE
    else {
      const response = await fetch(
        `${API_URL}/tasks`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(task),
        }
      );

      const data = await response.json();

      setTasks([...tasks, data.data]);
    }

    setTitle("");
    setDescription("");
  };

  const handleClick = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditId(task._id);
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/tasks/${id}`, {
      method: "DELETE",
    });

    setTasks(tasks.filter((task) => task._id !== id));
  };

  const filterSearch = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="container">
          <div className="card">
            <h1>Task Manager</h1>

            <input
              className="Search"
              type="search"
              placeholder="Search Title"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <br />

            <div className="form">
              <input
                type="text"
                name="title"
                placeholder="Task Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                name="description"
                placeholder="Task Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <button type="submit">
                {editId ? "Update Task" : "Add Task"}
              </button>
            </div>

            <div className="tasks">
              {filterSearch.length === 0 ? (
                <p>No tasks found</p>
              ) : (
                filterSearch.map((task) => (
                  <div className="task" key={task._id}>
                    <h3>Title: {task.title}</h3>
                    <p>Description: {task.description}</p>

                    <div className="actions">
                      <button
                        type="button"
                        className="edit"
                        onClick={() => handleClick(task)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete"
                        onClick={() => handleDelete(task._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </form>
    </>
  );
}

export default App;
