import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative">
      <div className="bg-mesh" />
      <div className="text-center animate-slide-up">
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-600/20 to-accent-cyan/20 flex items-center justify-center">
          <Compass size={36} className="text-dark-500" />
        </div>
        <h1 className="text-6xl font-display font-bold text-white mb-2">404</h1>
        <p className="text-dark-400 mb-8">Page not found in the ecosystem</p>
        <Link to="/" className="btn-primary">
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
