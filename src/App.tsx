import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { FooterBar } from './components/layout/FooterBar';
import { TopNavBar } from './components/layout/TopNavBar';
import { ImeSettingsModal } from './components/modals/ImeSettingsModal';
import { OnboardingModal } from './components/modals/OnboardingModal';
import { useFocusMode } from './hooks/useFocusMode';
import { useStorageStats } from './hooks/useStorageStats';
import { useTheme } from './hooks/useTheme';
import { DictionaryPage } from './pages/DictionaryPage';
import { PracticePage } from './pages/PracticePage';
import { StatsPage } from './pages/StatsPage';
import { TutorialPage } from './pages/TutorialPage';

export interface AppProps {
  readonly className?: string;
}

export const App: React.FC<AppProps> = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();
  const storage = useStorageStats();

  const [isTypingActive, setIsTypingActive] = useState(false);
  const { isFocusDimmed, notifyKeystroke } = useFocusMode(isTypingActive);

  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Show minimal 3-step onboarding automatically on first visit
  useEffect(() => {
    if (!storage.prefs.hasSeenOnboarding) {
      setIsHelpOpen(true);
    }
  }, [storage.prefs.hasSeenOnboarding]);

  const handleCloseHelp = useCallback(() => {
    setIsHelpOpen(false);
    if (!storage.prefs.hasSeenOnboarding) {
      storage.markOnboardingSeen();
    }
  }, [storage]);

  const isModalOpen = isHelpOpen || isSettingsOpen;

  return (
    <BrowserRouter>
      <div
        className={`min-h-screen flex flex-col bg-canvas dark:bg-canvas text-ink dark:text-ink transition-colors duration-200 ${className}`}
      >
        <TopNavBar
          theme={theme}
          soundEnabled={storage.prefs.soundEnabled}
          cangjieVersion={storage.prefs.cangjieVersion}
          isFocusDimmed={isFocusDimmed}
          onToggleTheme={toggleTheme}
          onToggleSound={storage.toggleSound}
          onOpenHelp={() => setIsHelpOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        <Routes>
          <Route
            path="/"
            element={
              <PracticePage
                isLevelsView={false}
                cangjieVersion={storage.prefs.cangjieVersion}
                showHints={storage.prefs.showHints}
                soundEnabled={storage.prefs.soundEnabled}
                isModalOpen={isModalOpen}
                isFocusDimmed={isFocusDimmed}
                onToggleHints={storage.toggleHints}
                onTypingActiveChange={setIsTypingActive}
                onKeystrokeActivity={notifyKeystroke}
                onRecordSession={storage.recordCompletedSession}
                getWeakTargetChars={storage.getWeakTargetChars}
              />
            }
          />
          <Route
            path="/levels"
            element={
              <PracticePage
                isLevelsView={true}
                cangjieVersion={storage.prefs.cangjieVersion}
                showHints={storage.prefs.showHints}
                soundEnabled={storage.prefs.soundEnabled}
                isModalOpen={isModalOpen}
                isFocusDimmed={isFocusDimmed}
                onToggleHints={storage.toggleHints}
                onTypingActiveChange={setIsTypingActive}
                onKeystrokeActivity={notifyKeystroke}
                onRecordSession={storage.recordCompletedSession}
                getWeakTargetChars={storage.getWeakTargetChars}
              />
            }
          />
          <Route
            path="/dictionary"
            element={<DictionaryPage cangjieVersion={storage.prefs.cangjieVersion} />}
          />
          <Route path="/tutorial" element={<TutorialPage />} />
          <Route
            path="/stats"
            element={
              <StatsPage
                cangjieVersion={storage.prefs.cangjieVersion}
                sessions={storage.data.sessions}
                keyHeatMetrics={storage.keyHeatMetrics}
                computeModeSummary={storage.computeModeSummary}
                getSortedMistakes={storage.getSortedMistakes}
                getWeakTargetChars={storage.getWeakTargetChars}
                onRemoveMistake={storage.removeMistakeItem}
                onClearAllStats={storage.clearAllStats}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <FooterBar isFocusDimmed={isFocusDimmed} />

        <OnboardingModal isOpen={isHelpOpen} onClose={handleCloseHelp} />

        <ImeSettingsModal
          isOpen={isSettingsOpen}
          cangjieVersion={storage.prefs.cangjieVersion}
          showHints={storage.prefs.showHints}
          soundEnabled={storage.prefs.soundEnabled}
          onChangeVersion={storage.setCangjieVersion}
          onToggleHints={storage.toggleHints}
          onToggleSound={storage.toggleSound}
          onClose={() => setIsSettingsOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
};

export default App;
