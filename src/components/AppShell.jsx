import { motion } from 'framer-motion';
import { useThemeStore } from '../store/themeStore';
import ThemeSwitcher from './ThemeSwitcher';
import GlassPanel from './GlassPanel';
import Test from './Test';

const shellVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const panelVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const subCardClass =
  'rounded-2xl border border-white/10 bg-white/[0.025] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] p-4';

const compactCardClass =
  'rounded-2xl border border-white/10 bg-white/[0.022] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] px-4 py-3';

export default function AppShell() {
  const { theme, themes, hydrated } = useThemeStore();

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-black p-10 text-white">
        Loading...
      </div>
    );
  }

  const current = themes[theme];

  return (
    <div className={`relative min-h-screen p-6 text-white md:p-8 ${current.bg}`}>

      {/* 🔥 BACKGROUND CONTROL LAYER */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-black/30 backdrop-blur-[2px]" />

      <motion.div
        className="relative z-10 mx-auto max-w-7xl"
        variants={shellVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={panelVariants} className="mb-6">
          <GlassPanel className="p-5 md:p-5">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="max-w-[44rem]">
                  <p className="mb-2 text-[11px] uppercase tracking-[0.24em] text-white/42">
                    VoxTN Glassmuffin
                  </p>
                  <h1 className="text-[2.35rem] font-semibold tracking-tight leading-[1.02] text-white/92 md:text-[3.35rem]">
                    Premium Motion Dashboard Shell
                  </h1>
                  <p className="mt-3 max-w-2xl text-[14px] leading-6 text-white/54">
                    Multi-panel hierarchy is now active. Primary surfaces lead, secondary panels support,
                    and tertiary blocks sit deeper in the visual stack.
                  </p>
                </div>

                <div className="md:shrink-0">
                  <ThemeSwitcher />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className={subCardClass}>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/42">Status</p>
                  <p className="mt-2 text-2xl font-semibold text-white/92">Stable</p>
                  <p className="mt-1 text-sm text-white/55">Motion system complete</p>
                </div>

                <div className={subCardClass}>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/42">Phase</p>
                  <p className="mt-2 text-2xl font-semibold text-white/92">Expansion</p>
                  <p className="mt-1 text-sm text-white/55">Dashboard hierarchy build</p>
                </div>

                <div className={subCardClass}>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/42">Quality</p>
                  <p className="mt-2 text-2xl font-semibold text-white/92">Tier 2</p>
                  <p className="mt-1 text-sm text-white/55">Product-grade SaaS UI</p>
                </div>
              </div>
            </div>
          </GlassPanel>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-8">
            <motion.div variants={panelVariants}>
              <GlassPanel className="h-full p-5 md:p-6">
                <div className="flex h-full flex-col">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-white/42">Primary Panel</p>
                      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white/95">Main Workspace</h2>
                    </div>
                    <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-white/55">
                      Surface A
                    </span>
                  </div>

                  <div className="grid flex-1 gap-4 md:grid-cols-2">
                    <div className={subCardClass}>
                      <p className="text-sm font-medium text-white/82">Overview</p>
                      <p className="mt-2 text-sm leading-6 text-white/56">
                        This primary region now anchors the interface and sets the dominant depth level for the layout.
                      </p>
                    </div>

                    <div className={subCardClass}>
                      <p className="text-sm font-medium text-white/82">Intent</p>
                      <p className="mt-2 text-sm leading-6 text-white/56">
                        The panel is visually heavier, calmer, and should read first before all supporting surfaces.
                      </p>
                    </div>

                    <div className={`${subCardClass} md:col-span-2`}>
                      <p className="text-sm font-medium text-white/82">Hierarchy Logic</p>
                      <p className="mt-2 text-sm leading-6 text-white/56">
                        Primary content owns the largest footprint. Secondary content supports. Tertiary utility cards
                        stay lighter and slightly more recessed.
                      </p>
                    </div>
                  </div>
                </div>
              </GlassPanel>
            </motion.div>

            <motion.div variants={panelVariants}>
              <GlassPanel className="p-5 md:p-6 opacity-95">
                <div className="flex flex-col gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-white/42">Support Row</p>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-white/94">Lower Context Surface</h3>
                    </div>
                    <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-white/55">
                      Surface C
                    </span>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    <div className={subCardClass}>
                      <p className="text-xs uppercase tracking-[0.18em] text-white/40">Signals</p>
                      <p className="mt-2 text-base font-medium text-white/84">Calm motion language</p>
                      <p className="mt-2 text-sm leading-6 text-white/56">
                        Secondary support surfaces now inherit the same restrained motion vocabulary.
                      </p>
                    </div>

                    <div className={subCardClass}>
                      <p className="text-xs uppercase tracking-[0.18em] text-white/40">Structure</p>
                      <p className="mt-2 text-base font-medium text-white/84">Balanced composition</p>
                      <p className="mt-2 text-sm leading-6 text-white/56">
                        This row fills the lower-left weight so the grid feels intentional and complete.
                      </p>
                    </div>

                    <div className={subCardClass}>
                      <p className="text-xs uppercase tracking-[0.18em] text-white/40">Next Use</p>
                      <p className="mt-2 text-base font-medium text-white/84">Charts or activity</p>
                      <p className="mt-2 text-sm leading-6 text-white/56">
                        This is the correct future landing zone for metrics, feed cards, or compact widgets.
                      </p>
                    </div>
                  </div>
                </div>
              </GlassPanel>
            </motion.div>
          </div>

          <motion.div variants={panelVariants} className="lg:col-span-4">
            <div className="flex h-full flex-col gap-4">
              <Test />

              <GlassPanel className="p-5 md:p-5">
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-white/42">Tertiary Panel</p>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-white/94">Utility Block</h3>
                    </div>
                    <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-white/55">
                      Surface D
                    </span>
                  </div>

                  <p className="text-sm leading-6 text-white/56">
                    Lightweight utility surfaces for queue state, recent system activity, and quick access actions.
                  </p>

                  <div className="grid gap-3">
                    <div className={compactCardClass}>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">Queue</p>
                      <div className="mt-2 flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-white/80">Processing surface placeholder</p>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white/70">
                          Idle
                        </span>
                      </div>
                    </div>

                    <div className={compactCardClass}>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">Activity</p>
                      <div className="mt-2 flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-white/80">Recent system events placeholder</p>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white/70">
                          Quiet
                        </span>
                      </div>
                    </div>

                    <div className={compactCardClass}>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">Actions</p>
                      <div className="mt-2 flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-white/80">Quick operations placeholder</p>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white/70">
                          Ready
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassPanel>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
