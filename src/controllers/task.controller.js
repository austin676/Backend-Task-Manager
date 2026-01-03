const Task = require('../models/task');

exports.createTask = async (req, res) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({ message: "Title is required" });
    }
    const task = await Task.create({
      title: req.body.title,
      userId: req.user.id
    });
    res.status(201).json(task);
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: "Failed to create task", error: error.message });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.id }).sort({ _id: -1 });
    res.json(tasks);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ message: "Failed to fetch tasks", error: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    // Check if task exists and belongs to user
    const existingTask = await Task.findById(req.params.id);
    if (!existingTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (existingTask.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to update this task" });
    }
    
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { title: req.body.title },
      { new: true }
    );
    res.json(task);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: "Failed to update task", error: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    // Check if task exists and belongs to user
    const existingTask = await Task.findById(req.params.id);
    if (!existingTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (existingTask.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to delete this task" });
    }
    
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: "Failed to delete task", error: error.message });
  }
};

exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate('userId', 'name email role').sort({ _id: -1 });
    res.json(tasks);
  } catch (error) {
    console.error('Get all tasks error:', error);
    res.status(500).json({ message: "Failed to fetch all tasks", error: error.message });
  }
};
