import { useEffect, useState } from 'react';
import api from '../../utils/api';
import StatsCard from '../../components/StatsCard';
import { INDUSTRIES } from '../../utils/constants';
import toast from 'react-hot-toast';
import {
  Building2,
  Globe,
  User,
  Factory,
  FileText,
  CalendarDays,
  Briefcase,
  Users,
  Upload,
  Trash2,
  Save,
  Camera,
  FileUp,
} from 'lucide-react';

export default function Profile() {
  const [company, setCompany] = useState(null);
  const [form, setForm] = useState({ name: '', website: '', industry: '', ownerName: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [docName, setDocName] = useState('');
  const [docUrl, setDocUrl] = useState('');

  useEffect(() => { loadCompany(); }, []);

  const loadCompany = async () => {
    try {
      const { data } = await api.get('/companies/me');
      setCompany(data.company);
      setForm({
        name: data.company.name || '',
        website: data.company.website || '',
        industry: data.company.industry || '',
        ownerName: data.company.ownerName || '',
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const saveProfile = async () => {
    setSaving(true);
    try {
      const { data } = await api.put('/companies/me', form);
      setCompany(prev => ({ ...prev, ...data.company }));
      toast.success('Profile updated!');
    } catch (err) {
      toast.error('Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const { data } = await api.post('/companies/me/logo', { logo: reader.result });
        setCompany(prev => ({ ...prev, logo: reader.result }));
        toast.success('Logo updated!');
      } catch (err) {
        toast.error('Failed to upload logo');
      }
    };
    reader.readAsDataURL(file);
  };

  const addDocument = async () => {
    if (!docName || !docUrl) {
      toast.error('Document name and URL required');
      return;
    }
    try {
      const { data } = await api.post('/companies/me/documents', { name: docName, url: docUrl });
      setCompany(prev => ({ ...prev, documents: data.company.documents }));
      setDocName('');
      setDocUrl('');
      toast.success('Document added!');
    } catch (err) {
      toast.error('Failed to add document');
    }
  };

  const deleteDocument = async (docId) => {
    try {
      const { data } = await api.delete(`/companies/me/documents/${docId}`);
      setCompany(prev => ({ ...prev, documents: data.company.documents }));
      toast.success('Document removed');
    } catch (err) {
      toast.error('Failed to remove document');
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
      <div className="page-header">
        <div>
          <h1 className="section-title mb-0">Company Profile</h1>
          <p className="text-dark-400 text-sm">Manage your company's presence on DevKraft</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={FileText} value={stats.totalPosts} label="Total Posts" color="primary" />
        <StatsCard icon={CalendarDays} value={stats.activeEvents} label="Active Events" color="cyan" />
        <StatsCard icon={FileUp} value={stats.totalDocuments} label="Documents" color="amber" />
        <StatsCard icon={Users} value={stats.totalApplicants} label="Applicants" color="violet" />
      </div>

      {/* Profile Form + Logo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Logo */}
        <div className="glass-card p-6 flex flex-col items-center justify-center">
          <div className="relative group">
            {company?.logo ? (
              <img src={company.logo} alt="Logo" className="w-32 h-32 rounded-2xl object-cover border-2 border-white/[0.06]" />
            ) : (
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary-600/20 to-accent-violet/20 border-2 border-dashed border-white/[0.08] flex items-center justify-center">
                <Building2 size={40} className="text-dark-500" />
              </div>
            )}
            <label className="absolute inset-0 flex items-center justify-center bg-dark-900/60 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <Camera size={24} className="text-white" />
              <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
            </label>
          </div>
          <p className="text-xs text-dark-400 mt-3">Click to upload logo</p>
          {company?.verified && (
            <span className="badge bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/20 mt-3">
              ✓ Verified Company
            </span>
          )}
        </div>

        {/* Edit Form */}
        <div className="glass-card p-6 lg:col-span-2 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-300 flex items-center gap-2">
                <Building2 size={14} /> Company Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className="glass-input"
                id="profile-name"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-300 flex items-center gap-2">
                <User size={14} /> Owner Name
              </label>
              <input
                type="text"
                value={form.ownerName}
                onChange={e => setForm(f => ({ ...f, ownerName: e.target.value }))}
                className="glass-input"
                id="profile-owner"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-300 flex items-center gap-2">
                <Globe size={14} /> Website
              </label>
              <input
                type="url"
                value={form.website}
                onChange={e => setForm(f => ({ ...f, website: e.target.value }))}
                placeholder="https://"
                className="glass-input"
                id="profile-website"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-300 flex items-center gap-2">
                <Factory size={14} /> Industry
              </label>
              <select
                value={form.industry}
                onChange={e => setForm(f => ({ ...f, industry: e.target.value }))}
                className="glass-input"
                id="profile-industry"
              >
                <option value="">Select Industry</option>
                {INDUSTRIES.map(i => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </div>
          </div>

          <button onClick={saveProfile} disabled={saving} className="btn-primary" id="profile-save">
            {saving ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Save size={16} />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>

      {/* Documents */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">
          <FileText size={20} className="text-accent-amber" />
          Documents
        </h3>

        {/* Add Document */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="text"
            value={docName}
            onChange={e => setDocName(e.target.value)}
            placeholder="Document name"
            className="glass-input flex-1"
            id="doc-name"
          />
          <input
            type="url"
            value={docUrl}
            onChange={e => setDocUrl(e.target.value)}
            placeholder="URL or link"
            className="glass-input flex-1"
            id="doc-url"
          />
          <button onClick={addDocument} className="btn-primary whitespace-nowrap" id="doc-add">
            <Upload size={16} />
            Add
          </button>
        </div>

        {/* Document List */}
        {company?.documents?.length > 0 ? (
          <div className="space-y-2">
            {company.documents.map((doc) => (
              <div key={doc._id} className="flex items-center justify-between p-3 rounded-xl bg-dark-800/30 border border-white/[0.04]">
                <div className="flex items-center gap-3">
                  <FileText size={16} className="text-accent-amber" />
                  <div>
                    <p className="text-sm font-medium text-white">{doc.name}</p>
                    <a href={doc.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary-400 hover:underline">
                      {doc.url}
                    </a>
                  </div>
                </div>
                <button onClick={() => deleteDocument(doc._id)} className="p-2 text-dark-500 hover:text-red-400 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-dark-500 text-sm text-center py-4">No documents uploaded yet</p>
        )}
      </div>
    </div>
  );
}
