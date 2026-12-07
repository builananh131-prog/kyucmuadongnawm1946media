import React, { useState } from 'react';
import { Monument } from '../types';
import { MapPin, Calendar, ArrowUpRight, Search } from 'lucide-react';

interface MonumentGalleryProps {
  monuments: Monument[];
  onSelectMonument: (monument: Monument) => void;
}

type FilterCategory = 'all' | 'command' | 'fire' | 'battle' | 'broadcast';

export const MonumentGallery: React.FC<MonumentGalleryProps> = ({
  monuments,
  onSelectMonument,
}) => {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMonuments = monuments.filter((m) => {
    const matchesCategory = activeCategory === 'all' || m.category === activeCategory;
    const matchesSearch =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.currentAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.significance.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="gallery" className="py-16 bg-[#FBF9F5] dark:bg-[#141210] border-b border-[#E5DFD5] dark:border-[#302A24] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl mb-8">
          <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#B45309] dark:text-[#FBBF24] mb-1.5 font-bold">
            <span>Hồ sơ di tích lịch sử mùa đông 1946</span>
            <span aria-hidden="true">·</span>
            <span>Hà Nội 60 ngày đêm khói lửa</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-bold uppercase tracking-wide text-[#1C1917] dark:text-[#F5F0E6]">
            CÁC DI TÍCH GẮN VỚI SỰ KIỆN TOÀN QUỐC KHÁNG CHIẾN
          </h2>
          <p className="font-news text-base text-[#57534E] dark:text-[#C7BEB2] mt-2 leading-relaxed">
            Hệ thống các địa danh lịch sử tiêu biểu ghi dấu những quyết sách sinh tử, hiệu lệnh mở màn và các trận chiến đấu kiên cường của quân dân Thủ đô.
          </p>
        </div>

        {/* Filter Bar & Search Tool */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E5DFD5] dark:border-[#302A24]">
          {/* Functional Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F0EBE1] dark:bg-[#24201B] rounded-lg border border-[#DDD3C4] dark:border-[#3B342D]">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'all'
                  ? 'bg-white dark:bg-[#38312A] text-[#991B1B] dark:text-[#F87171] font-semibold shadow-xs'
                  : 'text-[#57534E] dark:text-[#B5ABA0] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              Tất cả ({monuments.length})
            </button>
            <button
              onClick={() => setActiveCategory('command')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'command'
                  ? 'bg-white dark:bg-[#38312A] text-[#991B1B] dark:text-[#F87171] font-semibold shadow-xs'
                  : 'text-[#57534E] dark:text-[#B5ABA0] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              Chỉ đạo kháng chiến
            </button>
            <button
              onClick={() => setActiveCategory('fire')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'fire'
                  ? 'bg-white dark:bg-[#38312A] text-[#991B1B] dark:text-[#F87171] font-semibold shadow-xs'
                  : 'text-[#57534E] dark:text-[#B5ABA0] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              Khai hỏa & Hiệu lệnh
            </button>
            <button
              onClick={() => setActiveCategory('battle')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'battle'
                  ? 'bg-white dark:bg-[#38312A] text-[#991B1B] dark:text-[#F87171] font-semibold shadow-xs'
                  : 'text-[#57534E] dark:text-[#B5ABA0] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              Chiến đấu Liên khu 1
            </button>
            <button
              onClick={() => setActiveCategory('broadcast')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'broadcast'
                  ? 'bg-white dark:bg-[#38312A] text-[#991B1B] dark:text-[#F87171] font-semibold shadow-xs'
                  : 'text-[#57534E] dark:text-[#B5ABA0] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              Sóng phát thanh
            </button>
          </div>

          {/* Search Input */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#78716C] dark:text-[#A89F91]" />
            <input
              type="text"
              placeholder="Tìm di tích, phố, địa danh..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white dark:bg-[#1F1C18] border border-[#D5CBBF] dark:border-[#3B342D] rounded-md text-[#1C1917] dark:text-[#F5F0E6] placeholder-[#78716C] dark:placeholder-[#8C8275] focus:outline-none focus:border-[#991B1B] dark:focus:border-[#F87171] shadow-2xs"
            />
          </div>
        </div>

        {/* Monument Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredMonuments.map((monument, idx) => (
            <article
              key={monument.id}
              onClick={() => onSelectMonument(monument)}
              className="group cursor-pointer flex flex-col bg-white dark:bg-[#1F1C18] border border-[#E0D8CB] dark:border-[#363029] rounded-lg overflow-hidden hover:border-[#991B1B] dark:hover:border-[#F87171] transition-all duration-300 shadow-2xs hover:shadow-lg hover:-translate-y-1"
            >
              {/* Photo Frame */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#EFEAE1] dark:bg-[#28231E]">
                <img
                  src={monument.image}
                  alt={monument.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"></div>

                {/* Top Corner Index */}
                <div className="absolute top-3 left-3 bg-white/90 dark:bg-[#1A1714]/90 backdrop-blur-sm px-2 py-0.5 rounded text-[11px] font-mono font-semibold text-[#1C1917] dark:text-[#F5F0E6] shadow-xs">
                  0{idx + 1}
                </div>

                <div className="absolute top-3 right-3 w-7 h-7 rounded bg-white/90 dark:bg-[#1A1714]/90 backdrop-blur-sm flex items-center justify-center text-[#1C1917] dark:text-[#F5F0E6] opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                  <ArrowUpRight className="w-4 h-4 text-[#991B1B] dark:text-[#F87171]" />
                </div>

                {/* Bottom Overlay Date */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white font-sans">
                  <span className="text-[11px] uppercase text-[#FDE047] tracking-wider font-bold">
                    {monument.categoryLabel}
                  </span>
                  <span className="flex items-center gap-1 text-[11px]">
                    <Calendar className="w-3 h-3 text-[#FCA5A5]" />
                    {monument.highlightDate}
                  </span>
                </div>
              </div>

              {/* Card Text Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-editorial font-bold text-[#1C1917] dark:text-[#F5F0E6] group-hover:text-[#991B1B] dark:group-hover:text-[#F87171] transition-colors leading-snug mb-2">
                    {monument.title}
                  </h3>
                  <p className="text-xs font-news text-[#57534E] dark:text-[#C7BEB2] line-clamp-2 leading-relaxed mb-4">
                    {monument.significance}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F0EBE1] dark:border-[#302A24] flex items-center justify-between text-xs text-[#78716C] dark:text-[#A89F91]">
                  <span className="flex items-center gap-1 truncate max-w-[210px]">
                    <MapPin className="w-3.5 h-3.5 text-[#991B1B] dark:text-[#F87171] shrink-0" />
                    <span className="truncate">{monument.currentAddress}</span>
                  </span>
                  <span className="text-[#991B1B] dark:text-[#F87171] font-semibold group-hover:underline shrink-0">
                    Xem chi tiết →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredMonuments.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-[#1F1C18] rounded-lg border border-[#E0D8CB] dark:border-[#363029]">
            <p className="text-sm text-[#78716C] dark:text-[#A89F91] mb-3">
              Không tìm thấy di tích nào phù hợp với từ khóa "{searchQuery}".
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 text-xs font-semibold rounded bg-[#991B1B] text-white hover:bg-[#B91C1C] transition-colors"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
