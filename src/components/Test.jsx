import { motion } from 'framer-motion';
import GlassPanel from './GlassPanel';

const itemClass =
  'rounded-2xl border border-white/10 bg-white/[0.025] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] px-4 py-3';

export default function Test() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.46, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, scale: 1.004 }}
      className="relative z-0"
    >
      <GlassPanel className="p-5 md:p-5 opacity-95">
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-white/42">
                Secondary Panel
              </p>
              <h3 className="mt-2 text-[1.45rem] font-semibold tracking-tight text-white/94">
                System Snapshot
              </h3>
            </div>

            <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-white/55">
              Surface B
            </span>
          </div>

          <p className="text-sm leading-6 text-white/54">
            Supporting operational state for the current interface shell.
          </p>

          <div className="grid gap-3">
            <div className={itemClass}>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">Runtime</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-white/82">React Island Active</p>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white/70">
                  Live
                </span>
              </div>
            </div>

            <div className={itemClass}>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">Motion</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-white/82">Secondary depth engaged</p>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white/70">
                  Stable
                </span>
              </div>
            </div>

            <div className={itemClass}>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">Hydration</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-white/82">Client state restored</p>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white/70">
                  Synced
                </span>
              </div>
            </div>
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
