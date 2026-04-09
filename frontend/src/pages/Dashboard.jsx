import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Users, BookOpen, CheckCircle, Clock, X } from 'lucide-react';

const Dashboard = () => {
  const [data, setData] = useState({
    students: [],
    tasks: []
  });
  const [loading, setLoading] = useState(true);
  const [activeModal, setActiveModal] = useState(null); // 'students', 'tasks', 'completed', 'pending'

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [studentsRes, tasksRes] = await Promise.all([
          api.get('/students'),
          api.get('/tasks')
        ]);
        
        setData({
          students: studentsRes.data,
          tasks: tasksRes.data
        });
      } catch (error) {
        console.error('Error fetching dashboard stats', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const completedTasks = data.tasks.filter(t => t.status === 'completed');
  const pendingTasks = data.tasks.filter(t => t.status !== 'completed');

  const statCards = [
    { id: 'students', title: 'Total Students', value: data.students.length, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { id: 'tasks', title: 'Total Tasks', value: data.tasks.length, icon: BookOpen, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { id: 'completed', title: 'Completed Tasks', value: completedTasks.length, icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-500/10' },
    { id: 'pending', title: 'Pending Tasks', value: pendingTasks.length, icon: Clock, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  ];

  const getModalTitle = () => {
    switch(activeModal) {
      case 'students': return 'Your Students';
      case 'tasks': return 'All Tasks';
      case 'completed': return 'Completed Tasks';
      case 'pending': return 'Pending Tasks';
      default: return '';
    }
  };

  const getModalContent = () => {
    let listData = [];
    if (activeModal === 'students') listData = data.students;
    if (activeModal === 'tasks') listData = data.tasks;
    if (activeModal === 'completed') listData = completedTasks;
    if (activeModal === 'pending') listData = pendingTasks;

    if (listData.length === 0) return <p className="text-foreground/50 py-4">No data available.</p>;

    return (
      <ul className="divide-y divide-border">
        {listData.map((item) => (
          <li key={item._id} className="py-3 px-2 flex justify-between items-start hover:bg-input/30 rounded-lg transition-colors">
            {activeModal === 'students' ? (
              <div>
                <p className="font-medium text-foreground">{item.name}</p>
                <p className="text-xs text-foreground/60">Class: {item.classGrade} {item.rollNumber ? `| Roll: ${item.rollNumber}` : ''}</p>
              </div>
            ) : (
              <div className="w-full">
                <p className="font-medium text-foreground">{item.description}</p>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-xs text-foreground/60">Student: {item.studentId?.name || 'Unknown'}</p>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${item.status === 'completed' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                    {item.status}
                  </span>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    );
  };

  if (loading) {
    return <div className="p-8 text-center text-foreground/60">Loading stats...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <div 
            key={i} 
            onClick={() => setActiveModal(stat.id)}
            className="bg-card p-6 rounded-2xl shadow-sm border border-border flex items-center justify-between hover:shadow-md cursor-pointer transition-all hover:scale-[1.02] active:scale-95"
            title={`View ${stat.title}`}
          >
            <div>
              <p className="text-sm text-foreground/60 mb-1">{stat.title}</p>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            </div>
            <div className={`w-14 h-14 rounded-full flex items-center justify-center ${stat.bg}`}>
              <stat.icon className={`w-7 h-7 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Recent Students Panel */}
        <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
          <div className="p-5 border-b border-border flex justify-between items-center bg-input/5">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Users size={18} className="text-blue-500" />
              Recently Added Students
            </h3>
          </div>
          <div className="divide-y divide-border">
            {data.students.slice(0, 4).map(student => (
              <div key={student._id} className="p-4 flex justify-between items-center hover:bg-input/10 transition-colors">
                <div>
                  <p className="font-medium text-sm text-foreground">{student.name}</p>
                  <p className="text-xs text-foreground/60 mt-0.5">Grade: {student.classGrade}</p>
                </div>
                <div className="text-xs font-medium px-2.5 py-1 bg-blue-500/10 text-blue-500 rounded-lg">
                  {student.rollNumber ? `Roll: ${student.rollNumber}` : 'New'}
                </div>
              </div>
            ))}
            {data.students.length === 0 && (
              <div className="p-8 text-center text-sm text-foreground/50">No students found.</div>
            )}
           </div>
        </div>

        {/* Recent Tasks Panel */}
        <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
          <div className="p-5 border-b border-border flex justify-between items-center bg-input/5">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <BookOpen size={18} className="text-purple-500" />
              Latest Tasks
            </h3>
          </div>
          <div className="divide-y divide-border">
            {data.tasks.slice(0, 4).map(task => (
               <div key={task._id} className="p-4 flex justify-between items-center hover:bg-input/10 transition-colors">
                 <div>
                   <p className="font-medium text-sm text-foreground line-clamp-1 truncate max-w-[200px]">{task.description}</p>
                   <p className="text-xs text-foreground/60 mt-0.5">For: {task.studentId?.name || 'Unknown'}</p>
                 </div>
                 <div className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full whitespace-nowrap ml-3 ${
                    task.status === 'completed' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                  }`}>
                    {task.status}
                 </div>
               </div>
            ))}
            {data.tasks.length === 0 && (
              <div className="p-8 text-center text-sm text-foreground/50">No tasks found.</div>
            )}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-card w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-border mt-[-5%] sm:mt-0 animate-in fade-in zoom-in duration-200 flex flex-col max-h-[80vh]">
            <div className="flex justify-between items-center p-6 border-b border-border shrink-0">
              <h3 className="text-xl font-bold">{getModalTitle()}</h3>
              <button onClick={() => setActiveModal(null)} className="text-foreground/50 hover:text-foreground">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto w-full custom-scrollbar">
              {getModalContent()}
            </div>
            <div className="p-4 border-t border-border shrink-0 text-right bg-input/10">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-lg transition-colors text-sm shadow-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
