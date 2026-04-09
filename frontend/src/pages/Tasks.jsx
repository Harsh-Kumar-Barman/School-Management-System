import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Trash2, CheckCircle, Circle, BookOpen, X } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({ description: '', studentId: '' });

  const fetchData = async () => {
    try {
      const [tasksRes, studentsRes] = await Promise.all([
        api.get('/tasks'),
        api.get('/students')
      ]);
      setTasks(tasksRes.data);
      setStudents(studentsRes.data);
    } catch (error) {
      console.error('Failed to fetch data', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = () => {
    setFormData({ description: '', studentId: '' });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks', formData);
      handleCloseModal();
      fetchData();
    } catch (error) {
      console.error('Error saving task', error);
      alert('Failed to save task.');
    }
  };

  const toggleStatus = async (task) => {
    try {
      const newStatus = task.status === 'completed' ? 'pending' : 'completed';
      await api.put(`/tasks/${task._id}`, { status: newStatus });
      fetchData();
    } catch (error) {
      console.error('Error updating task status', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        fetchData();
      } catch (error) {
        console.error('Error deleting task', error);
      }
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">Task Management</h2>
          <p className="text-foreground/60 text-sm mt-1">Assign and track student homework or activities.</p>
        </div>
        <button
          onClick={handleOpenModal}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 shadow-sm"
        >
          <Plus size={18} />
          <span>Assign Task</span>
        </button>
      </div>

      {loading ? (
        <div className="p-8 text-center text-foreground/60">Loading tasks...</div>
      ) : (
        <div className="bg-card rounded-2xl shadow-sm border border-border flex-1 p-6">
          {tasks.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-foreground/50 space-y-4">
              <BookOpen size={48} className="text-border" />
              <p>No tasks assigned yet. Click "Assign Task" to get started.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tasks.map((task) => (
                <div 
                  key={task._id} 
                  className={`border rounded-xl p-5 shadow-sm transition-all relative group ${
                    task.status === 'completed' ? 'bg-background/50 border-green-500/30' : 'bg-card border-border hover:shadow-md'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <button 
                      onClick={() => toggleStatus(task)}
                      className={`mt-1 flex-shrink-0 transition-colors ${task.status === 'completed' ? 'text-green-500' : 'text-foreground/40 hover:text-primary'}`}
                      title="Mark as Completed"
                    >
                      {task.status === 'completed' ? <CheckCircle size={22} /> : <Circle size={22} />}
                    </button>
                    <div className="flex-1 ml-3">
                      <p className={`font-medium ${task.status === 'completed' ? 'text-foreground/60 line-through' : 'text-foreground'}`}>
                        {task.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-border flex justify-between items-center bg-transparent">
                    <div className="text-xs text-foreground/60 flex flex-col">
                      <span className="font-semibold text-foreground/80">{task.studentId?.name || 'Unknown Student'}</span>
                      <span>Class: {task.studentId?.classGrade || 'N/A'}</span>
                    </div>
                    
                    <button 
                      onClick={() => handleDelete(task._id)}
                      className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-card w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-border mt-[-5%] sm:mt-0 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center p-6 border-b border-border">
              <h3 className="text-xl font-bold">Assign New Task</h3>
              <button onClick={handleCloseModal} className="text-foreground/50 hover:text-foreground">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Select Student</label>
                <select
                  required
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                >
                  <option value="" disabled>-- Select a student --</option>
                  {students.map(s => (
                    <option key={s._id} value={s._id}>{s.name} ({s.classGrade})</option>
                  ))}
                </select>
                {students.length === 0 && (
                  <p className="text-xs text-red-500 mt-1">Please add students before assigning tasks.</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Task Description</label>
                <textarea
                  required
                  rows="3"
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="e.g. Complete chapter 5 math exercises"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 text-foreground/70 hover:bg-input rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={students.length === 0 || !formData.description || !formData.studentId}
                  className="px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-lg transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Assign Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
