import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { 
  Plus, 
  CheckCircle2, 
  Circle, 
  Clock, 
  Trash2, 
  AlertCircle, 
  Loader2, 
  BarChart3, 
  Target, 
  Zap,
  LayoutGrid,
  Search,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';

interface Task {
  _id: string;
  title: string;
  description?: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
}

export const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'MEDIUM' });
  const [submitting, setSubmitting] = useState(false);

  const { user } = useAuth();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get('/tasks');
      setTasks(data.data);
    } catch (error) {
      console.error('Fetch tasks error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/tasks', newTask);
      setShowModal(false);
      setNewTask({ title: '', description: '', priority: 'MEDIUM' });
      fetchTasks();
    } catch (error) {
      console.error('Create task error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await api.put(`/tasks/${id}`, { status });
      setTasks(prev => prev.map(t => t._id === id ? { ...t, status } as Task : t));
    } catch (error) {
      console.error('Update status error:', error);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (error) {
      console.error('Delete task error:', error);
    }
  };

  const stats = {
    total: tasks.length,
    active: tasks.filter(t => t.status !== 'DONE').length,
    completed: tasks.filter(t => t.status === 'DONE').length,
    efficiency: tasks.length ? Math.round((tasks.filter(t => t.status === 'DONE').length / tasks.length) * 100) : 0
  };

  const priorityMeta = {
    LOW: { color: 'text-cyber-emerald', bg: 'bg-cyber-emerald/10', border: 'border-cyber-emerald/20' },
    MEDIUM: { color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20' },
    HIGH: { color: 'text-cyber-rose', bg: 'bg-cyber-rose/10', border: 'border-cyber-rose/20' }
  };

  return (
    <PageTransition>
      <div className="container mx-auto p-6 lg:p-10 pt-32 pb-20">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
               <div className="w-2 h-2 rounded-full bg-cyber-emerald animate-pulse" />
               <span className="text-xs font-bold text-obsidian-400 uppercase tracking-[0.2em]">Mission Control Initialized</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black font-outfit text-white">System Dashboard</h1>
            <p className="text-obsidian-400 mt-2 font-medium tracking-tight">Welcome back, Agent <span className="text-white">{user?.name}</span>. Strategic objectives await.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowModal(true)}
            className="btn-primary flex items-center gap-2 pr-8"
          >
            <div className="bg-white/20 p-1 rounded-lg">
              <Plus size={18} />
            </div>
            New Operation
          </motion.button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Active Operations", val: stats.active, icon: Target, color: "text-primary-400" },
            { label: "Completion Rate", val: `${stats.efficiency}%`, icon: Zap, color: "text-cyber-cyan" },
            { label: "Resources Tracked", val: stats.total, icon: LayoutGrid, color: "text-amber-400" },
            { label: "Archived Ops", val: stats.completed, icon: BarChart3, color: "text-cyber-rose" }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-3xl"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-xl bg-white/5 ${stat.color}`}>
                  <stat.icon size={20} />
                </div>
              </div>
              <p className="text-4xl font-black font-outfit mb-1">{stat.val}</p>
              <p className="text-xs font-bold text-obsidian-400 uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Task Grid */}
        {loading ? (
          <div className="flex flex-col justify-center items-center h-64 gap-4">
            <Loader2 className="animate-spin text-primary-500" size={48} />
            <p className="text-xs font-bold text-obsidian-400 uppercase tracking-widest animate-pulse">Decrypting Mission Data...</p>
          </div>
        ) : tasks.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass border-dashed border-white/10 rounded-[3rem] p-24 text-center"
          >
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-obsidian-600">
              <Search size={40} />
            </div>
            <h2 className="text-2xl font-bold mb-2">No Operations Found</h2>
            <p className="text-obsidian-400 mb-8 max-w-sm mx-auto">The tactical board is clear. Initialize a new operation to begin tracking mission objectives.</p>
            <button onClick={() => setShowModal(true)} className="btn-ghost">Start New Mission</button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {tasks.map((task, i) => (
                <motion.div
                  key={task._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="glass group hover:border-primary-500/30 transition-all rounded-[2rem] overflow-hidden flex flex-col"
                >
                  <div className="p-8 pb-4">
                    <div className="flex justify-between items-start mb-6">
                       <button 
                        onClick={() => updateStatus(task._id, task.status === 'DONE' ? 'TODO' : 'DONE')}
                        className={`transition-all duration-500 rounded-full p-1.5 ${
                          task.status === 'DONE' ? 'bg-cyber-emerald/20 text-cyber-emerald' : 'bg-white/5 text-obsidian-600 hover:text-white'
                        }`}
                      >
                         {task.status === 'DONE' ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                      </button>
                      <span className={`text-[10px] font-black px-3 py-1 rounded-full border uppercase tracking-widest ${priorityMeta[task.priority].color} ${priorityMeta[task.priority].bg} ${priorityMeta[task.priority].border}`}>
                        {task.priority} Priority
                      </span>
                    </div>
                    <h3 className={`text-xl font-bold mb-3 font-outfit leading-snug transition-all ${
                      task.status === 'DONE' ? 'text-obsidian-500 line-through' : 'text-white'
                    }`}>
                      {task.title}
                    </h3>
                    <p className={`text-sm leading-relaxed mb-4 line-clamp-3 font-medium ${
                      task.status === 'DONE' ? 'text-obsidian-600' : 'text-obsidian-400'
                    }`}>
                      {task.description || 'Secure mission brief pending details...'}
                    </p>
                  </div>

                  <div className="mt-auto border-t border-white/5 p-6 bg-white/[0.02] flex items-center justify-between">
                     <div className="flex gap-4">
                        {task.status !== 'DONE' && (
                          <button
                            onClick={() => updateStatus(task._id, 'IN_PROGRESS')}
                            className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest transition-colors ${
                              task.status === 'IN_PROGRESS' ? 'text-cyber-cyan' : 'text-obsidian-400 hover:text-white'
                            }`}
                          >
                            <Clock size={14} />
                            {task.status === 'IN_PROGRESS' ? 'Active' : 'Initiate'}
                          </button>
                        )}
                     </div>
                     <button
                        onClick={() => deleteTask(task._id)}
                        className="p-2 rounded-xl text-obsidian-500 hover:bg-cyber-rose/10 hover:text-cyber-rose transition-all opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={18} />
                      </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Modal */}
        <AnimatePresence>
          {showModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowModal(false)}
                className="absolute inset-0 bg-obsidian-950/80 backdrop-blur-md" 
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="glass w-full max-w-xl rounded-[2.5rem] p-10 relative z-10 shadow-3xl"
              >
                <div className="mb-8">
                  <h2 className="text-3xl font-black font-outfit mb-2">Initialize Operation</h2>
                  <p className="text-obsidian-400 font-medium">Define tactical objectives for the new mission.</p>
                </div>

                <form onSubmit={handleCreateTask} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-obsidian-400 uppercase tracking-widest ml-1">Objective Title</label>
                    <input
                      autoFocus
                      required
                      className="w-full bg-obsidian-900 border border-white/5 text-white px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-bold"
                      placeholder="Mission designation..."
                      value={newTask.title}
                      onChange={e => setNewTask({...newTask, title: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-obsidian-400 uppercase tracking-widest ml-1">Tactical Brief (Optional)</label>
                    <textarea
                      className="w-full bg-obsidian-900 border border-white/5 text-white px-6 py-4 rounded-2xl h-32 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-medium"
                      placeholder="Operational details and mission parameters..."
                      value={newTask.description}
                      onChange={e => setNewTask({...newTask, description: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-obsidian-400 uppercase tracking-widest ml-1">Priority Protocol</label>
                    <div className="grid grid-cols-3 gap-3">
                      {(['LOW', 'MEDIUM', 'HIGH'] as const).map(p => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setNewTask({...newTask, priority: p})}
                          className={`py-3 rounded-xl border text-xs font-black uppercase tracking-widest transition-all ${
                            newTask.priority === p 
                              ? `${priorityMeta[p].bg} ${priorityMeta[p].color} ${priorityMeta[p].border} shadow-lg` 
                              : 'bg-obsidian-900 border-white/5 text-obsidian-600 hover:border-white/10'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-6">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="btn-ghost flex-1 py-4"
                    >
                      Abort
                    </button>
                    <button
                      disabled={submitting}
                      className="btn-primary flex-1 py-4 flex items-center justify-center gap-2"
                    >
                      {submitting ? <Loader2 className="animate-spin" size={20} /> : <ChevronRight size={20} />}
                      Engage Mission
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
};
