import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const themeMap = {
  lunar: {
    name: 'Lunar',
    bg: 'bg-[radial-gradient(circle_at_top,_rgba(148,163,184,0.18),_rgba(0,0,0,1)_55%)]',
    panel:
      'border border-white/12 bg-white/8 backdrop-blur-xl shadow-[0_8px_32px_rgba(255,255,255,0.06)]',
    panelHover:
      'hover:border-white/20 hover:bg-white/10 hover:shadow-[0_10px_40px_rgba(255,255,255,0.08)]',
    text: 'text-white',
    subtext: 'text-white/70',
    muted: 'text-white/50',
    button:
      'border border-white/12 bg-white/8 text-white/85 hover:bg-white/12 hover:border-white/22 active:scale-[0.98]',
    buttonActive:
      'border border-cyan-300/35 bg-cyan-300/14 text-white shadow-[0_0_0_1px_rgba(103,232,249,0.18),0_0_28px_rgba(103,232,249,0.12)]',
    accent: 'from-cyan-300/18 via-sky-300/10 to-transparent',
    accentLine: 'bg-cyan-300/55',
    accentGlow: 'shadow-[0_0_40px_rgba(103,232,249,0.18)]',
    badge: 'border border-cyan-300/20 bg-cyan-300/10 text-cyan-100',
  },

  midnight: {
    name: 'Midnight',
    bg: 'bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.14),_rgba(2,6,23,1)_55%)]',
    panel:
      'border border-blue-200/10 bg-slate-900/45 backdrop-blur-xl shadow-[0_10px_34px_rgba(0,0,0,0.38)]',
    panelHover:
      'hover:border-blue-200/16 hover:bg-slate-900/55 hover:shadow-[0_14px_42px_rgba(37,99,235,0.16)]',
    text: 'text-slate-100',
    subtext: 'text-slate-300/78',
    muted: 'text-slate-400/60',
    button:
      'border border-blue-200/10 bg-slate-800/55 text-slate-100 hover:bg-slate-800/72 hover:border-blue-200/18 active:scale-[0.98]',
    buttonActive:
      'border border-blue-400/32 bg-blue-400/14 text-white shadow-[0_0_0_1px_rgba(96,165,250,0.15),0_0_26px_rgba(59,130,246,0.14)]',
    accent: 'from-blue-400/16 via-indigo-400/10 to-transparent',
    accentLine: 'bg-blue-400/60',
    accentGlow: 'shadow-[0_0_40px_rgba(59,130,246,0.16)]',
    badge: 'border border-blue-400/18 bg-blue-400/10 text-blue-100',
  },

  cyber: {
    name: 'Cyber',
    bg: 'bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.18),_rgba(3,7,18,1)_52%)]',
    panel:
      'border border-fuchsia-300/12 bg-fuchsia-950/18 backdrop-blur-xl shadow-[0_12px_36px_rgba(168,85,247,0.16)]',
    panelHover:
      'hover:border-fuchsia-300/20 hover:bg-fuchsia-950/24 hover:shadow-[0_16px_48px_rgba(168,85,247,0.22)]',
    text: 'text-fuchsia-50',
    subtext: 'text-fuchsia-100/75',
    muted: 'text-fuchsia-100/50',
    button:
      'border border-fuchsia-300/14 bg-fuchsia-900/22 text-fuchsia-50 hover:bg-fuchsia-900/30 hover:border-fuchsia-300/24 active:scale-[0.98]',
    buttonActive:
      'border border-fuchsia-300/34 bg-fuchsia-400/14 text-white shadow-[0_0_0_1px_rgba(232,121,249,0.16),0_0_28px_rgba(217,70,239,0.18)]',
    accent: 'from-fuchsia-400/18 via-violet-400/10 to-transparent',
    accentLine: 'bg-fuchsia-400/65',
    accentGlow: 'shadow-[0_0_44px_rgba(217,70,239,0.2)]',
    badge: 'border border-fuchsia-300/20 bg-fuchsia-400/10 text-fuchsia-100',
  },
};

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'lunar',
      themes: themeMap,
      hydrated: false,

      setTheme: (theme) =>
        set((state) => ({
          theme: state.themes[theme] ? theme : state.theme,
        })),

      setHydrated: (value) => set({ hydrated: value }),
    }),
    {
      name: 'voxtn-glassmuffin-theme',
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.setHydrated(true);
        }
      },
    }
  )
);
