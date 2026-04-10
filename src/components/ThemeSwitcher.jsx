import { motion } from 'framer-motion';
import { useThemeStore } from '../store/themeStore';

const spring = {
  type: 'spring',
  stiffness: 520,
  damping: 34,
  mass: 0.72,
};

export default function ThemeSwitcher() {
  const { theme, setTheme } = useThemeStore();

  const items = [
    { key: 'lunar', label: 'Lunar' },
    { key: 'midnight', label: 'Midnight' },
    { key: 'cyber', label: 'Cyber' },
  ];

  return (
    <div className="inline-flex rounded-2xl border border-white/10 bg-white/[0.035] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl">
      {items.map((item) => {
        const active = theme === item.key;

        return (
          <motion.button
            key={item.key}
            type="button"
            onClick={() => setTheme(item.key)}
            whileHover={{ y: -1.5 }}
            whileTap={{ scale: 0.985 }}
            transition={spring}
            className="relative min-w-[86px] rounded-xl px-4 py-2.5 text-sm font-medium text-white/68"
          >
            {active && (
              <motion.div
                layoutId="theme-active-pill"
                transition={spring}
                className="absolute inset-0 rounded-xl border border-white/14 bg-white/[0.08] shadow-[0_6px_18px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.08)]"
              />
            )}

            <span className={`relative z-10 ${active ? 'text-white/94' : 'text-white/68'}`}>
              {item.label}
            </span>

            {active && (
              <motion.span
                layoutId="theme-active-badge"
                transition={spring}
                className="absolute -bottom-1 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/14 bg-white/[0.11] px-2 py-[3px] text-[9px] font-semibold uppercase tracking-[0.16em] text-white/84 shadow-[0_6px_14px_rgba(0,0,0,0.2)]"
              >
                Active
              </motion.span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
