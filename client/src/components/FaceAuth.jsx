import { useState } from 'react';
import { ScanFace, ShieldCheck, AlertCircle } from 'lucide-react';
import { FACEIO_PUBLIC_ID } from '../utils/constants';

export default function FaceAuth({ mode = 'enroll', onSuccess, onError }) {
  const [status, setStatus] = useState('idle'); // idle, scanning, success, error
  const [error, setError] = useState(null);

  const handleFaceAuth = async () => {
    // If FaceIO is not configured, simulate success
    if (!FACEIO_PUBLIC_ID || !window.faceIO) {
      setStatus('scanning');
      setTimeout(() => {
        setStatus('success');
        const mockHash = 'face_' + Date.now() + '_' + Math.random().toString(36).substring(7);
        onSuccess?.(mockHash);
      }, 1500);
      return;
    }

    try {
      setStatus('scanning');
      setError(null);
      const faceio = new window.faceIO(FACEIO_PUBLIC_ID);

      let result;
      if (mode === 'enroll') {
        result = await faceio.enroll({
          locale: 'auto',
          payload: { timestamp: Date.now() },
        });
        onSuccess?.(result.facialId);
      } else {
        result = await faceio.authenticate({
          locale: 'auto',
        });
        onSuccess?.(result.facialId);
      }
      setStatus('success');
    } catch (err) {
      setStatus('error');
      const msg = err.message || 'Face verification failed';
      setError(msg);
      onError?.(msg);
    }
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={handleFaceAuth}
        disabled={status === 'scanning'}
        className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl border-2 border-dashed transition-all duration-300 ${
          status === 'success'
            ? 'border-accent-emerald/40 bg-accent-emerald/5 text-accent-emerald'
            : status === 'error'
            ? 'border-accent-rose/40 bg-accent-rose/5 text-accent-rose'
            : status === 'scanning'
            ? 'border-primary-500/40 bg-primary-500/5 text-primary-400 animate-pulse-slow'
            : 'border-white/[0.08] bg-dark-800/30 text-dark-300 hover:border-primary-500/30 hover:text-primary-400'
        }`}
      >
        {status === 'success' ? (
          <>
            <ShieldCheck size={24} />
            <span className="font-semibold">Verified ✓</span>
          </>
        ) : status === 'scanning' ? (
          <>
            <ScanFace size={24} className="animate-pulse" />
            <span className="font-semibold">Scanning face...</span>
          </>
        ) : status === 'error' ? (
          <>
            <AlertCircle size={24} />
            <span className="font-semibold">Try again</span>
          </>
        ) : (
          <>
            <ScanFace size={24} />
            <span className="font-semibold">
              {mode === 'enroll' ? 'Verify Identity with Face' : 'Authenticate with Face'}
            </span>
          </>
        )}
      </button>

      {error && (
        <p className="text-xs text-accent-rose text-center">{error}</p>
      )}

      {!FACEIO_PUBLIC_ID && status === 'idle' && (
        <p className="text-[11px] text-dark-500 text-center">
          FaceIO not configured — using simulated verification
        </p>
      )}
    </div>
  );
}
