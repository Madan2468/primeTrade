import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { UserPlus, Mail, Lock, User as UserIcon, Loader2, ShieldCheck, Zap } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { motion } from 'framer-motion';

export const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'USER'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/auth/register', formData);
      navigate('/login', { state: { message: 'Enlistment successful! Access your station.' } });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Enlistment failed. System rejection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center p-6 pt-24">
        <div className="w-full max-w-lg relative">
          {/* Decorative Background Elements */}
          <div className="absolute top-0 -right-20 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-20 w-64 h-64 bg-cyber-cyan/5 rounded-full blur-3xl" />

          <div className="glass p-10 rounded-[2.5rem] relative z-10 shadow-2xl">
            <div className="text-center mb-10">
              <motion.div 
                initial={{ rotate: -10, scale: 0.9 }}
                animate={{ rotate: 0, scale: 1 }}
                className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-400 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20 mx-auto mb-6"
              >
                <UserPlus className="text-white" size={32} />
              </motion.div>
              <h1 className="text-4xl font-black mb-2 font-outfit">Enlist for Mission</h1>
              <p className="text-obsidian-400 font-medium tracking-tight">Begin your journey towards AI-driven operational excellence.</p>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-cyber-rose/10 border border-cyber-rose/20 text-cyber-rose p-4 rounded-2xl text-sm mb-8 text-center font-bold"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-obsidian-400 uppercase tracking-widest ml-1">Full Designation</label>
                  <div className="relative group">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-obsidian-500 group-focus-within:text-primary-400 transition-colors" size={20} />
                    <input
                      type="text"
                      required
                      className="w-full bg-obsidian-900/50 border border-white/5 text-white pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all font-medium"
                      placeholder="Agent Name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-obsidian-400 uppercase tracking-widest ml-1">Universal Identifier</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-obsidian-500 group-focus-within:text-primary-400 transition-colors" size={20} />
                    <input
                      type="email"
                      required
                      className="w-full bg-obsidian-900/50 border border-white/5 text-white pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all font-medium"
                      placeholder="name@prime.ai"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-obsidian-400 uppercase tracking-widest ml-1">Secure Protocol</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-obsidian-500 group-focus-within:text-primary-400 transition-colors" size={20} />
                  <input
                    type="password"
                    required
                    className="w-full bg-obsidian-900/50 border border-white/5 text-white pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all font-medium"
                    placeholder="Encrypted Key"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold text-obsidian-400 uppercase tracking-widest ml-1">Rank & Authority</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({...formData, role: 'USER'})}
                    className={`py-4 px-6 rounded-2xl border transition-all flex flex-col items-center gap-2 group ${
                      formData.role === 'USER' 
                        ? 'bg-primary-600 border-primary-500 text-white shadow-lg shadow-primary-500/20' 
                        : 'bg-obsidian-900/50 border-white/5 text-obsidian-400 hover:border-white/10'
                    }`}
                  >
                    <Zap size={20} className={formData.role === 'USER' ? 'text-white' : 'text-obsidian-500'} />
                    <span className="text-sm font-bold">Standard Agent</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({...formData, role: 'ADMIN'})}
                    className={`py-4 px-6 rounded-2xl border transition-all flex flex-col items-center gap-2 group ${
                      formData.role === 'ADMIN' 
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                        : 'bg-obsidian-900/50 border-white/5 text-obsidian-400 hover:border-white/10'
                    }`}
                  >
                    <ShieldCheck size={20} className={formData.role === 'ADMIN' ? 'text-white' : 'text-obsidian-500'} />
                    <span className="text-sm font-bold">System Admin</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-3 mt-4"
              >
                {loading ? <Loader2 className="animate-spin" size={24} /> : <UserPlus size={24} />}
                Confirm Enlistment
              </button>
            </form>

            <p className="text-center mt-10 text-obsidian-400 font-medium">
              Already a member?{' '}
              <Link to="/login" className="text-primary-400 hover:text-primary-300 font-bold underline underline-offset-4 decoration-primary-500/30">
                Log into Station
              </Link>
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
