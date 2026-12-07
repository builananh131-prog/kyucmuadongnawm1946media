import React, { useState } from 'react';
import { Monument } from '../types';
import { X, ChevronLeft, ChevronRight, MapPin, Calendar, Image as ImageIcon } from 'lucide-react';

interface MonumentModalProps {
  monument: Monument | null;
  allMonuments: Monument[];
  onClose: () => void;
  onSelectMonument: (monument: Monument) => void;
}

export const MonumentModal: React.FC<MonumentModalProps> = ({
  monument,
  allMonuments,
  onClose,
  onSelectMonument,
}) => {
  const [activeTab, setActiveTab] = useState<'narrative' | 'relics'>('narrative');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number>(0);

  if (!monument) return null;

  const currentIndex = allMonuments.findIndex((m) => m.id === monument.id);
  const prevMonument = allMonuments[(currentIndex - 1 + allMonuments.length) % allMonuments.length];
  const nextMonument = allMonuments[(currentIndex + 1) % allMonuments.length];

  const currentDisplayImage =
    selectedPhotoIndex === 1 && monument.secondaryImage
      ? monument.secondaryImage
      : monument.image;
  const currentDisplayCaption =
    selectedPhotoIndex === 1 && monument.secondaryImageCaption
      ? monument.secondaryImageCaption
      : monument.imageCaption;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/65 backdrop-blur-sm">
      <div
        className="relative w-full max-w-4xl bg-[#FBF9F5] dark:bg-[#1A1714] border border-[#DDD3C4] dark:border-[#3B342D] rounded-xl overflow-hidden shadow-2xl my-auto text-[#1C1917] dark:text-[#F5F0E6] transition-colors"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#E5DFD5] dark:border-[#363029] bg-white dark:bg-[#211D19]">
          <div className="flex items-center gap-2 text-xs text-[#78716C] dark:text-[#A89F91] font-sans">
            <span className="uppercase text-[#991B1B] dark:text-[#F87171] font-bold">
              {monument.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#B45309] dark:text-[#FBBF24]" />
              {monument.highlightDate}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedPhotoIndex(0);
                setActiveTab('narrative');
                onSelectMonument(prevMonument);
              }}
              aria-label="Di tích trước"
              className="p-1.5 rounded hover:bg-[#F2ECE1] dark:hover:bg-[#302A24] text-[#57534E] dark:text-[#C7BEB2] hover:text-[#1C1917] dark:hover:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-[#78716C] dark:text-[#A89F91] tabular-nums font-medium">
              {currentIndex + 1} / {allMonuments.length}
            </span>
            <button
              onClick={() => {
                setSelectedPhotoIndex(0);
                setActiveTab('narrative');
                onSelectMonument(nextMonument);
              }}
              aria-label="Di tích tiếp theo"
              className="p-1.5 rounded hover:bg-[#F2ECE1] dark:hover:bg-[#302A24] text-[#57534E] dark:text-[#C7BEB2] hover:text-[#1C1917] dark:hover:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              aria-label="Đóng cửa sổ"
              className="ml-2 p-1.5 rounded hover:bg-[#F2ECE1] dark:hover:bg-[#302A24] text-[#57534E] dark:text-[#C7BEB2] hover:text-[#1C1917] dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 max-h-[82vh] overflow-y-auto">
          {/* Main Visual */}
          <div className="mb-6">
            <div className="aspect-[16/9] rounded-lg overflow-hidden border border-[#DDD3C4] dark:border-[#3B342D] bg-white dark:bg-[#141210] shadow-xs">
              <img
                src={currentDisplayImage}
                alt={monument.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-[#57534E] dark:text-[#A89F91] italic mt-2 font-news">
              {currentDisplayCaption}
            </p>

            {/* Photo switcher if secondary image exists (e.g. Dong Xuan market and bas-relief) */}
            {monument.secondaryImage && (
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <button
                  onClick={() => setSelectedPhotoIndex(0)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded border transition-colors ${
                    selectedPhotoIndex === 0
                      ? 'bg-[#991B1B] text-white border-[#991B1B] font-medium'
                      : 'bg-white dark:bg-[#24201B] text-[#57534E] dark:text-[#D6CFC4] border-[#D5CBBF] dark:border-[#3E372F] hover:bg-[#F2ECE1] dark:hover:bg-[#302A24]'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Ảnh 1: Chợ Đồng Xuân</span>
                </button>
                <button
                  onClick={() => setSelectedPhotoIndex(1)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded border transition-colors ${
                    selectedPhotoIndex === 1
                      ? 'bg-[#991B1B] text-white border-[#991B1B] font-medium'
                      : 'bg-white dark:bg-[#24201B] text-[#57534E] dark:text-[#D6CFC4] border-[#D5CBBF] dark:border-[#3E372F] hover:bg-[#F2ECE1] dark:hover:bg-[#302A24]'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Ảnh 2: Bức phù điêu "Hà Nội mùa đông năm 1946"</span>
                </button>
              </div>
            )}
          </div>

          {/* Navigation Tabs (Hồ sơ di tích & Hiện vật & Chứng tích) */}
          <div className="flex items-center gap-1 p-1 bg-[#EFE9DF] dark:bg-[#26221D] rounded-lg mb-6 border border-[#DDD3C4] dark:border-[#3B342D] w-fit">
            <button
              onClick={() => setActiveTab('narrative')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
                activeTab === 'narrative'
                  ? 'bg-white dark:bg-[#363029] text-[#1C1917] dark:text-[#F5F0E6] font-semibold shadow-xs'
                  : 'text-[#57534E] dark:text-[#A89F91] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              Hồ sơ di tích
            </button>
            <button
              onClick={() => setActiveTab('relics')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
                activeTab === 'relics'
                  ? 'bg-white dark:bg-[#363029] text-[#1C1917] dark:text-[#F5F0E6] font-semibold shadow-xs'
                  : 'text-[#57534E] dark:text-[#A89F91] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              Hiện vật & Chứng tích
            </button>
          </div>

          {/* Title and Address Deck */}
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-editorial font-bold uppercase tracking-wide text-[#1C1917] dark:text-[#F5F0E6] mb-2">
              {monument.title}
            </h2>
            <p className="font-news text-base text-[#44403C] dark:text-[#D6CFC4] italic mb-3">
              {monument.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#A89F91]">
              <span className="flex items-center gap-1 text-[#991B1B] dark:text-[#F87171] font-medium">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                {monument.currentAddress}
              </span>
              <span aria-hidden="true">·</span>
              <span>Lịch sử: {monument.historicalAddress}</span>
            </div>
          </div>

          {/* Tab 1: Narrative */}
          {activeTab === 'narrative' && (
            <div className="space-y-5">
              {monument.quote && (
                <div className="p-4 rounded-lg bg-white dark:bg-[#211D19] border border-[#E0D8CB] dark:border-[#363029] shadow-2xs">
                  <p className="font-editorial italic text-base sm:text-lg text-[#1C1917] dark:text-[#F5F0E6] leading-relaxed">
                    "{monument.quote.text}"
                  </p>
                  <p className="text-xs text-[#78716C] dark:text-[#A89F91] font-sans mt-2">
                    — {monument.quote.author}
                  </p>
                </div>
              )}

              <div className="space-y-3 font-news text-sm sm:text-base text-[#332F2B] dark:text-[#DFD8CE] leading-relaxed">
                {monument.storyNarrative.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Note */}
              <div className="p-3.5 rounded bg-[#FAF7F2] dark:bg-[#24201B] border border-[#DDD3C4] dark:border-[#3B342D] text-xs text-[#57534E] dark:text-[#C7BEB2]">
                <strong className="text-[#991B1B] dark:text-[#F87171] font-semibold block mb-1">
                  Giá trị lịch sử & bảo tồn:
                </strong>
                {monument.bvhttdlNote}
              </div>
            </div>
          )}

          {/* Tab 2: Relics list */}
          {activeTab === 'relics' && (
            <div className="space-y-4">
              <h3 className="text-xs font-sans uppercase tracking-wider text-[#991B1B] dark:text-[#F87171] font-bold">
                Các hiện vật và chứng tích lịch sử tiêu biểu tại di tích
              </h3>
              <ul className="space-y-2.5">
                {monument.historicalRelics.map((relic, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#332F2B] dark:text-[#DFD8CE] p-3 rounded bg-white dark:bg-[#211D19] border border-[#E0D8CB] dark:border-[#363029] shadow-2xs"
                  >
                    <span className="font-mono text-[#991B1B] dark:text-[#F87171] text-xs mt-0.5 font-bold">
                      0{idx + 1}.
                    </span>
                    <span>{relic}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 sm:px-6 py-3.5 bg-white dark:bg-[#211D19] border-t border-[#E5DFD5] dark:border-[#363029] flex flex-wrap items-center justify-between gap-3 text-xs text-[#78716C] dark:text-[#A89F91]">
          <div>
            <span>Ký ức Hà Nội mùa đông năm 1946</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded bg-[#991B1B] hover:bg-[#B91C1C] text-white transition-colors font-medium shadow-xs"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
