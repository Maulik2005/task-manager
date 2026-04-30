import { useEffect, useState } from "react";
import API from "../services/api";
import { FaEdit } from "react-icons/fa";
import "./dashboard.css";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "To Do",
  });
  const [filter, setFilter] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  // FETCH TASKS
  const fetchTasks = async () => {
    const res = await API.get("/tasks");

    let filtered = res.data;
    if (filter) {
      filtered = res.data.filter((t) => t.status === filter);
    }

    setTasks(filtered);
  };

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  // CREATE TASK
  const createTask = async () => {
    if (!task.title) return alert("Title required");

    await API.post("/tasks", task);
    setTask({ title: "", description: "", status: "To Do" });
    fetchTasks();
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  // UPDATE TASK
  const updateTask = async (id, updatedTask) => {
    await API.put(`/tasks/${id}`, {
      title: updatedTask.title,
      description: updatedTask.description,
      status: updatedTask.status,
    });
    fetchTasks();
  };

  return (
    <div className="dashboard">
      <h2>Task Manager</h2>

      {/* ADD TASK */}
      <div className="task-form">
        <input
          placeholder="Title"
          value={task.title}
          onChange={(e) => setTask({ ...task, title: e.target.value })}
        />

        <input
          placeholder="Description"
          value={task.description}
          onChange={(e) =>
            setTask({ ...task, description: e.target.value })
          }
        />

        <select
          value={task.status}
          onChange={(e) => setTask({ ...task, status: e.target.value })}
        >
          <option>To Do</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <button onClick={createTask}>Add Task</button>
      </div>

      {/* FILTER */}
      <div className="filter">
        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="">All Tasks</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* TASK CARDS */}
      <div className="task-list">
        {tasks.map((t) => (
          <div key={t.id} className="task-card">

            {/* EDIT ICON */}
            <div
              className="edit-icon"
              onClick={() => setEditingTask(t)}
            >
              <FaEdit />
            </div>

            <h3>{t.title}</h3>
            <p>{t.description}</p>

            <span className={`status ${t.status.replace(" ", "")}`}>
              {t.status}
            </span>

            {/* STATUS UPDATE */}
            <select
              onChange={(e) =>
                updateTask(t.id, { ...t, status: e.target.value })
              }
              value={t.status}
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <div className="actions">
              <button
                className="delete"
                onClick={() => deleteTask(t.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* EDIT MODAL */}
      {editingTask && (
        <div className="modal">
          <div className="modal-content">
            <h3>Edit Task</h3>

            <input
              value={editingTask.title}
              onChange={(e) =>
                setEditingTask({
                  ...editingTask,
                  title: e.target.value,
                })
              }
            />

            <input
              value={editingTask.description}
              onChange={(e) =>
                setEditingTask({
                  ...editingTask,
                  description: e.target.value,
                })
              }
            />

            <select
              value={editingTask.status}
              onChange={(e) =>
                setEditingTask({
                  ...editingTask,
                  status: e.target.value,
                })
              }
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <div className="modal-actions">
              <button
                onClick={async () => {
                  await updateTask(editingTask.id, editingTask);
                  setEditingTask(null);
                }}
              >
                Save
              </button>

              <button onClick={() => setEditingTask(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}