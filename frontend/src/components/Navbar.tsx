import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, User as UserIcon, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="glass px-6 py-3 rounded-2xl flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-cyber-cyan rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform">
              <Shield className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-white to-obsidian-400 bg-clip-text text-transparent font-outfit tracking-tight">
              PrimeTradeAI
            </span>
          </Link>

          <div className="hidden md:flex gap-8 items-center">
            {user ? (
              <>
                <Link to="/dashboard" className="flex items-center gap-2 text-obsidian-300 hover:text-white transition-colors font-medium">
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
                {user.role === 'ADMIN' && (
                  <Link to="/admin" className="flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    <UserIcon size={18} /> Admin
                  </Link>
                )}
                <div className="h-6 w-px bg-white/10 mx-2"></div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-bold text-white leading-none">{user.name}</p>
                    <p className="text-[10px] text-obsidian-400 uppercase tracking-widest mt-1">{user.role}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2.5 rounded-xl bg-cyber-rose/10 text-cyber-rose hover:bg-cyber-rose/20 transition-all active:scale-95"
                    title="Logout"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-obsidian-300 hover:text-white transition-colors font-semibold">
                  Log in
                </Link>
                <Link to="/register" className="btn-primary">
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};
