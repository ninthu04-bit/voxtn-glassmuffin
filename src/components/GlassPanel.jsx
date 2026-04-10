import { motion } from 'framer-motion';
import { useThemeStore } from '../store/themeStore';

export default function GlassPanel({ children, className = '' }) {
  const { theme } = useThemeStore();

  const accentMap = {
    lunar: 'from-white/18 via-white/8 to-transparent',
    midnight: 'from-sky-300/14 via-white/6 to-transparent',
    cyber: 'from-cyan-300/18 via-white/6 to-transparent',
  };

  return (
    <motion.div
      key={theme}
      initial={{ opacity: 0, y: 16, scale: 0.994 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, scale: 1.004 }}
      className={`group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.032] shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, scaleX: 0.72 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
        className={`absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r ${accentMap[theme]}`}
      />

      <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/6" />

      <div className="pointer-events-none absolute inset-x-10 top-0 h-20 bg-white/[0.03] blur-2xl transition-opacity duration-300 group-hover:opacity-70" />

      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}
