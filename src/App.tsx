import React, { useState, useEffect } from 'react';
import { MONUMENTS_DATA, TIMELINE_EVENTS, HISTORICAL_QUIZ } from './data/monumentsData';
import { Monument } from './types';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { MonumentGallery } from './components/MonumentGallery';
import { InteractiveMap } from './components/InteractiveMap';
import { TimelineSection } from './components/TimelineSection';
import { AudioSpeechPlayer } from './components/AudioSpeechPlayer';
import { HistoricalQuiz } from './components/HistoricalQuiz';
import { MonumentModal } from './components/MonumentModal';
import { Check } from 'lucide-react';

export default function App() {
  const [selectedMonument, setSelectedMonument] = useState<Monument | null>(null);
  const [shareToast, setShareToast] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('hanoi1946-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('hanoi1946-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const leadMonument = MONUMENTS_DATA[0];

  const handleSelectMonumentById = (id: string) => {
    const found = MONUMENTS_DATA.find((m) => m.id === id);
    if (found) {
      setSelectedMonument(found);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Ký ức Hà Nội mùa đông năm 1946',
        text: '"Lời kêu gọi toàn quốc kháng chiến" của Chủ tịch Hồ Chí Minh vĩ đại và các di tích lịch sử.',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShareToast(true);
      setTimeout(() => setShareToast(false), 2500);
    }
  };

  const handleScrollToAudio = () => {
    const el = document.getElementById('loi-keu-goi');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToGallery = () => {
    const el = document.getElementById('gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#FBF9F5] dark:bg-[#141210] text-[#1C1917] dark:text-[#F5F0E6] flex flex-col font-sans selection:bg-[#991B1B] selection:text-white transition-colors duration-200">
      <HeaderNav
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenAudioPlayer={handleScrollToAudio}
        onShare={handleShare}
      />

      <main className="flex-1">
        <HeroSection
          leadMonument={leadMonument}
          onExploreGallery={handleScrollToGallery}
          onSelectMonument={(m) => setSelectedMonument(m)}
          onOpenAudio={handleScrollToAudio}
        />

        <MonumentGallery
          monuments={MONUMENTS_DATA}
          onSelectMonument={(m) => setSelectedMonument(m)}
        />

        <InteractiveMap
          monuments={MONUMENTS_DATA}
          onSelectMonument={(m) => setSelectedMonument(m)}
          isDark={theme === 'dark'}
        />

        <TimelineSection
          events={TIMELINE_EVENTS}
          allMonuments={MONUMENTS_DATA}
          onSelectMonumentById={handleSelectMonumentById}
          onOpenAudio={handleScrollToAudio}
        />

        <AudioSpeechPlayer />

        <HistoricalQuiz
          questions={HISTORICAL_QUIZ}
          allMonuments={MONUMENTS_DATA}
          onSelectMonumentById={handleSelectMonumentById}
        />
      </main>

      {/* Monument Detail Modal */}
      <MonumentModal
        monument={selectedMonument}
        allMonuments={MONUMENTS_DATA}
        onClose={() => setSelectedMonument(null)}
        onSelectMonument={(m) => setSelectedMonument(m)}
      />

      {/* Share Toast */}
      {shareToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1C1917] dark:bg-[#28231E] text-white border border-transparent dark:border-[#443C33] px-4 py-3 rounded-lg shadow-xl flex items-center gap-2 text-xs animate-fadeIn">
          <Check className="w-4 h-4 text-[#10B981]" />
          <span>Đã sao chép liên kết vào bộ nhớ tạm!</span>
        </div>
      )}
    </div>
  );
}
