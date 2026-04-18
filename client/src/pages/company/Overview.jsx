import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import StatsCard from '../../components/StatsCard';
import {
  FileText,
  CalendarDays,
  Briefcase,
  Users,
  Megaphone,
  TrendingUp,
  ArrowUpRight,
  Clock,
} from 'lucide-react';

export default function Overview() {
  const { user } = useAuth();
  const [company, setCompany] = useState(null);
  const [recentEvents, setRecentEvents] = useState([]);
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [compRes, evtRes, jobRes] = await Promise.all([
        api.get('/companies/me'),
        api.get('/events'),
        api.get('/jobs'),
      ]);
      setCompany(compRes.data.company);
      setRecentEvents((evtRes.data.events || []).slice(0, 3));
      setRecentJobs((jobRes.data.jobs || []).slice(0, 3));
    } catch (err) {
      console.error('Dashboard load error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const stats = company?.stats || {};

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-bold text-white">
          Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user?.name} 👋
        </h1>
        <p className="text-dark-400 mt-1">Here's what's happening with your company today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={Megaphone} value={stats.totalPosts} label="Total Posts" color="primary" />
        <StatsCard icon={CalendarDays} value={stats.activeEvents} label="Active Events" color="cyan" />
        <StatsCard icon={Briefcase} value={stats.totalJobs} label="Job Listings" color="emerald" />
        <StatsCard icon={Users} value={stats.totalApplicants} label="Total Applicants" color="violet" />
      </div>

      {/* Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Events */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
              <CalendarDays size={20} className="text-accent-cyan" />
              Recent Events
            </h3>
            <a href="/dashboard/company/events" className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1">
              View All <ArrowUpRight size={12} />
            </a>
          </div>
          {recentEvents.length === 0 ? (
            <p className="text-dark-500 text-sm py-4 text-center">No events yet. Create your first event!</p>
          ) : (
            <div className="space-y-3">
              {recentEvents.map(event => (
                <div key={event._id} className="flex items-center justify-between p-3 rounded-xl bg-dark-800/30 border border-white/[0.04]">
                  <div>
                    <p className="text-sm font-medium text-white">{event.title}</p>
                    <p className="text-xs text-dark-400 flex items-center gap-1 mt-1">
                      <Clock size={12} />
                      {new Date(event.date).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`badge-${event.status}`}>{event.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Jobs */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
              <Briefcase size={20} className="text-accent-emerald" />
              Recent Job Posts
            </h3>
            <a href="/dashboard/company/jobs" className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1">
              View All <ArrowUpRight size={12} />
            </a>
          </div>
          {recentJobs.length === 0 ? (
            <p className="text-dark-500 text-sm py-4 text-center">No jobs posted yet. Start hiring!</p>
          ) : (
            <div className="space-y-3">
              {recentJobs.map(job => (
                <div key={job._id} className="flex items-center justify-between p-3 rounded-xl bg-dark-800/30 border border-white/[0.04]">
                  <div>
                    <p className="text-sm font-medium text-white">{job.title}</p>
                    <p className="text-xs text-dark-400 mt-1">{job.location || 'Remote'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-accent-emerald">{job.applicantCount || 0}</p>
                    <p className="text-[10px] text-dark-500">applicants</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* AI Tooltip Placeholder */}
      <div className="glass-card p-6 border-primary-500/10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary-500 to-accent-violet flex items-center justify-center">
            <TrendingUp size={16} className="text-white" />
          </div>
          <h3 className="text-sm font-display font-bold text-white">AI Profile Optimization</h3>
        </div>
        <p className="text-dark-400 text-sm">
          Complete your company profile to improve visibility. Companies with logos get <span className="text-primary-400 font-semibold">3x more engagement</span>.
        </p>
      </div>
    </div>
  );
}
