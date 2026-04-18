import { useAuth } from '../context/AuthContext';
import { Zap, ExternalLink, Compass } from 'lucide-react';

export default function UserDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen relative">
      <div className="bg-mesh" />
      
      <div className="max-w-4xl mx-auto p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan to-blue-500 flex items-center justify-center">
              <Zap size={20} className="text-white" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg text-white">DevKraft</h1>
              <p className="text-[11px] text-dark-400 tracking-wider uppercase">User Dashboard</p>
            </div>
          </div>
          <button onClick={logout} className="btn-secondary text-sm">Logout</button>
        </div>

        {/* Welcome */}
        <div className="glass-card p-12 text-center animate-slide-up">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent-cyan to-primary-500 flex items-center justify-center mx-auto mb-6">
            <Compass size={36} className="text-white" />
          </div>
          <h2 className="text-3xl font-display font-bold text-white mb-3">
            Welcome, {user?.name}! 👋
          </h2>
          <p className="text-dark-400 max-w-md mx-auto mb-8">
            Your personal dashboard is being built by the team. 
            In the meantime, explore the DevKraft ecosystem.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-lg mx-auto">
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold text-accent-cyan">0</p>
              <p className="text-xs text-dark-400 mt-1">Applications</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold text-accent-emerald">0</p>
              <p className="text-xs text-dark-400 mt-1">Events Joined</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold text-accent-violet">0</p>
              <p className="text-xs text-dark-400 mt-1">Connections</p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-dark-500 text-sm">
            <ExternalLink size={14} />
            <span>Full user experience coming soon</span>
          </div>
        </div>
      </div>
    </div>
  );
}
