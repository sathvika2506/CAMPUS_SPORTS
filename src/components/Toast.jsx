import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from '../lib/motion';

const styles = {
  success: {
    icon: CheckCircle2,
    className: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  },
  warning: {
    icon: AlertTriangle,
    className: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  info: {
    icon: Info,
    className: 'border-sky-200 bg-sky-50 text-sky-800',
  },
};

export default function Toast({ toast, onClose }) {
  const tone = toast ? styles[toast.type] ?? styles.info : styles.info;
  const Icon = tone.icon;

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="fixed bottom-5 right-5 z-50 w-[min(92vw,420px)]"
        >
          <div className={`flex items-start gap-3 rounded-3xl border p-4 shadow-2xl ${tone.className}`}>
            <Icon className="mt-0.5 shrink-0" size={18} />
            <p className="flex-1 text-sm font-medium">{toast.message}</p>
            <button type="button" onClick={onClose} className="opacity-70 transition hover:opacity-100">
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
