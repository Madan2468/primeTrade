import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { LogIn, Mail, Lock, Loader2, ShieldCheck } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { motion } from 'framer-motion';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await api.post('/auth/login', { email, password });
      login(data.data.accessToken, data.data.refreshToken, data.data.user);
      const from = (location.state as any)?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Identity verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center p-6 pt-24">
        <div className="w-full max-w-md relative">
          {/* Decorative Elements */}
          <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-cyber-cyan/10 rounded-full blur-3xl animate-pulse delay-700" />

          <div className="glass p-10 rounded-[2rem] relative z-10">
            <div className="text-center mb-10">
              <motion.div 
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="w-16 h-16 bg-gradient-to-br from-primary-500 to-cyber-cyan rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20 mx-auto mb-6"
              >
                <ShieldCheck className="text-white" size={32} />
              </motion.div>
              <h1 className="text-4xl font-black mb-2 font-outfit">Identity Verification</h1>
              <p className="text-obsidian-400 font-medium tracking-tight">Access the command center to manage your assets.</p>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-cyber-rose/10 border border-cyber-rose/20 text-cyber-rose p-4 rounded-2xl text-sm mb-8 text-center font-bold"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-obsidian-400 uppercase tracking-widest ml-1">Universal Identifier</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-obsidian-500 group-focus-within:text-primary-400 transition-colors" size={20} />
                  <input
                    type="email"
                    required
                    className="w-full bg-obsidian-900/50 border border-white/5 text-white pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all font-medium"
                    placeholder="name@prime.ai"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-obsidian-400 uppercase tracking-widest ml-1">Access Protocol</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-obsidian-500 group-focus-within:text-primary-400 transition-colors" size={20} />
                  <input
                    type="password"
                    required
                    className="w-full bg-obsidian-900/50 border border-white/5 text-white pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all font-medium"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-3 mt-4"
              >
                {loading ? <Loader2 className="animate-spin" size={24} /> : <LogIn size={24} />}
                Authenticate
              </button>
            </form>

            <p className="text-center mt-10 text-obsidian-400 font-medium">
              New to PrimeTradeAI?{' '}
              <Link to="/register" className="text-primary-400 hover:text-primary-300 font-bold underline underline-offset-4 decoration-primary-500/30">
                Grant Access
              </Link>
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
