import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { tasksAPI } from '../services/api';
import Navbar from '../components/Navbar';
import { Shield, Users, ClipboardList, Loader2, ArrowLeft, Mail } from 'lucide-react';

const AdminDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAllTasks = async () => {
      try {
        const response = await tasksAPI.getAllAdmin();
        setTasks(response.data);
      } catch (err) {
        setError('Failed to fetch tasks. Make sure you have admin privileges.');
      } finally {
        setLoading(false);
      }
    };

    fetchAllTasks();
  }, []);

  // Group tasks by user
  const tasksByUser = tasks.reduce((acc, task) => {
    const userEmail = task.userId?.email || 'Unknown User';
    const userRole = task.userId?.role || 'user';
    if (!acc[userEmail]) {
      acc[userEmail] = { tasks: [], role: userRole };
    }
    acc[userEmail].tasks.push(task);
    return acc;
  }, {});

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Back to Dashboard */}
        <Link
          to="/dashboard"
          className="inline-flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Link>

        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Admin Panel</h1>
            <p className="text-gray-400">View all tasks from all users</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <ClipboardList className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Total Tasks</p>
                <p className="text-2xl font-bold text-white">{tasks.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Users className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Total Users</p>
                <p className="text-2xl font-bold text-white">{Object.keys(tasksByUser).length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <ClipboardList className="h-6 w-6 text-green-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Avg Tasks/User</p>
                <p className="text-2xl font-bold text-white">
                  {Object.keys(tasksByUser).length > 0 
                    ? (tasks.length / Object.keys(tasksByUser).length).toFixed(1) 
                    : 0}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}

        {/* Tasks by User */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 text-purple-400 animate-spin" />
          </div>
        ) : Object.keys(tasksByUser).length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 mb-4">
              <ClipboardList className="h-10 w-10 text-gray-500" />
            </div>
            <h3 className="text-xl font-medium text-gray-300 mb-2">No tasks in the system</h3>
            <p className="text-gray-500">Tasks will appear here when users create them.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(tasksByUser).map(([email, data]) => (
              <div key={email} className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 overflow-hidden">
                {/* User Header */}
                <div className="bg-white/5 px-6 py-4 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                      {email.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span className="text-white font-medium">{email}</span>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        data.role === 'admin' 
                          ? 'bg-amber-500/20 text-amber-300' 
                          : 'bg-blue-500/20 text-blue-300'
                      }`}>
                        {data.role}
                      </span>
                    </div>
                  </div>
                  <span className="text-gray-400 text-sm">
                    {data.tasks.length} task{data.tasks.length !== 1 ? 's' : ''}
                  </span>
                </div>

                {/* User Tasks */}
                <div className="p-4 space-y-2">
                  {data.tasks.map((task) => (
                    <div
                      key={task._id}
                      className="bg-white/5 rounded-lg px-4 py-3 text-white"
                    >
                      {task.title}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
