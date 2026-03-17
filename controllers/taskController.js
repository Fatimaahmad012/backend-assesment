const taskService = require('../services/taskService');

exports.getTasks = (req, res) => {
    const result = taskService.getAllTasks(req.query || {});
    res.json(result);
};

exports.getTaskById = (req, res) => {
    const id = req.params.id;
    if (!id || isNaN(Number(id))) {
        return res.status(400).json({ message: "Valid task ID is required" });
    }
    const task = taskService.getTaskById(id);
    task ? res.json(task) : res.status(404).json({ message: "Task not found" });
};

exports.createTask = (req, res) => {
    const body = req.body;
    if (!body || typeof body !== 'object') {
        return res.status(400).json({ message: "Request body is required (JSON)" });
    }
    const { title, description, status } = body;
    if (!title) return res.status(400).json({ message: "Title is required" });
    if (typeof title !== 'string') return res.status(400).json({ message: "Title must be a string" });
    if (title.trim() === '') return res.status(400).json({ message: "Title cannot be empty" });
    if (status && !['pending', 'completed'].includes(status)) {
        return res.status(400).json({ message: 'Status must be "pending" or "completed"' });
    }
    const newTask = taskService.createTask(body);
    res.status(201).json(newTask);
};

exports.updateTask = (req, res) => {
    const id = req.params.id;
    const body = req.body;
    if (!id || isNaN(Number(id))) {
        return res.status(400).json({ message: "Valid task ID is required" });
    }
    if (!body || typeof body !== 'object') {
        return res.status(400).json({ message: "Request body is required (JSON)" });
    }
    const updates = {};
    if (body.title !== undefined) {
        if (typeof body.title !== 'string' || body.title.trim() === '') {
            return res.status(400).json({ message: "Title must be a non-empty string" });
        }
        updates.title = body.title.trim();
    }
    if (body.description !== undefined) updates.description = body.description;
    if (body.status !== undefined) {
        if (!['pending', 'completed'].includes(body.status)) {
            return res.status(400).json({ message: 'Status must be "pending" or "completed"' });
        }
        updates.status = body.status;
    }
    if (Object.keys(updates).length === 0) {
        return res.status(400).json({ message: "Send at least one field to update: title, description, or status" });
    }
    const updated = taskService.updateTask(id, updates);
    updated ? res.json(updated) : res.status(404).json({ message: "Task not found" });
};

exports.deleteTask = (req, res) => {
    const id = req.params.id;
    if (!id || isNaN(Number(id))) {
        return res.status(400).json({ message: "Valid task ID is required" });
    }
    const deleted = taskService.deleteTask(id);
    deleted ? res.json({ message: "Deleted successfully" }) : res.status(404).json({ message: "Not found" });
};