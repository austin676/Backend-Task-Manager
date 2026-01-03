import { useState, useEffect } from 'react';
import { tasksAPI } from '../services/api';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import { ClipboardList, Loader2, Inbox } from 'lucide-react';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      const response = await tasksAPI.getAll();
      setTasks(response.data);
    } catch (err) {
      setError('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async (title) => {
    try {
      const response = await tasksAPI.create({ title });
      setTasks([response.data, ...tasks]);
    } catch (err) {
      setError('Failed to create task');
    }
  };

  const handleUpdateTask = async (id, title) => {
    try {
      const response = await tasksAPI.update(id, { title });
      setTasks(tasks.map((task) => (task._id === id ? response.data : task)));
    } catch (err) {
      setError('Failed to update task');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await tasksAPI.delete(id);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl">
            <ClipboardList className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">My Tasks</h1>
            <p className="text-gray-400">Manage your daily tasks efficiently</p>
          </div>
        </div>

        {/* Task Form */}
        <div className="mb-8">
          <TaskForm onSubmit={handleCreateTask} />
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-xl mb-6">
            {error}
            <button onClick={() => setError('')} className="float-right text-red-300 hover:text-red-100">
              ×
            </button>
          </div>
        )}

        {/* Task List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 text-purple-400 animate-spin" />
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 mb-4">
              <Inbox className="h-10 w-10 text-gray-500" />
            </div>
            <h3 className="text-xl font-medium text-gray-300 mb-2">No tasks yet</h3>
            <p className="text-gray-500">Create your first task to get started!</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400 text-sm">{tasks.length} task{tasks.length !== 1 ? 's' : ''}</span>
            </div>
            {tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onUpdate={handleUpdateTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
