import { useEffect, useState } from 'react';
import api from '../../utils/api';
import Modal from '../../components/Modal';
import toast from 'react-hot-toast';
import {
  Megaphone,
  Plus,
  Eye,
  Heart,
  Sparkles,
  DollarSign,
  Trash2,
  Image,
  TrendingUp,
} from 'lucide-react';

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    content: '', image: '', sponsored: false, budget: 0,
  });
  const [creating, setCreating] = useState(false);

  useEffect(() => { loadPosts(); }, []);

  const loadPosts = async () => {
    try {
      const { data } = await api.get('/posts');
      setPosts(data.posts || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createPost = async (e) => {
    e.preventDefault();
    if (!form.content) {
      toast.error('Post content is required');
      return;
    }
    setCreating(true);
    try {
      const { data } = await api.post('/posts', form);
      setPosts(prev => [data.post, ...prev]);
      setShowModal(false);
      setForm({ content: '', image: '', sponsored: false, budget: 0 });
      toast.success(form.sponsored ? 'Sponsored post created! 🚀' : 'Post published!');
    } catch (err) {
      toast.error('Failed to create post');
    } finally {
      setCreating(false);
    }
  };

  const deletePost = async (id) => {
    if (!confirm('Delete this post?')) return;
    try {
      await api.delete(`/posts/${id}`);
      setPosts(prev => prev.filter(p => p._id !== id));
      toast.success('Post deleted');
    } catch (err) {
      toast.error('Failed to delete post');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const totalViews = posts.reduce((sum, p) => sum + (p.views || 0), 0);
  const totalLikes = posts.reduce((sum, p) => sum + (p.likes || 0), 0);
  const sponsoredCount = posts.filter(p => p.sponsored).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="section-title mb-0">Post & Promotion</h1>
          <p className="text-dark-400 text-sm">{posts.length} posts published</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary" id="create-post-btn">
          <Plus size={18} />
          Create Post
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <Eye size={18} className="text-blue-400" />
          </div>
          <div>
            <p className="text-xl font-bold text-white">{totalViews}</p>
            <p className="text-xs text-dark-400">Total Views</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
            <Heart size={18} className="text-red-400" />
          </div>
          <div>
            <p className="text-xl font-bold text-white">{totalLikes}</p>
            <p className="text-xs text-dark-400">Total Likes</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center">
            <TrendingUp size={18} className="text-violet-400" />
          </div>
          <div>
            <p className="text-xl font-bold text-white">{sponsoredCount}</p>
            <p className="text-xs text-dark-400">Sponsored</p>
          </div>
        </div>
      </div>

      {/* Posts Feed */}
      {posts.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <Megaphone size={48} className="text-dark-600 mx-auto mb-4" />
          <p className="text-dark-400">No posts yet. Share something with your network!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post, i) => (
            <div
              key={post._id}
              className={`glass-card-hover p-6 ${post.sponsored ? 'border-accent-violet/20' : ''}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {/* Sponsored Badge */}
              {post.sponsored && (
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge-sponsored">
                    <Sparkles size={12} className="mr-1" />
                    Sponsored
                  </span>
                  {post.budget > 0 && (
                    <span className="text-xs text-dark-500">
                      Budget: ₹{post.budget.toLocaleString()}
                    </span>
                  )}
                </div>
              )}

              {/* Content */}
              <p className="text-dark-200 leading-relaxed whitespace-pre-wrap">{post.content}</p>

              {/* Image */}
              {post.image && (
                <img
                  src={post.image}
                  alt="Post"
                  className="w-full h-64 rounded-xl object-cover mt-4 border border-white/[0.04]"
                />
              )}

              {/* Metrics & Actions */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/[0.04]">
                <div className="flex items-center gap-6">
                  <span className="flex items-center gap-1.5 text-sm text-dark-400">
                    <Eye size={16} />
                    {post.views || 0} views
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-dark-400">
                    <Heart size={16} />
                    {post.likes || 0} likes
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-dark-500">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                  <button onClick={() => deletePost(post._id)} className="btn-danger text-xs py-1.5 px-3">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Post Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Post">
        <form onSubmit={createPost} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Content *</label>
            <textarea
              value={form.content}
              onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
              placeholder="Share an update, announcement, or insight with your network..."
              rows={5}
              className="glass-input resize-none"
              id="post-content"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300 flex items-center gap-2">
              <Image size={14} /> Image URL (Optional)
            </label>
            <input
              type="url"
              value={form.image}
              onChange={e => setForm(f => ({ ...f, image: e.target.value }))}
              placeholder="https://example.com/image.jpg"
              className="glass-input"
              id="post-image"
            />
          </div>

          {/* Promotion Toggle */}
          <div className="glass-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-violet/10 flex items-center justify-center">
                  <Sparkles size={16} className="text-accent-violet" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Promote Post</p>
                  <p className="text-xs text-dark-400">Boost visibility with sponsored placement</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setForm(f => ({ ...f, sponsored: !f.sponsored }))}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  form.sponsored ? 'bg-accent-violet' : 'bg-dark-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    form.sponsored ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {form.sponsored && (
              <div className="mt-4 pt-4 border-t border-white/[0.04] space-y-2 animate-slide-up">
                <label className="text-sm font-medium text-dark-300 flex items-center gap-2">
                  <DollarSign size={14} /> Promotion Budget (₹)
                </label>
                <input
                  type="number"
                  value={form.budget}
                  onChange={e => setForm(f => ({ ...f, budget: parseInt(e.target.value) || 0 }))}
                  placeholder="5000"
                  min="0"
                  className="glass-input"
                  id="post-budget"
                />
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={creating} className="btn-primary flex-1" id="post-submit">
              {creating ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Plus size={16} />
                  {form.sponsored ? 'Publish & Promote' : 'Publish Post'}
                </>
              )}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
