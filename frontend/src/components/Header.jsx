import { Wand2 } from 'lucide-react';
import ThemeToggle from './ui/ThemeToggle';

export default function Header({ isDark, onToggleTheme }) {
  return (
    <header className="glass-strong sticky top-0 z-50 border-b border-white/20 dark:border-gray-700/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 shadow-lg shadow-purple-500/30">
            <Wand2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
              AI Background Remover
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
              Powered by U²-Net
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
