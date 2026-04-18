import { useEffect, useState } from 'react';
import api from '../../utils/api';
import Modal from '../../components/Modal';
import toast from 'react-hot-toast';
import {
  CalendarDays,
  Plus,
  Users,
  Clock,
  MapPin,
  Shield,
  Trash2,
  Filter,
} from 'lucide-react';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');
  const [form, setForm] = useState({
    title: '', description: '', date: '', maxAttendees: 100, constraints: '', status: 'upcoming', image: '',
  });
  const [creating, setCreating] = useState(false);

  useEffect(() => { loadEvents(); }, []);

  const loadEvents = async () => {
    try {
      const { data } = await api.get('/events');
      setEvents(data.events || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createEvent = async (e) => {
    e.preventDefault();
    if (!form.title || !form.date) {
      toast.error('Title and date are required');
      return;
    }
    setCreating(true);
    try {
      const { data } = await api.post('/events', form);
      setEvents(prev => [data.event, ...prev]);
      setShowModal(false);
      setForm({ title: '', description: '', date: '', maxAttendees: 100, constraints: '', status: 'upcoming', image: '' });
      toast.success('Event created!');
    } catch (err) {
      toast.error('Failed to create event');
    } finally {
      setCreating(false);
    }
  };

  const deleteEvent = async (id) => {
    if (!confirm('Delete this event?')) return;
    try {
      await api.delete(`/events/${id}`);
      setEvents(prev => prev.filter(e => e._id !== id));
      toast.success('Event deleted');
    } catch (err) {
      toast.error('Failed to delete event');
    }
  };

  const filtered = filter === 'all' ? events : events.filter(e => e.status === filter);

  const statusColors = {
    upcoming: 'badge-upcoming',
    live: 'badge-live',
    past: 'badge-past',
    draft: 'badge-draft',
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
          <h1 className="section-title mb-0">Events</h1>
          <p className="text-dark-400 text-sm">{events.length} total events</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary" id="create-event-btn">
          <Plus size={18} />
          Create Event
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter size={16} className="text-dark-400" />
        {['all', 'upcoming', 'live', 'past', 'draft'].map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              filter === s
                ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                : 'bg-dark-800/40 text-dark-400 border border-white/[0.04] hover:border-white/[0.1]'
            }`}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {/* Event Cards */}
      {filtered.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <CalendarDays size={48} className="text-dark-600 mx-auto mb-4" />
          <p className="text-dark-400">No events found. Create your first event!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((event, i) => (
            <div
              key={event._id}
              className="glass-card-hover p-6 space-y-4"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {/* Image */}
              {event.image && (
                <img src={event.image} alt={event.title} className="w-full h-36 rounded-xl object-cover" />
              )}

              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-display font-bold text-white">{event.title}</h3>
                  <p className="text-xs text-dark-400 mt-1">{event.organizer}</p>
                </div>
                <span className={statusColors[event.status] || 'badge-draft'}>
                  {event.status}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-dark-300">
                  <Clock size={14} className="text-dark-500" />
                  <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-dark-300">
                  <Users size={14} className="text-dark-500" />
                  <span>{event.attendeesCount || event.attendees?.length || 0} / {event.maxAttendees} attendees</span>
                </div>
                {event.constraints && (
                  <div className="flex items-start gap-2 text-sm text-dark-300">
                    <Shield size={14} className="text-dark-500 mt-0.5" />
                    <span>{event.constraints}</span>
                  </div>
                )}
              </div>

              {event.description && (
                <p className="text-sm text-dark-400 line-clamp-2">{event.description}</p>
              )}

              {/* Actions */}
              <div className="flex justify-end pt-2 border-t border-white/[0.04]">
                <button onClick={() => deleteEvent(event._id)} className="btn-danger text-xs py-1.5 px-3">
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Event Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Event">
        <form onSubmit={createEvent} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Event Title *</label>
            <input
              type="text"
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              placeholder="Annual Tech Summit 2026"
              className="glass-input"
              id="event-title"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Date & Time *</label>
            <input
              type="datetime-local"
              value={form.date}
              onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
              className="glass-input"
              id="event-date"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="What's this event about?"
              rows={3}
              className="glass-input resize-none"
              id="event-description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-300">Max Attendees</label>
              <input
                type="number"
                value={form.maxAttendees}
                onChange={e => setForm(f => ({ ...f, maxAttendees: parseInt(e.target.value) || 100 }))}
                className="glass-input"
                id="event-max-attendees"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-300">Status</label>
              <select
                value={form.status}
                onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                className="glass-input"
                id="event-status"
              >
                <option value="upcoming">Upcoming</option>
                <option value="live">Live</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Constraints / Eligibility</label>
            <input
              type="text"
              value={form.constraints}
              onChange={e => setForm(f => ({ ...f, constraints: e.target.value }))}
              placeholder="e.g., Must be verified company"
              className="glass-input"
              id="event-constraints"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-dark-300">Image URL (Optional)</label>
            <input
              type="url"
              value={form.image}
              onChange={e => setForm(f => ({ ...f, image: e.target.value }))}
              placeholder="https://example.com/image.jpg"
              className="glass-input"
              id="event-image"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={creating} className="btn-primary flex-1" id="event-submit">
              {creating ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Plus size={16} />
                  Create Event
                </>
              )}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
