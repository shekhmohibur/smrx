import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

export const LivePreviewModal = ({
  isOpen,
  onClose,
  url,
  title,
}: {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  title: string;
}) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      >
        <div
          className="absolute inset-0 bg-black/85"
          onClick={onClose}
        />
        <motion.div
          initial={{ scale: 0.97, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.97, opacity: 0, y: 16 }}
          className="relative w-full max-w-6xl h-full max-h-[90vh] rounded-2xl overflow-hidden flex flex-col border border-line bg-card shadow-2xl"
        >
          <div className="px-4 py-3 border-b border-line flex justify-between items-center bg-muted">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-sm font-mono text-faint truncate">
                {title} — Live Preview
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-line transition-colors shrink-0"
              aria-label="Close preview"
            >
              <X size={18} />
            </button>
          </div>
          <div className="flex-1 bg-white">
            <iframe
              src={url}
              className="w-full h-full border-none"
              title={title}
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
