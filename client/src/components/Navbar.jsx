import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  User,
  CalendarDays,
  Briefcase,
  Megaphone,
  LogOut,
  Zap,
} from 'lucide-react';

const navItems = [
  { to: '/dashboard/company', icon: LayoutDashboard, label: 'Overview', end: true },
  { to: '/dashboard/company/profile', icon: User, label: 'Profile' },
  { to: '/dashboard/company/events', icon: CalendarDays, label: 'Events' },
  { to: '/dashboard/company/jobs', icon: Briefcase, label: 'Job Posts' },
  { to: '/dashboard/company/posts', icon: Megaphone, label: 'Post & Promotion' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-72 bg-dark-900/40 backdrop-blur-2xl border-r border-white/[0.04] flex flex-col z-40">
      {/* Brand */}
      <div className="p-6 border-b border-white/[0.04]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-cyan flex items-center justify-center">
            <Zap size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg text-white tracking-tight">DevKraft</h1>
            <p className="text-[11px] text-dark-400 font-medium tracking-wider uppercase">Ecosystem</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User Info + Logout */}
      <div className="p-4 border-t border-white/[0.04]">
        <div className="glass-card p-4 mb-3">
          <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
          <p className="text-xs text-dark-400 truncate">{user?.email}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="badge bg-primary-500/10 text-primary-400 border border-primary-500/20">
              Company
            </span>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="nav-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
