import { useEffect, useState } from 'react';
import api from '../../utils/api';
import Modal from '../../components/Modal';
import toast from 'react-hot-toast';
import {
  Briefcase,
  Plus,
  Users,
  MapPin,
  DollarSign,
  Clock,
  Award,
  Trash2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export default function JobPosts() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [expandedJob, setExpandedJob] = useState(null);
  const [applicants, setApplicants] = useState({});
  const [form, setForm] = useState({
    title: '', description: '', requirements: '', salary: '', location: '', minExperience: 0,
  });
  const [creating, setCreating] = useState(false);

  useEffect(() => { loadJobs(); }, []);

  const loadJobs = async () => {
    try {
      const { data } = await api.get('/jobs');
      setJobs(data.jobs || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createJob = async (e) => {
    e.preventDefault();
    if (!form.title) {
      toast.error('Job title is required');
      return;
    }
    setCreating(true);
    try {
      const { data } = await api.post('/jobs', form);
      setJobs(prev => [{ ...data.job, applicantCount: 0 }, ...prev]);
      setShowModal(false);
      setForm({ title: '', description: '', requirements: '', salary: '', location: '', minExperience: 0 });
      toast.success('Job posted!');
    } catch (err) {
      toast.error('Failed to create job');
    } finally {
      setCreating(false);
    }
  };

  const deleteJob = async (id) => {
    if (!confirm('Delete this job post?')) return;
    try {
      await api.delete(`/jobs/${id}`);
      setJobs(prev => prev.filter(j => j._id !== id));
      toast.success('Job deleted');
    } catch (err) {
      toast.error('Failed to delete job');
    }
  };

  const toggleApplicants = async (jobId) => {
    if (expandedJob === jobId) {
      setExpandedJob(null);
      return;
    }
    setExpandedJob(jobId);
    if (!applicants[jobId]) {
      try {
        const { data } = await api.get(`/jobs/${jobId}/applicants`);
        setApplicants(prev => ({ ...prev, [jobId]: data.applicants || [] }));
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="section-title mb-0">Job Posts</h1>
          <p className="text-dark-400 text-sm">{jobs.length} active listings</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary" id="create-job-btn">
          <Plus size={18} />
          Create Job
        </button>
      </div>

      {/* Job Cards */}
      {jobs.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <Briefcase size={48} className="text-dark-600 mx-auto mb-4" />
          <p className="text-dark-400">No job listings yet. Post your first job!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job, i) => (
            <div
              key={job._id}
              className="glass-card-hover overflow-hidden"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-display font-bold text-white">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 mt-2">
                      {job.location && (
                        <span className="text-sm text-dark-300 flex items-center gap-1">
                          <MapPin size={14} className="text-dark-500" />
                          {job.location}
                        </span>
                      )}
                      {job.salary && (
                        <span className="text-sm text-dark-300 flex items-center gap-1">
                          <DollarSign size={14} className="text-dark-500" />
                          {job.salary}
                        </span>
                      )}
                      {job.minExperience > 0 && (
                        <span className="text-sm text-dark-300 flex items-center gap-1">
                          <Award size={14} className="text-dark-500" />
                          {job.minExperience}+ years
                        </span>
                      )}
                      <span className="text-sm text-dark-300 flex items-center gap-1">
                        <Clock size={14} className="text-dark-500" />
                        {new Date(job.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-center px-4 py-2 rounded-xl bg-accent-emerald/10 border border-accent-emerald/20">
                      <p className="text-lg font-bold text-accent-emerald">{job.applicantCount || 0}</p>
                      <p className="text-[10px] text-accent-emerald/60">applicants</p>
                    </div>
                  </div>
                </div>

                {job.description && (
                  <p className="text-sm text-dark-400 mt-3 line-clamp-2">{job.description}</p>
                )}

                {job.requirements && (
                  <p className="text-sm text-dark-500 mt-2 line-clamp-2">
                    <span className="font-medium text-dark-300">Requirements:</span> {job.requirements}
                  </p>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/[0.04]">
                  <button
                    onClick={() => toggleApplicants(job._id)}
                    className="btn-secondary text-xs py-1.5 px-3"
                  >
                    <Users size={14} />
                    {expandedJob === job._id ? 'Hide' : 'View'} Applicants
                    {expandedJob === job._id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                  <button onClick={() => deleteJob(job._id)} className="btn-danger text-xs py-1.5 px-3">
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>

              {/* Applicants Expandable */}
              {expandedJob === job._id && (
                <div className="px-6 pb-6 animate-slide-up">
                  <div className="bg-dark-800/40 rounded-xl p-4">
                    {!applicants[job._id] ? (
                      <div className="flex justify-center py-4">
                        <div className="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
                      </div>
                    ) : applicants[job._id].length === 0 ? (
                      <p className="text-dark-500 text-sm text-center py-2">No applicants yet</p>
                    ) : (
                      <div className="space-y-2">
                        {applicants[job._id].map(app => (
                          <div key={app._id} className="flex items-center justify-between p-3 rounded-lg bg-dark-900/40 border border-white/[0.04]">
                            <div>
                              <p className="text-sm font-medium text-white">{app.userId?.name || 'Unknown'}</p>
                              <p className="text-xs text-dark-400">{app.userId?.email}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`badge ${
                                app.status === 'shortlisted' ? 'bg-accent-emerald/10 text-accent-emerald border-accent-emerald/20' :
                                app.status === 'rejected' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                'bg-accent-amber/10 text-accent-amber border-accent-amber/20'
                              }`}>
                                {app.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Create Job Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Job Post">
        <form onSubmit={createJob} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Job Title *</label>
            <input
              type="text"
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              placeholder="Senior Full-Stack Developer"
              className="glass-input"
              id="job-title"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="Describe the role..."
              rows={3}
              className="glass-input resize-none"
              id="job-description"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Requirements</label>
            <textarea
              value={form.requirements}
              onChange={e => setForm(f => ({ ...f, requirements: e.target.value }))}
              placeholder="Required skills and qualifications..."
              rows={2}
              className="glass-input resize-none"
              id="job-requirements"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-300">Salary Range</label>
              <input
                type="text"
                value={form.salary}
                onChange={e => setForm(f => ({ ...f, salary: e.target.value }))}
                placeholder="₹8L - ₹15L"
                className="glass-input"
                id="job-salary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-300">Location</label>
              <input
                type="text"
                value={form.location}
                onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                placeholder="Bangalore / Remote"
                className="glass-input"
                id="job-location"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Min. Experience (years)</label>
            <input
              type="number"
              value={form.minExperience}
              onChange={e => setForm(f => ({ ...f, minExperience: parseInt(e.target.value) || 0 }))}
              min="0"
              className="glass-input"
              id="job-experience"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={creating} className="btn-primary flex-1" id="job-submit">
              {creating ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Plus size={16} />
                  Post Job
                </>
              )}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
