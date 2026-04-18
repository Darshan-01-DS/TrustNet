import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import FaceAuth from '../components/FaceAuth';
import { Mail, Lock, User, Building2, Zap, ArrowRight, Eye, EyeOff, Gift } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Signup() {
  const [form, setForm] = useState({
    email: '',
    name: '',
    password: '',
    role: 'company',
    referredBy: '',
  });
  const [faceHash, setFaceHash] = useState(null);
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.name || !form.password) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (!faceHash) {
      toast.error('Please complete face verification');
      return;
    }

    setSubmitting(true);
    try {
      const user = await signup(form.email, form.name, form.password, form.role, faceHash, form.referredBy);
      toast.success(`Welcome to DevKraft, ${user.name}!`);
      navigate(user.role === 'company' ? '/dashboard/company' : '/dashboard/user');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Signup failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <div className="bg-mesh" />

      <div className="absolute top-20 right-20 w-72 h-72 bg-accent-violet/15 rounded-full blur-[128px] animate-float" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-primary-600/15 rounded-full blur-[128px] animate-float" style={{ animationDelay: '2s' }} />

      <div className="w-full max-w-md animate-slide-up">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-violet flex items-center justify-center mx-auto mb-4 shadow-glow">
            <Zap size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white">Join DevKraft</h1>
          <p className="text-dark-400 mt-2">Create your professional ecosystem account</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
          {/* Role Selector */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">I am a</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => update('role', 'company')}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border transition-all duration-200 ${
                  form.role === 'company'
                    ? 'border-primary-500/40 bg-primary-500/10 text-primary-400'
                    : 'border-white/[0.08] bg-dark-800/30 text-dark-400 hover:border-white/[0.15]'
                }`}
              >
                <Building2 size={18} />
                <span className="font-medium">Company</span>
              </button>
              <button
                type="button"
                onClick={() => update('role', 'user')}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border transition-all duration-200 ${
                  form.role === 'user'
                    ? 'border-accent-cyan/40 bg-accent-cyan/10 text-accent-cyan'
                    : 'border-white/[0.08] bg-dark-800/30 text-dark-400 hover:border-white/[0.15]'
                }`}
              >
                <User size={18} />
                <span className="font-medium">User</span>
              </button>
            </div>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">
              {form.role === 'company' ? 'Company Name' : 'Full Name'}
            </label>
            <div className="relative">
              <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
              <input
                type="text"
                value={form.name}
                onChange={e => update('name', e.target.value)}
                placeholder={form.role === 'company' ? 'Acme Corp' : 'John Doe'}
                className="glass-input pl-12"
                id="signup-name"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
              <input
                type="email"
                value={form.email}
                onChange={e => update('email', e.target.value)}
                placeholder="you@company.com"
                className="glass-input pl-12"
                id="signup-email"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
              <input
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={e => update('password', e.target.value)}
                placeholder="Min 6 characters"
                className="glass-input pl-12 pr-12"
                id="signup-password"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-200"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Referral Code */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Referral Code (Optional)</label>
            <div className="relative">
              <Gift size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
              <input
                type="text"
                value={form.referredBy}
                onChange={e => update('referredBy', e.target.value)}
                placeholder="DK-XXXXXXXX"
                className="glass-input pl-12"
                id="signup-referral"
              />
            </div>
          </div>

          {/* Face Verification */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Identity Verification</label>
            <FaceAuth
              mode="enroll"
              onSuccess={(hash) => {
                setFaceHash(hash);
                toast.success('Identity verified!');
              }}
              onError={(msg) => toast.error(msg)}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full"
            id="signup-submit"
          >
            {submitting ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Create Account
                <ArrowRight size={18} />
              </>
            )}
          </button>

          <p className="text-center text-dark-400 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
