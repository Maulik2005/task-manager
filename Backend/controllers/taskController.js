const db = require("../config/db");

// CREATE TASK
exports.createTask = (req, res) => {
  const { title, description, status } = req.body;
  const userId = req.user.id;

  console.log("Creating task for user:", userId);
  console.log("Task data:", { title, description, status });

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const query = `INSERT INTO tasks (user_id, title, description, status) VALUES (?, ?, ?, ?)`;
  const statusValue = status || "To Do";

  db.query(query, [userId, title, description || "", statusValue], (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Task created successfully", id: result.insertId });
  });
};

// GET ALL TASKS
exports.getTasks = (req, res) => {
  const userId = req.user.id;

  console.log("Fetching tasks for user:", userId);

  const query = "SELECT * FROM tasks WHERE user_id = ?";

  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};

// UPDATE TASK
exports.updateTask = (req, res) => {
  const taskId = req.params.id;
  const { title, description, status } = req.body;

  const query = `UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?`;

  db.query(query, [title, description || "", status, taskId], (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Task updated successfully" });
  });
};

// DELETE TASK
exports.deleteTask = (req, res) => {
  const taskId = req.params.id;

  const query = "DELETE FROM tasks WHERE id = ?";

  db.query(query, [taskId], (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Task deleted successfully" });
  });
};