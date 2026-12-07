import React from 'react';
import { Monument } from '../types';
import { MapPin, ArrowRight, Volume2 } from 'lucide-react';

interface HeroSectionProps {
  leadMonument: Monument;
  onExploreGallery: () => void;
  onSelectMonument: (monument: Monument) => void;
  onOpenAudio: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  leadMonument,
  onExploreGallery,
  onSelectMonument,
  onOpenAudio,
}) => {
  return (
    <section className="relative pt-8 pb-14 lg:pt-12 lg:pb-18 bg-[#FBF9F5] dark:bg-[#141210] border-b border-[#E5DFD5] dark:border-[#302A24] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Kicker */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#A89F91] mb-3 font-sans">
          <span className="text-[#991B1B] dark:text-[#F87171] font-bold tracking-wider uppercase">
            "Lời kêu gọi toàn quốc kháng chiến" của Chủ tịch Hồ Chí Minh vĩ đại
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">19/12/1946 — 17/02/1947</span>
        </div>

        {/* Hero Title, Sapo & Content */}
        <div className="max-w-5xl mb-8">
          <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-editorial font-bold uppercase text-[#1C1917] dark:text-[#F5F0E6] tracking-tight leading-[1.15] mb-4 text-balance">
            KÝ ỨC HÀ NỘI MÙA ĐÔNG NĂM 1946
          </h1>

          {/* Sapo */}
          <p className="font-news font-semibold text-base sm:text-lg text-[#1C1917] dark:text-[#F5F0E6] leading-relaxed max-w-4xl pl-4 border-l-4 border-[#991B1B] dark:border-[#EF4444] mb-4">
            Đêm 19/12/1946, phát đại bác lệnh từ Pháo đài Láng vang lên mở đầu 60 ngày đêm khói lửa bảo vệ Thủ đô. Sau gần tám thập kỷ, những địa danh từ Vạn Phúc, Yên Phụ đến khu phố cổ Hàng Bạc, Chợ Đồng Xuân vẫn nguyên vẹn giá trị như những chứng tích bất khuất về ý chí "Quyết tử để Tổ quốc quyết sinh" của quân và dân Hà Nội.
          </p>

          <div className="text-sm font-sans font-semibold text-[#991B1B] dark:text-[#F87171] mb-4">
            <span>Tác giả: Bùi Diễm</span>
          </div>

          <p className="font-news text-base text-[#44403C] dark:text-[#D6CFC4] leading-relaxed max-w-4xl">
            Từ căn phòng gác xép làng lụa Vạn Phúc, tiếng búa phá máy Yên Phụ đến phát đại bác lệnh 20h03 của Pháo đài Láng và những chiến hào ngầm trên phố Hàng Bạc — mỗi di tích hôm nay đều lưu giữ một lát cắt bi tráng của mùa đông lịch sử năm 1946.
          </p>
        </div>

        {/* 2-Column Split: Featured Visual + Narrative Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
          {/* Main Visual Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div
              onClick={() => onSelectMonument(leadMonument)}
              className="group relative cursor-pointer overflow-hidden rounded-lg bg-white dark:bg-[#1F1C18] border border-[#DDD4C5] dark:border-[#363029] aspect-[16/9] shadow-md hover:shadow-xl transition-all"
            >
              <img
                src={leadMonument.image}
                alt={leadMonument.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
                <div className="flex items-center gap-2 text-xs text-[#F5EDE2] mb-1.5 font-sans">
                  <span className="uppercase text-[#FBBF24] tracking-wider font-bold">
                    {leadMonument.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#F87171]" />
                    {leadMonument.currentAddress}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-editorial font-bold text-white group-hover:text-[#FDE047] transition-colors">
                  {leadMonument.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#E7DFD5] line-clamp-2 mt-1 font-news">
                  {leadMonument.subtitle}
                </p>
              </div>

              {/* Top View Affordance */}
              <div className="absolute top-3 right-3 bg-white/90 dark:bg-[#1A1714]/90 backdrop-blur-sm px-2.5 py-1 rounded text-xs text-[#1C1917] dark:text-[#F5F0E6] font-medium border border-black/10 dark:border-white/10 shadow-xs">
                Xem tư liệu chi tiết →
              </div>
            </div>

            <p className="text-xs text-[#78716C] dark:text-[#A89F91] italic mt-2.5 font-news">
              {leadMonument.imageCaption}
            </p>
          </div>

          {/* Narrative Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white dark:bg-[#1F1C18] border border-[#E0D8CB] dark:border-[#363029] rounded-lg p-6 sm:p-7 shadow-xs transition-colors">
            <div className="space-y-4">
              <div className="text-xs font-sans uppercase tracking-widest text-[#991B1B] dark:text-[#F87171] font-bold">
                Khúc tráng ca 60 ngày đêm
              </div>
              <h2 className="text-xl sm:text-2xl font-editorial font-bold text-[#1C1917] dark:text-[#F5F0E6] leading-snug">
                "Thà hy sinh tất cả, chứ nhất định không chịu mất nước!"
              </h2>
              <div className="text-sm sm:text-base font-news text-[#44403C] dark:text-[#D6CFC4] space-y-3 leading-relaxed">
                <p>
                  Đúng 20h03 tối ngày 19 tháng 12 năm 1946, hiệu lệnh phát hỏa lịch sử nổ ra. Quân và dân Hà Nội bước vào cuộc chiến đấu không cân sức với trang thiết bị thô sơ nhưng ý chí kiên định sắt đá.
                </p>
                <p>
                  Suốt 60 ngày đêm trong lòng thành phố, các chiến sĩ Vệ quốc đoàn và tự vệ Thủ đô đã kìm chân đội quân viễn chinh Pháp, đánh tiêu hao sinh lực địch, tạo điều kiện thuận lợi cho các cơ quan đầu não Trung ương rút an toàn lên Chiến khu Việt Bắc trường kỳ kháng chiến.
                </p>
              </div>

              {/* Quote highlight */}
              <div className="pt-3 border-t border-[#EAE2D5] dark:border-[#363029]">
                <blockquote className="font-editorial italic text-sm sm:text-base text-[#1C1917] dark:text-[#F5F0E6] leading-relaxed">
                  "{leadMonument.quote?.text}"
                </blockquote>
                <p className="text-xs text-[#78716C] dark:text-[#A89F91] mt-1 font-sans">
                  — {leadMonument.quote?.author}
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-6 mt-6 border-t border-[#EAE2D5] dark:border-[#363029] flex flex-wrap items-center gap-3">
              <button
                onClick={onExploreGallery}
                className="flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#991B1B] hover:bg-[#B91C1C] rounded-md transition-all shadow-sm"
              >
                <span>Khám phá các di tích</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenAudio}
                className="flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F5F0E6] bg-[#F5F0E6] dark:bg-[#2A241E] hover:bg-[#EBE2D4] dark:hover:bg-[#362F28] border border-[#D5C9B7] dark:border-[#443C33] rounded-md transition-colors"
              >
                <Volume2 className="w-4 h-4 text-[#991B1B] dark:text-[#F87171]" />
                <span>Nghe Lời kêu gọi</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4-Column KPI / Historical Anchor Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[#E5DFD5] dark:border-[#302A24]">
          <div className="p-4 rounded-md bg-white dark:bg-[#1F1C18] border border-[#E0D8CB] dark:border-[#363029] shadow-2xs">
            <div className="text-2xl sm:text-3xl font-bold font-editorial text-[#1C1917] dark:text-[#F5F0E6] tabular-nums">
              60 Ngày Đêm
            </div>
            <div className="text-xs text-[#78716C] dark:text-[#A89F91] mt-1 font-sans">
              Giam chân giặc Pháp trong lòng Thủ đô
            </div>
          </div>

          <div className="p-4 rounded-md bg-white dark:bg-[#1F1C18] border border-[#E0D8CB] dark:border-[#363029] shadow-2xs">
            <div className="text-2xl sm:text-3xl font-bold font-editorial text-[#991B1B] dark:text-[#F87171] tabular-nums">
              20h03
            </div>
            <div className="text-xs text-[#78716C] dark:text-[#A89F91] mt-1 font-sans">
              Pháo đài Láng nổ phát đại bác lệnh 19/12
            </div>
          </div>

          <div className="p-4 rounded-md bg-white dark:bg-[#1F1C18] border border-[#E0D8CB] dark:border-[#363029] shadow-2xs">
            <div className="text-2xl sm:text-3xl font-bold font-editorial text-[#B45309] dark:text-[#FBBF24] tabular-nums">
              9 Di Tích
            </div>
            <div className="text-xs text-[#78716C] dark:text-[#A89F91] mt-1 font-sans">
              Địa danh lịch sử trọng yếu mùa đông 1946
            </div>
          </div>

          <div className="p-4 rounded-md bg-white dark:bg-[#1F1C18] border border-[#E0D8CB] dark:border-[#363029] shadow-2xs">
            <div className="text-2xl sm:text-3xl font-bold font-editorial text-[#15803D] dark:text-[#4ADE80] tabular-nums">
              1.200+
            </div>
            <div className="text-xs text-[#78716C] dark:text-[#A89F91] mt-1 font-sans">
              Chiến sĩ Trung đoàn Thủ đô vượt sông Hồng
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
