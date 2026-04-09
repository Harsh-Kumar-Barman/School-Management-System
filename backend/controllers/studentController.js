import Student from '../models/Student.js';
import Task from '../models/Task.js';

export const getStudents = async (req, res) => {
  try {
    const students = await Student.find({ adminId: req.admin._id }).sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findOne({ _id: req.params.id, adminId: req.admin._id });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const createStudent = async (req, res) => {
  const { name, classGrade, rollNumber } = req.body;
  try {
    const newStudent = await Student.create({ 
      name, 
      classGrade, 
      rollNumber,
      adminId: req.admin._id 
    });
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(400).json({ message: 'Bad data' });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const updatedStudent = await Student.findOneAndUpdate(
      { _id: req.params.id, adminId: req.admin._id },
      req.body,
      // Modern mongoose practice (fixes deprecation warnings):
      { returnDocument: 'after', runValidators: true }
    );
    if (!updatedStudent) return res.status(404).json({ message: 'Student not found or unauthorized' });
    res.json(updatedStudent);
  } catch (error) {
    res.status(400).json({ message: 'Bad data' });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findOneAndDelete({ _id: req.params.id, adminId: req.admin._id });
    if (!student) return res.status(404).json({ message: 'Student not found or unauthorized' });
    
    // Also delete associated tasks
    await Task.deleteMany({ studentId: req.params.id, adminId: req.admin._id });

    res.json({ message: 'Student deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
