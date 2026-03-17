const Task = require('../models/taskModel');
let tasks = [];

const getAllTasks = (query = {}) => {
    const rawPage = query.page;
    const rawLimit = query.limit;
    const pageNum = Math.max(1, parseInt(rawPage, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(rawLimit, 10) || 10));
    const status = query.status ? String(query.status).trim() : null;
    const searchTerm = query.search != null && String(query.search).trim() !== '' ? String(query.search).trim() : null;

    let result = [...tasks];

    if (status) {
        result = result.filter(t => t.status === status);
    }
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        result = result.filter(
            t =>
                (t.title && t.title.toLowerCase().includes(term)) ||
                (t.description && t.description.toLowerCase().includes(term))
        );
    }

    const total = result.length;
    const totalPages = Math.max(1, Math.ceil(total / limitNum));
    const start = (pageNum - 1) * limitNum;
    const paginatedTasks = result.slice(start, start + limitNum);

    return {
        tasks: paginatedTasks,
        total,
        page: pageNum,
        limit: limitNum,
        totalPages,
    };
};

const getTaskById = (id) => tasks.find(t => t.id === parseInt(id));

const createTask = (data) => {
    const status = ['pending', 'completed'].includes(data.status) ? data.status : 'pending';
    const newTask = new Task(Date.now(), data.title, data.description || '', status);
    tasks.push(newTask);
    return newTask;
};

const updateTaskStatus = (id, status) => {
    const task = getTaskById(id);
    if (task) task.status = status;
    return task;
};

const updateTask = (id, updates) => {
    const task = getTaskById(id);
    if (!task) return null;
    if (updates.title !== undefined) task.title = String(updates.title).trim() || task.title;
    if (updates.description !== undefined) task.description = String(updates.description);
    if (updates.status !== undefined && ['pending', 'completed'].includes(updates.status)) {
        task.status = updates.status;
    }
    return task;
};

const deleteTask = (id) => {
    const index = tasks.findIndex(t => t.id === parseInt(id));
    if (index !== -1) return tasks.splice(index, 1);
    return null;
};

module.exports = { getAllTasks, getTaskById, createTask, updateTaskStatus, updateTask, deleteTask };