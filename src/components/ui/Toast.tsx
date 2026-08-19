import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  return (
    <div
      id="toast-container"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none max-w-md w-full px-4"
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            id={`toast-item-${t.id}`}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-md ${
              t.type === 'success'
                ? 'bg-neutral-900/95 text-white border-neutral-800 dark:bg-neutral-100/95 dark:text-neutral-900 dark:border-neutral-200'
                : t.type === 'error'
                ? 'bg-red-950/95 text-red-200 border-red-800 dark:bg-red-50 dark:text-red-900 dark:border-red-200'
                : 'bg-blue-950/95 text-blue-200 border-blue-800 dark:bg-blue-50 dark:text-blue-900 dark:border-blue-200'
            }`}
          >
            {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 dark:text-emerald-600 shrink-0 mt-0.5" />}
            {t.type === 'error' && <AlertCircle className="w-5 h-5 text-red-400 dark:text-red-600 shrink-0 mt-0.5" />}
            {t.type === 'info' && <Info className="w-5 h-5 text-blue-400 dark:text-blue-600 shrink-0 mt-0.5" />}

            <div className="flex-1 text-sm font-medium leading-snug">
              {t.message}
            </div>

            <button
              id={`toast-close-${t.id}`}
              onClick={() => removeToast(t.id)}
              className="opacity-70 hover:opacity-100 transition-opacity p-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
