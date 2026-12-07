import React from 'react';
import { Share2, Volume2, Sun, Moon } from 'lucide-react';

interface HeaderNavProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenAudioPlayer: () => void;
  onShare: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  theme,
  onToggleTheme,
  onOpenAudioPlayer,
  onShare,
}) => {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#191613]/95 backdrop-blur-md border-b border-[#E5DFD5] dark:border-[#363029] px-4 lg:px-8 py-3.5 transition-colors shadow-2xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        {/* Zone 1: Brand wordmark (single text element) */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-base sm:text-lg font-monument tracking-wider text-[#1C1917] dark:text-[#F5F0E6] hover:text-[#991B1B] dark:hover:text-[#F87171] transition-colors whitespace-nowrap shrink-0"
        >
          <span className="w-2.5 h-2.5 bg-[#991B1B] dark:bg-[#EF4444] rounded-xs transform rotate-45 inline-block"></span>
          <span>HÀ NỘI 1946</span>
          <span className="hidden sm:inline text-xs font-sans uppercase tracking-widest text-[#78716C] dark:text-[#A89F91] pl-2 border-l border-[#D6CDBF] dark:border-[#3E372F]">
            Di tích Kháng chiến
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#44403C] dark:text-[#D6CFC4]">
          <a
            href="#gallery"
            className="hover:text-[#991B1B] dark:hover:text-[#F87171] transition-colors whitespace-nowrap shrink-0"
          >
            Các di tích lịch sử
          </a>
          <a
            href="#map"
            className="hover:text-[#991B1B] dark:hover:text-[#F87171] transition-colors whitespace-nowrap shrink-0"
          >
            Bản đồ di tích
          </a>
          <a
            href="#timeline"
            className="hover:text-[#991B1B] dark:hover:text-[#F87171] transition-colors whitespace-nowrap shrink-0"
          >
            60 Ngày đêm
          </a>
          <a
            href="#loi-keu-goi"
            onClick={(e) => {
              e.preventDefault();
              onOpenAudioPlayer();
            }}
            className="hover:text-[#991B1B] dark:hover:text-[#F87171] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 text-[#B45309] dark:text-[#FBBF24]"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Lời kêu gọi</span>
          </a>
          <a
            href="#quiz"
            className="hover:text-[#991B1B] dark:hover:text-[#F87171] transition-colors whitespace-nowrap shrink-0"
          >
            Trắc nghiệm
          </a>
        </nav>

        {/* Zone 3: Theme Switcher + Share button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onToggleTheme}
            aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            title={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-[#DCD3C5] dark:border-[#3E372F] text-[#44403C] dark:text-[#E5DFD5] hover:text-[#1C1917] dark:hover:text-white hover:border-[#A89F90] dark:hover:border-[#6B6155] transition-colors bg-[#FAF7F2] dark:bg-[#24201B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#FBBF24]" />
                <span>Chế độ sáng</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#991B1B]" />
                <span>Chế độ tối</span>
              </>
            )}
          </button>

          <button
            onClick={onShare}
            aria-label="Chia sẻ bài báo"
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-md border border-[#DCD3C5] dark:border-[#3E372F] text-[#44403C] dark:text-[#E5DFD5] hover:text-[#1C1917] dark:hover:text-white hover:border-[#A89F90] dark:hover:border-[#6B6155] transition-colors bg-[#FAF7F2] dark:bg-[#24201B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-[#991B1B] dark:text-[#F87171]" />
            <span className="hidden sm:inline">Chia sẻ</span>
          </button>
        </div>
      </div>
    </header>
  );
};
