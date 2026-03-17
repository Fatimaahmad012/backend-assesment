const express = require('express');
const taskRoutes = require('./routes/taskRoutes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
    res.send('Server is running! Use /tasks for API.');
});
app.use('/tasks', taskRoutes);

app.use((req, res, next) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});

app.use(errorHandler);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));