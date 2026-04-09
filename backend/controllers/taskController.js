import Task from '../models/Task.js';

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ adminId: req.admin._id }).populate('studentId', 'name classGrade').sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const createTask = async (req, res) => {
  const { description, studentId } = req.body;
  try {
    const newTask = await Task.create({ description, studentId, adminId: req.admin._id });
    const populatedTask = await Task.findById(newTask._id).populate('studentId', 'name classGrade');
    res.status(201).json(populatedTask);
  } catch (error) {
    res.status(400).json({ message: 'Bad data' });
  }
};

export const updateTaskStatus = async (req, res) => {
  const { status } = req.body;
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, adminId: req.admin._id },
      { status },
      { returnDocument: 'after', runValidators: true }
    ).populate('studentId', 'name classGrade');
    
    if (!task) return res.status(404).json({ message: 'Task not found or unauthorized' });
    res.json(task);
  } catch (error) {
    res.status(400).json({ message: 'Bad data' });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, adminId: req.admin._id });
    if (!task) return res.status(404).json({ message: 'Task not found or unauthorized' });
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
