export default function StatsCard({ icon: Icon, value, label, color = 'primary' }) {
  const colorMap = {
    primary: 'from-primary-400 to-primary-600',
    cyan: 'from-accent-cyan to-blue-500',
    emerald: 'from-accent-emerald to-green-600',
    amber: 'from-accent-amber to-orange-500',
    violet: 'from-accent-violet to-purple-600',
    rose: 'from-accent-rose to-pink-600',
  };

  const bgMap = {
    primary: 'bg-primary-500/10',
    cyan: 'bg-cyan-500/10',
    emerald: 'bg-emerald-500/10',
    amber: 'bg-amber-500/10',
    violet: 'bg-violet-500/10',
    rose: 'bg-rose-500/10',
  };

  return (
    <div className="stat-card group animate-fade-in">
      <div className="flex items-center justify-between">
        <div className={`w-12 h-12 rounded-xl ${bgMap[color]} flex items-center justify-center transition-transform group-hover:scale-110`}>
          {Icon && <Icon size={22} className={`bg-gradient-to-r ${colorMap[color]} bg-clip-text`} style={{ color: color === 'primary' ? '#818cf8' : color === 'cyan' ? '#06b6d4' : color === 'emerald' ? '#10b981' : color === 'amber' ? '#f59e0b' : color === 'violet' ? '#8b5cf6' : '#f43f5e' }} />}
        </div>
      </div>
      <div className="mt-2">
        <p className={`stat-value bg-gradient-to-r ${colorMap[color]} bg-clip-text text-transparent`}>
          {value ?? 0}
        </p>
        <p className="stat-label">{label}</p>
      </div>
    </div>
  );
}
