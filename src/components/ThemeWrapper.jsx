import { useThemeStore } from '../store/themeStore';

export default function ThemeWrapper({ children }) {
  const { theme, themes, hydrated } = useThemeStore();

  if (!hydrated) {
    return (
      <div className="min-h-screen p-10 text-white bg-black">
        {children}
      </div>
    );
  }

  const current = themes[theme];

  return (
    <div className={`min-h-screen p-10 text-white transition-all duration-500 ${current.bg}`}>
      {children}
    </div>
  );
}
