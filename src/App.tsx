/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Settings, 
  Brain, 
  Plus, 
  Trash2, 
  LogOut, 
  User, 
  ArrowRight,
  Archive,
  Cloud,
  Cpu
} from 'lucide-react';

// --- Types ---
interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

interface UserData {
  name: string;
  email: string;
}

type Screen = 'login' | 'signup' | 'dashboard';

// --- Components ---

const GlassPanel = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`glass rounded-3xl ${className}`}>
    {children}
  </div>
);

export default function App() {
  const [screen, setScreen] = useState<Screen>('login');
  const [activeTab, setActiveTab] = useState<'tasks' | 'settings'>('tasks');
  const [user, setUser] = useState<UserData | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskText, setNewTaskText] = useState("");
  
  // Persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('serene_user');
    const savedTasks = localStorage.getItem('serene_tasks');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setScreen('dashboard');
    }
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('serene_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // --- Handlers ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const email = (formData.get('email') as string) || "user@example.com";
    const name = email.split('@')[0];
    const mockUser = { name, email };
    setUser(mockUser);
    localStorage.setItem('serene_user', JSON.stringify(mockUser));
    setScreen('dashboard');
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const email = (formData.get('email') as string) || "user@example.com";
    const name = (formData.get('name') as string) || email.split('@')[0];
    const mockUser = { name, email };
    setUser(mockUser);
    localStorage.setItem('serene_user', JSON.stringify(mockUser));
    setScreen('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('serene_user');
    setScreen('login');
  };

  const addTask = () => {
    if (!newTaskText.trim()) return;
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      text: newTaskText,
      completed: false,
      createdAt: Date.now()
    };
    setTasks([newTask, ...tasks]);
    setNewTaskText("");
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const completionRate = tasks.length > 0 
    ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) 
    : 0;

  // --- Render Screens ---

  const renderLogin = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-md"
    >
      <GlassPanel className="p-10">
        <div className="mb-10 text-center">
          <div className="w-16 h-16 bg-gradient-to-tr from-blue-400 to-green-300 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/20">
            <Brain className="text-white w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Welcome Back</h2>
          <p className="text-muted">Log in to your focused workspace</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/30 uppercase tracking-widest px-1">Email Address</label>
            <input 
              name="email"
              type="email" 
              required
              className="w-full px-4 py-3 glass-input rounded-2xl text-white placeholder:text-white/20" 
              placeholder="name@company.com" 
            />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-xs font-bold text-white/30 uppercase tracking-widest">Password</label>
              <button type="button" className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors">Forgot?</button>
            </div>
            <input 
              type="password" 
              required
              className="w-full px-4 py-3 glass-input rounded-2xl text-white placeholder:text-white/20" 
              placeholder="••••••••" 
            />
          </div>
          
          <button 
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-900/40 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
          >
            Login
          </button>
        </form>
        
        <div className="mt-10 pt-8 border-t border-white/10 text-center">
          <p className="text-muted">
            Don't have an account yet? 
            <button 
              onClick={() => setScreen('signup')}
              className="font-bold text-blue-400 hover:text-blue-300 transition-colors ml-1"
            >
              Sign Up
            </button>
          </p>
        </div>
      </GlassPanel>
    </motion.div>
  );

  const renderSignup = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-md"
    >
      <GlassPanel className="p-10">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Create Account</h2>
          <p className="text-muted">Join the calm productivity revolution</p>
        </div>
        
        <form onSubmit={handleSignup} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/30 uppercase tracking-widest px-1">Full Name</label>
            <input 
              name="name"
              type="text" 
              required
              className="w-full px-4 py-3 glass-input rounded-2xl text-white placeholder:text-white/20" 
              placeholder="John Doe" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/30 uppercase tracking-widest px-1">Email Address</label>
            <input 
              name="email"
              type="email" 
              required
              className="w-full px-4 py-3 glass-input rounded-2xl text-white placeholder:text-white/20" 
              placeholder="john@example.com" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/30 uppercase tracking-widest px-1">Password</label>
            <input 
              type="password" 
              required
              className="w-full px-4 py-3 glass-input rounded-2xl text-white placeholder:text-white/20" 
              placeholder="••••••••" 
            />
          </div>
          
          <button 
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-900/40 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
          >
            Create Account
          </button>
        </form>
        
        <div className="mt-10 pt-8 border-t border-white/10 text-center">
          <p className="text-muted">
            Already have an account? 
            <button 
              onClick={() => setScreen('login')}
              className="font-bold text-blue-400 hover:text-blue-300 transition-colors ml-1"
            >
              Log In
            </button>
          </p>
        </div>
      </GlassPanel>
    </motion.div>
  );

  const renderDashboard = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-2xl px-4"
    >
      <header className="flex justify-between items-center mb-8 glass px-8 py-5 rounded-3xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-400 to-green-300" />
          <h1 className="text-xl font-bold tracking-tight text-white">Serene</h1>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {activeTab === 'tasks' ? (
          <motion.section 
            key="tasks"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid gap-6"
          >
            {/* User Stats Card */}
            <GlassPanel className="p-6 flex flex-col sm:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-400 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                {user?.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="text-center sm:text-left flex-grow">
                <h2 className="text-2xl font-bold text-white tracking-tight">{user?.name}</h2>
                <p className="text-muted text-sm italic">{user?.email}</p>
              </div>
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Plan</span>
                <span className="text-sm font-bold text-white/40">Pro Member</span>
              </div>
            </GlassPanel>

            {/* Progress Card */}
            <GlassPanel className="p-8">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h3 className="text-xs font-bold text-white/30 uppercase tracking-widest mb-1">Daily Progress</h3>
                  <p className="text-dim text-sm italic">You're doing great!</p>
                </div>
                <span className="text-2xl font-mono font-bold text-white">{completionRate}%</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${completionRate}%` }}
                  className="bg-gradient-to-r from-blue-400 to-green-400 h-full rounded-full" 
                />
              </div>
            </GlassPanel>

            {/* Task Input */}
            <div className="relative">
              <input 
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTask()}
                className="w-full glass rounded-3xl py-5 pl-7 pr-16 focus:outline-none focus:ring-1 focus:ring-white/20 border-none text-lg text-white placeholder:text-white/20"
                placeholder="Add a new task..."
              />
              <button 
                onClick={addTask}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white/10 text-white rounded-2xl hover:bg-white/20 active:scale-95 transition-all"
              >
                <Plus size={24} />
              </button>
            </div>

            {/* Tasks List */}
            <div className="space-y-4 pb-20">
              <AnimatePresence mode="popLayout">
                {tasks.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20 glass rounded-3xl border border-dashed border-white/10"
                  >
                    <div className="text-white/20 flex flex-col items-center gap-3">
                      <Archive size={48} />
                      <p className="font-medium">No active tasks. Start fresh.</p>
                    </div>
                  </motion.div>
                ) : (
                  tasks.map((task) => (
                    <motion.div
                      key={task.id}
                      layout
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`glass rounded-2xl p-5 flex items-center gap-4 group transition-all ${task.completed ? 'opacity-40' : ''}`}
                    >
                      <button 
                        onClick={() => toggleTask(task.id)}
                        className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${
                          task.completed 
                            ? 'bg-green-500/50 border-green-500/30' 
                            : 'border-white/20 bg-white/5 hover:border-white/40'
                        }`}
                      >
                        {task.completed && <CheckCircle2 size={14} className="text-white" />}
                      </button>
                      <span className={`flex-grow text-lg font-light transition-all ${task.completed ? 'line-through text-white/50' : 'text-white'}`}>
                        {task.text}
                      </span>
                      <button 
                        onClick={() => deleteTask(task.id)}
                        className="p-2 text-white/10 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={18} />
                      </button>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </motion.section>
        ) : (
          <motion.section 
            key="settings"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid gap-6"
          >
            <GlassPanel className="p-10 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-400 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-lg mx-auto mb-6">
                {user?.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">{user?.name}</h2>
              <p className="text-muted mb-10 italic">{user?.email}</p>

              <div className="space-y-4">
                <button 
                  onClick={() => alert("Sync functionality coming soon!")}
                  className="w-full py-4 glass rounded-2xl text-white font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-3"
                >
                  <Cloud size={20} className="text-blue-400" />
                  Cloud Synchronization
                </button>
                
                <button 
                  onClick={handleLogout}
                  className="w-full py-4 glass !bg-rose-500/10 border-rose-500/20 text-rose-400 font-bold rounded-2xl hover:bg-rose-500/20 transition-all flex items-center justify-center gap-3 mt-8"
                >
                  <LogOut size={20} />
                  Sign Out
                </button>
              </div>
              
              <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] mt-12 italic">
                Serene Task Manager • v2.4.0
              </p>
            </GlassPanel>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Footer Nav Simulation */}
      <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 pb-4">
        <GlassPanel className="p-4 flex justify-center gap-16 items-center !rounded-[2.5rem] shadow-2xl">
          <button 
            onClick={() => setActiveTab('tasks')}
            className={`flex flex-col items-center p-2 transition-all ${activeTab === 'tasks' ? 'text-white' : 'text-white/30 hover:text-white/50'}`}
          >
            <CheckCircle2 size={24} />
            <span className="text-[10px] uppercase tracking-widest mt-1">Tasks</span>
            {activeTab === 'tasks' && <motion.div layoutId="tab" className="w-1 h-1 bg-white rounded-full mt-1" />}
          </button>
          
          <button 
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center p-2 transition-all ${activeTab === 'settings' ? 'text-white' : 'text-white/30 hover:text-white/50'}`}
          >
            <Settings size={24} />
            <span className="text-[10px] uppercase tracking-widest mt-1">Settings</span>
            {activeTab === 'settings' && <motion.div layoutId="tab" className="w-1 h-1 bg-white rounded-full mt-1" />}
          </button>
        </GlassPanel>
      </footer>
    </motion.div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center py-10 px-4 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {screen === 'login' && renderLogin()}
        {screen === 'signup' && renderSignup()}
        {screen === 'dashboard' && renderDashboard()}
      </AnimatePresence>

      {/* Background Blobs for depth */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px] opacity-20" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-green-400 rounded-full blur-[120px] opacity-20" />
        <div className="absolute top-[40%] right-[30%] w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-10" />
      </div>
    </div>
  );
}
