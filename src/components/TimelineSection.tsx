import React, { useState } from 'react';
import { TimelineMilestone, Monument } from '../types';
import { Clock, Calendar, MapPin, ChevronRight, Volume2 } from 'lucide-react';

interface TimelineSectionProps {
  events: TimelineMilestone[];
  allMonuments: Monument[];
  onSelectMonumentById: (id: string) => void;
  onOpenAudio: () => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  events,
  allMonuments,
  onSelectMonumentById,
  onOpenAudio,
}) => {
  const [activeEventIndex, setActiveEventIndex] = useState<number>(0);
  const currentEvent = events[activeEventIndex] || events[0];

  return (
    <section id="timeline" className="py-16 bg-[#F7F4EE] dark:bg-[#181512] border-b border-[#E5DFD5] dark:border-[#302A24] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl mb-10">
          <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#B45309] dark:text-[#FBBF24] mb-1.5 font-bold">
            <Clock className="w-4 h-4 text-[#991B1B] dark:text-[#F87171]" />
            <span>Biên niên sử 60 ngày đêm</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">19/12/1946 — 17/02/1947</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-bold uppercase tracking-wide text-[#1C1917] dark:text-[#F5F0E6]">
            DÒNG THỜI GIAN: 60 NGÀY ĐÊM KHÓI LỬA
          </h2>
          <p className="font-news text-base text-[#57534E] dark:text-[#C7BEB2] mt-2 leading-relaxed">
            Hành trình từng giờ khắc lịch sử hào hùng: từ hội nghị bí mật Vạn Phúc, tiếng búa phá máy Yên Phụ đến những chiến lũy bất khuất giữa lòng phố cổ.
          </p>
        </div>

        {/* Milestone Rail */}
        <div className="mb-10 pb-4 overflow-x-auto">
          <div className="flex items-center gap-3 min-w-[760px] p-1.5 bg-[#EFE9DE] dark:bg-[#24201B] rounded-xl border border-[#DDD3C4] dark:border-[#3B342D]">
            {events.map((evt, idx) => {
              const isActive = activeEventIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveEventIndex(idx)}
                  className={`flex-1 py-3 px-3 rounded-lg text-left transition-all ${
                    isActive
                      ? 'bg-white dark:bg-[#38312A] border border-[#D5CBBF] dark:border-[#4D443B] shadow-xs text-[#1C1917] dark:text-[#F5F0E6]'
                      : 'hover:bg-white/60 dark:hover:bg-[#2E2923] text-[#78716C] dark:text-[#A89F91] border border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                    <span className={isActive ? 'text-[#991B1B] dark:text-[#F87171] font-bold' : 'text-[#78716C] dark:text-[#A89F91]'}>
                      0{idx + 1}
                    </span>
                    <span className="text-[10px] text-[#57534E] dark:text-[#B5ABA0] font-sans">{evt.tag}</span>
                  </div>
                  <div className="text-xs font-semibold truncate text-[#1C1917] dark:text-[#F5F0E6]">
                    {evt.time}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Milestone Card */}
        <div className="bg-white dark:bg-[#1F1C18] border border-[#DDD4C5] dark:border-[#363029] rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
          {/* Milestone Details (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs text-[#991B1B] dark:text-[#F87171]">
              <span className="font-sans uppercase font-bold tracking-wider">
                Mốc {activeEventIndex + 1} / {events.length}: {currentEvent.tag}
              </span>
              <span aria-hidden="true" className="text-[#D0C5B4] dark:text-[#4D443B]">·</span>
              <span className="text-[#57534E] dark:text-[#B5ABA0] flex items-center gap-1 font-sans">
                <Calendar className="w-3 h-3 text-[#B45309] dark:text-[#FBBF24]" />
                {currentEvent.date}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-editorial font-bold text-[#1C1917] dark:text-[#F5F0E6] leading-snug">
              {currentEvent.title}
            </h3>

            <div className="flex items-center gap-1.5 text-xs text-[#57534E] dark:text-[#B5ABA0]">
              <MapPin className="w-3.5 h-3.5 text-[#991B1B] dark:text-[#F87171]" />
              <span>Địa điểm: <strong className="text-[#1C1917] dark:text-[#F5F0E6]">{currentEvent.location}</strong></span>
            </div>

            <p className="font-news text-base sm:text-lg text-[#332F2B] dark:text-[#DFD8CE] leading-relaxed pt-2">
              {currentEvent.summary}
            </p>

            <div className="pt-4 border-t border-[#EFE9DF] dark:border-[#302A24] flex flex-wrap items-center gap-3">
              <button
                onClick={() => onSelectMonumentById(currentEvent.monumentId)}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded bg-[#991B1B] hover:bg-[#B91C1C] text-white transition-all shadow-xs"
              >
                <span>Xem di tích liên quan</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              {currentEvent.monumentId === 'chua-tram' || currentEvent.monumentId === 'van-phuc' ? (
                <button
                  onClick={onOpenAudio}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded bg-[#F5F0E6] dark:bg-[#2A241E] hover:bg-[#EBE2D4] dark:hover:bg-[#38312A] text-[#991B1B] dark:text-[#F87171] border border-[#DDD3C2] dark:border-[#443C33] transition-colors"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Nghe Lời kêu gọi</span>
                </button>
              ) : null}
            </div>
          </div>

          {/* Connected Monument Preview Card (5 cols) */}
          <div className="lg:col-span-5 bg-[#FAF7F2] dark:bg-[#26221D] border border-[#E0D8CB] dark:border-[#3B342D] rounded-lg p-5">
            {(() => {
              const linkedMonument = allMonuments.find((m) => m.id === currentEvent.monumentId);
              if (!linkedMonument) return null;
              return (
                <div>
                  <div className="text-[11px] font-sans uppercase text-[#78716C] dark:text-[#A89F91] mb-2 tracking-wider font-bold">
                    Địa danh lịch sử
                  </div>
                  <div className="aspect-[16/10] rounded overflow-hidden border border-[#D5CBBF] dark:border-[#443C33] mb-3 bg-white dark:bg-[#141210]">
                    <img
                      src={linkedMonument.image}
                      alt={linkedMonument.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="font-editorial font-bold text-lg text-[#1C1917] dark:text-[#F5F0E6] mb-1">
                    {linkedMonument.title}
                  </h4>
                  <p className="text-xs text-[#57534E] dark:text-[#C7BEB2] line-clamp-2 font-news">
                    {linkedMonument.significance}
                  </p>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
};
