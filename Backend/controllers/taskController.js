const db = require("../config/db");

//  CREATE TASK
exports.createTask = (req, res) => {
  const { title, description, status } = req.body;
  const userId = req.user.id;

  const query = `
    INSERT INTO tasks (user_id, title, description, status)
    VALUES (?, ?, ?, ?)
  `;

  db.query(query, [userId, title, description, status], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task created successfully " });
  });
};

//  GET ALL TASKS (only for logged-in user)
exports.getTasks = (req, res) => {
  const userId = req.user.id;

  const query = "SELECT * FROM tasks WHERE user_id = ?";

  db.query(query, [userId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

//  UPDATE TASK
exports.updateTask = (req, res) => {
  const taskId = req.params.id;
  const { title, description, status } = req.body;

  const query = `
    UPDATE tasks 
    SET title = ?, description = ?, status = ?
    WHERE id = ?
  `;

  db.query(query, [title, description, status, taskId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task updated successfully " });
  });
};

//  DELETE TASK
exports.deleteTask = (req, res) => {
  const taskId = req.params.id;

  const query = "DELETE FROM tasks WHERE id = ?";

  db.query(query, [taskId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task deleted successfully " });
  });
};