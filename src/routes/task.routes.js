const express = require('express');
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getAllTasks
} = require('../controllers/task.controller');

const router = express.Router();

// User routes
router.post('/', auth, createTask);
router.get('/', auth, getTasks);
router.put('/:id', auth, updateTask);
router.delete('/:id', auth, deleteTask);

// Admin-only route
router.get('/admin/all', auth, role('admin'), getAllTasks);

module.exports = router;
