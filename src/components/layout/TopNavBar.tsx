import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  HelpCircle,
  Keyboard,
  Moon,
  Settings2,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { APP_BRAND, NAV_ITEMS } from '../../data/mockData';
import type { CangjieVersion, ThemeMode } from '../../types/typing';

export interface TopNavBarProps {
  readonly theme: ThemeMode;
  readonly soundEnabled: boolean;
  readonly cangjieVersion: CangjieVersion;
  readonly isFocusDimmed: boolean;
  readonly onToggleTheme: () => void;
  readonly onToggleSound: () => void;
  readonly onOpenHelp: () => void;
  readonly onOpenSettings: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  theme,
  soundEnabled,
  cangjieVersion,
  isFocusDimmed,
  onToggleTheme,
  onToggleSound,
  onOpenHelp,
  onOpenSettings,
}) => {
  const location = useLocation();

  return (
    <header
      className={`w-full sticky top-0 z-30 bg-canvas/90 dark:bg-canvas/90 backdrop-blur-sm transition-opacity duration-300 ${
        isFocusDimmed ? 'opacity-15 hover:opacity-100' : 'opacity-100'
      }`}
    >
      <nav className="max-w-stage-max mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label={APP_BRAND.name}
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-pill bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 text-accent dark:text-accent group-hover:border-accent/60 transition-colors">
              <Keyboard className="w-4 h-4" />
            </span>
            <span className="text-lg font-bold tracking-tight text-ink dark:text-ink group-hover:text-accent dark:group-hover:text-accent transition-colors">
              {APP_BRAND.name}
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-1.5 rounded-pill text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-accent dark:text-accent bg-panel/80 dark:bg-panel/80'
                      : 'text-muted dark:text-muted hover:text-ink dark:hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenSettings}
            title="輸入法版本設定（倉頡五代 / 三代）"
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill text-xs font-mono bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 text-subtle dark:text-subtle hover:text-accent dark:hover:text-accent hover:border-accent/50 transition-colors"
          >
            <span>{cangjieVersion === 'cj5' ? '倉頡五代' : '倉頡三代'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            title={soundEnabled ? '關閉機械鍵盤音效' : '開啟機械鍵盤音效'}
            aria-label={soundEnabled ? '靜音' : '開啟音效'}
            className={`p-2 rounded-pill transition-colors ${
              soundEnabled
                ? 'text-subtle dark:text-subtle hover:text-ink dark:hover:text-ink hover:bg-panel dark:hover:bg-panel'
                : 'text-muted/60 dark:text-muted/60 hover:text-ink dark:hover:text-ink hover:bg-panel dark:hover:bg-panel'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'dark' ? '切換至淺色極簡主題' : '切換至深色磨砂主題'}
            aria-label="切換深淺主題"
            className="p-2 rounded-pill text-subtle dark:text-subtle hover:text-accent dark:hover:text-accent hover:bg-panel dark:hover:bg-panel transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenHelp}
            title="新手快速說明 (?)"
            aria-label="新手快速說明"
            className="p-2 rounded-pill text-subtle dark:text-subtle hover:text-accent dark:hover:text-accent hover:bg-panel dark:hover:bg-panel transition-colors"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            title="輸入法與練習設定"
            aria-label="輸入法設定"
            className="p-2 rounded-pill text-subtle dark:text-subtle hover:text-accent dark:hover:text-accent hover:bg-panel dark:hover:bg-panel transition-colors"
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Mobile compact nav row */}
      <div className="sm:hidden flex items-center justify-center gap-2 px-4 pb-2.5 border-b border-hairline/40 dark:border-hairline/40">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`px-2.5 py-1 rounded-pill text-xs font-medium transition-colors ${
                isActive
                  ? 'text-accent dark:text-accent bg-panel dark:bg-panel'
                  : 'text-muted dark:text-muted hover:text-ink dark:hover:text-ink'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
};

export default TopNavBar;
