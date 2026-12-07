import React, { useState } from 'react';
import { Monument } from '../types';
import { MapPin, Compass, ZoomIn, ZoomOut } from 'lucide-react';

interface InteractiveMapProps {
  monuments: Monument[];
  onSelectMonument: (monument: Monument) => void;
  isDark?: boolean;
}

interface RegionalLabelPlacement {
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  textAnchor: 'start' | 'end';
  shortLabel: string;
  needsLeader?: boolean;
}

interface OldQuarterPlacement {
  x: number;
  y: number;
  boxX: number;
  boxY: number;
  boxW: number;
  label: string;
  address: string;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  monuments,
  onSelectMonument,
  isDark = false,
}) => {
  const [selectedPointId, setSelectedPointId] = useState<string>('van-phuc');
  const [mapViewMode, setMapViewMode] = useState<'regional' | 'old_quarter'>('regional');

  const selectedMonument = monuments.find((m) => m.id === selectedPointId) || monuments[0];

  // SVG Palette tailored for crisp contrast in both Light and Dark themes
  const svgColors = isDark
    ? {
        canvasBg: '#191613',
        gridStroke: '#2A241E',
        riverFill: '#1B3147',
        riverDash: '#3B648C',
        riverText: '#7FB2E0',
        nhueFill: '#1C2E27',
        nhueText: '#75A38C',
        lakeFill: '#1D354C',
        lakeStroke: '#416D96',
        lakeText: '#84B7E3',
        mountainFill: '#2E2822',
        mountainStroke: '#574C41',
        mountainText: '#B5ABA0',
        bridgeStroke: '#F59E0B',
        bridgeText: '#FBBF24',
        citadelFill: '#2C2620',
        citadelStroke: '#5C5246',
        citadelText: '#D6CFC4',
        lk1Fill: '#451A1A',
        lk1Stroke: '#F87171',
        lk1Text: '#FCA5A5',
        streetStroke: '#3D352D',
        streetText: '#B5ABA0',
        tacticalRed: '#F87171',
        tacticalAmber: '#FBBF24',
        leaderDefault: '#6B6155',
        leaderSelected: '#F87171',
        pinDefault: '#F59E0B',
        pinSelected: '#EF4444',
        pinStroke: '#191613',
        badgeBg: '#24201B',
        badgeBgSelected: '#3B1818',
        badgeBorder: '#443C33',
        badgeBorderSelected: '#F87171',
        labelText: '#F5F0E6',
        labelTextSelected: '#FCA5A5',
        addressText: '#B5ABA0',
      }
    : {
        canvasBg: '#F7F4EE',
        gridStroke: '#E6DFD3',
        riverFill: '#D3E2EE',
        riverDash: '#9DB9D0',
        riverText: '#5D7D9C',
        nhueFill: '#DCE6E0',
        nhueText: '#7D9687',
        lakeFill: '#DBE7F2',
        lakeStroke: '#AEC8DE',
        lakeText: '#5B7B99',
        mountainFill: '#DED8CE',
        mountainStroke: '#BCB3A4',
        mountainText: '#78716C',
        bridgeStroke: '#854D0E',
        bridgeText: '#854D0E',
        citadelFill: '#E7DFD5',
        citadelStroke: '#A89E90',
        citadelText: '#57534E',
        lk1Fill: '#FEE2E2',
        lk1Stroke: '#EF4444',
        lk1Text: '#B91C1C',
        streetStroke: '#D3C9BC',
        streetText: '#57534E',
        tacticalRed: '#DC2626',
        tacticalAmber: '#B45309',
        leaderDefault: '#B8AC9C',
        leaderSelected: '#991B1B',
        pinDefault: '#B45309',
        pinSelected: '#991B1B',
        pinStroke: '#FFFFFF',
        badgeBg: '#FFFFFF',
        badgeBgSelected: '#FEF2F2',
        badgeBorder: '#E0D8CB',
        badgeBorderSelected: '#991B1B',
        labelText: '#1C1917',
        labelTextSelected: '#991B1B',
        addressText: '#57534E',
      };

  // Regional view: pins stay at accurate geography, labels are placed with explicit non-overlapping positions & leader lines
  const regionalPoints: Record<string, RegionalLabelPlacement> = {
    'chua-tram': {
      x: 115,
      y: 555,
      labelX: 132,
      labelY: 560,
      textAnchor: 'start',
      shortLabel: 'Hang Chùa Trầm (P. Chương Mỹ)',
    },
    'van-phuc': {
      x: 265,
      y: 465,
      labelX: 282,
      labelY: 470,
      textAnchor: 'start',
      shortLabel: 'Nhà lưu niệm Vạn Phúc (P. Hà Đông)',
    },
    'phao-dai-lang': {
      x: 410,
      y: 355,
      labelX: 394,
      labelY: 359,
      textAnchor: 'end',
      shortLabel: 'Pháo đài Láng (P. Láng)',
    },
    'nha-may-dien-yen-phu': {
      x: 565,
      y: 162,
      labelX: 548,
      labelY: 166,
      textAnchor: 'end',
      shortLabel: 'Phù điêu Nhà máy điện Yên Phụ',
    },
    // Cluster in central Hanoi (Hoan Kiem & Cua Nam) -> clean stacked callouts on the right bank with leader lines
    'dong-xuan': {
      x: 598,
      y: 238,
      labelX: 678,
      labelY: 215,
      textAnchor: 'start',
      shortLabel: 'Chợ Đồng Xuân & Phù điêu 1946',
      needsLeader: true,
    },
    'nha-86-hang-bac': {
      x: 615,
      y: 262,
      labelX: 678,
      labelY: 257,
      textAnchor: 'start',
      shortLabel: 'Nhà số 86 Hàng Bạc',
      needsLeader: true,
    },
    'rap-chuong-vang': {
      x: 606,
      y: 274,
      labelX: 678,
      labelY: 299,
      textAnchor: 'start',
      shortLabel: 'Rạp Chuông Vàng (72 Hàng Bạc)',
      needsLeader: true,
    },
    'rap-hong-ha': {
      x: 582,
      y: 268,
      labelX: 678,
      labelY: 341,
      textAnchor: 'start',
      shortLabel: 'Rạp Hồng Hà (51 Đường Thành)',
      needsLeader: true,
    },
    'truong-trung-vuong': {
      x: 605,
      y: 345,
      labelX: 678,
      labelY: 383,
      textAnchor: 'start',
      shortLabel: 'Trường Trưng Vương (P. Cửa Nam)',
      needsLeader: true,
    },
  };

  // Old Quarter / Cua Nam zoomed view: exact street geography with separated callout boxes
  const oldQuarterPoints: Record<string, OldQuarterPlacement> = {
    'dong-xuan': {
      x: 425,
      y: 135,
      boxX: 448,
      boxY: 112,
      boxW: 215,
      label: 'Chợ Đồng Xuân & Phù điêu 1946',
      address: 'Hàng Chiếu - Đồng Xuân (P. Hoàn Kiếm)',
    },
    'rap-hong-ha': {
      x: 245,
      y: 275,
      boxX: 24,
      boxY: 256,
      boxW: 204,
      label: 'Khu vực Rạp Hồng Hà',
      address: '51 Đường Thành (P. Hoàn Kiếm)',
    },
    'nha-86-hang-bac': {
      x: 540,
      y: 285,
      boxX: 562,
      boxY: 222,
      boxW: 205,
      label: 'Nhà số 86 Hàng Bạc',
      address: 'Sở Chỉ huy Liên khu 1 (P. Hoàn Kiếm)',
    },
    'rap-chuong-vang': {
      x: 465,
      y: 292,
      boxX: 262,
      boxY: 348,
      boxW: 205,
      label: 'Rạp Chuông Vàng (72 Hàng Bạc)',
      address: 'Trạm cứu thương (P. Hoàn Kiếm)',
    },
    'truong-trung-vuong': {
      x: 495,
      y: 565,
      boxX: 520,
      boxY: 546,
      boxW: 215,
      label: 'Trường THCS Trưng Vương',
      address: '26 Hàng Bài (nay thuộc P. Cửa Nam)',
    },
  };

  return (
    <section id="map" className="py-16 bg-[#FBF9F5] dark:bg-[#141210] border-b border-[#E5DFD5] dark:border-[#302A24] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#B45309] dark:text-[#FBBF24] mb-1.5 font-bold">
              <Compass className="w-4 h-4 text-[#991B1B] dark:text-[#F87171]" />
              <span>Sa bàn tọa độ chuẩn xác lịch sử</span>
              <span aria-hidden="true">·</span>
              <span>Hà Nội mùa đông 1946</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-bold uppercase tracking-wide text-[#1C1917] dark:text-[#F5F0E6]">
              BẢN ĐỒ CÁC DI TÍCH TOÀN QUỐC KHÁNG CHIẾN
            </h2>
            <p className="font-news text-base text-[#57534E] dark:text-[#C7BEB2] mt-2 max-w-2xl">
              Tọa độ địa lý chuẩn xác của các địa danh lịch sử trên bản đồ Hà Nội: từ phường Chương Mỹ, phường Hà Đông, phường Láng, phường Hồng Hà đến trung tâm chiến hào phường Hoàn Kiếm và phường Cửa Nam.
            </p>
          </div>

          {/* Map Controls */}
          <div className="flex items-center gap-2 p-1 bg-[#EFE9DF] dark:bg-[#24201B] rounded-lg border border-[#DDD3C4] dark:border-[#3B342D] shrink-0">
            <button
              onClick={() => setMapViewMode('regional')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                mapViewMode === 'regional'
                  ? 'bg-white dark:bg-[#38312A] text-[#991B1B] dark:text-[#F87171] font-semibold shadow-xs'
                  : 'text-[#57534E] dark:text-[#B5ABA0] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              Toàn cảnh Thủ đô
            </button>
            <button
              onClick={() => setMapViewMode('old_quarter')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                mapViewMode === 'old_quarter'
                  ? 'bg-white dark:bg-[#38312A] text-[#991B1B] dark:text-[#F87171] font-semibold shadow-xs'
                  : 'text-[#57534E] dark:text-[#B5ABA0] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              Cận cảnh Liên khu 1
            </button>
          </div>
        </div>

        {/* Map Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Illustrated Map Canvas (8 Cols) */}
          <div className="lg:col-span-8 bg-white dark:bg-[#1F1C18] border border-[#DDD3C4] dark:border-[#363029] rounded-xl p-4 sm:p-6 shadow-sm relative overflow-hidden">
            {/* Map Header Info */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#EFE9DF] dark:border-[#302A24] text-xs text-[#78716C] dark:text-[#A89F91]">
              <div className="flex items-center gap-2">
                <span className="font-sans font-bold text-[#991B1B] dark:text-[#F87171] uppercase tracking-wide">
                  {mapViewMode === 'regional'
                    ? 'BẢN ĐỒ TOÀN CẢNH: CHƯƠNG MỸ — HÀ ĐÔNG — LÁNG — HỒNG HÀ — HOÀN KIẾM — CỬA NAM'
                    : 'CHI TIẾT CHIẾN HÀO LIÊN KHU 1: HÀNG BẠC — ĐỒNG XUÂN — ĐƯỜNG THÀNH — HÀNG BÀI'}
                </span>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-sans">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#991B1B] dark:bg-[#EF4444] inline-block"></span> Di tích
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3.5 h-0.5 bg-[#B45309] dark:bg-[#FBBF24] inline-block"></span> Tuyến hiệp đồng
                </span>
              </div>
            </div>

            {/* SVG Tactical Map */}
            <div
              className="relative w-full aspect-[4/3] rounded-lg border border-[#E0D8CB] dark:border-[#363029] overflow-hidden select-none"
              style={{ backgroundColor: svgColors.canvasBg }}
            >
              <svg viewBox="0 0 880 640" className="w-full h-full" aria-label="Bản đồ di tích 1946">
                <defs>
                  <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke={svgColors.gridStroke} strokeWidth="0.8" />
                  </pattern>
                  <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill={svgColors.tacticalRed} />
                  </marker>
                </defs>

                <rect width="880" height="640" fill="url(#mapGrid)" />

                {mapViewMode === 'regional' ? (
                  /* ================= REGIONAL MAP VIEW ================= */
                  <g>
                    {/* Sông Hồng */}
                    <path
                      d="M 550 0 Q 655 110 640 220 T 720 420 T 820 640"
                      fill="none"
                      stroke={svgColors.riverFill}
                      strokeWidth="44"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 550 0 Q 655 110 640 220 T 720 420 T 820 640"
                      fill="none"
                      stroke={svgColors.riverDash}
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <text x="645" y="70" fill={svgColors.riverText} fontSize="11" fontFamily="Lora, Georgia, serif" fontStyle="italic" letterSpacing="2">
                      SÔNG HỒNG
                    </text>

                    {/* Sông Nhuệ */}
                    <path
                      d="M 210 300 Q 250 420 250 530 T 260 640"
                      fill="none"
                      stroke={svgColors.nhueFill}
                      strokeWidth="14"
                    />
                    <text x="266" y="610" fill={svgColors.nhueText} fontSize="10" fontFamily="Lora, Georgia, serif" fontStyle="italic">
                      Sông Nhuệ
                    </text>

                    {/* Dãy núi Tử Trầm */}
                    <path
                      d="M 70 615 Q 100 565 130 595 T 165 570 T 195 615 Z"
                      fill={svgColors.mountainFill}
                      stroke={svgColors.mountainStroke}
                      strokeWidth="1.5"
                    />
                    <text x="65" y="630" fill={svgColors.mountainText} fontSize="10" fontFamily="Be Vietnam Pro, sans-serif" fontWeight="600">
                      Núi Tử Trầm (P. Chương Mỹ)
                    </text>

                    {/* Hồ Tây */}
                    <path
                      d="M 465 105 Q 525 70 550 125 T 505 185 T 445 145 Z"
                      fill={svgColors.lakeFill}
                      stroke={svgColors.lakeStroke}
                      strokeWidth="1.5"
                    />
                    <text x="480" y="138" fill={svgColors.lakeText} fontSize="11" fontFamily="Be Vietnam Pro, sans-serif" fontWeight="600">
                      Hồ Tây
                    </text>

                    {/* Hồ Hoàn Kiếm */}
                    <path
                      d="M 605 305 Q 615 296 620 310 T 613 328 T 603 317 Z"
                      fill={svgColors.lakeFill}
                      stroke={svgColors.lakeStroke}
                      strokeWidth="1.5"
                    />
                    <text x="560" y="324" fill={svgColors.lakeText} fontSize="9.5" fontFamily="Be Vietnam Pro, sans-serif" fontWeight="600">
                      Hồ Gươm
                    </text>

                    {/* Cầu Long Biên */}
                    <line x1="600" y1="185" x2="685" y2="200" stroke={svgColors.bridgeStroke} strokeWidth="3" strokeDasharray="4 2" />
                    <text x="645" y="176" fill={svgColors.bridgeText} fontSize="9.5" fontFamily="Be Vietnam Pro, sans-serif" fontWeight="700">
                      Cầu Long Biên
                    </text>

                    {/* Thành Hà Nội */}
                    <rect x="495" y="230" width="58" height="50" fill={svgColors.citadelFill} stroke={svgColors.citadelStroke} strokeWidth="1" rx="4" />
                    <text x="524" y="258" textAnchor="middle" fill={svgColors.citadelText} fontSize="9" fontFamily="Be Vietnam Pro, sans-serif" fontWeight="600">
                      Thành
                    </text>
                    <text x="524" y="270" textAnchor="middle" fill={svgColors.citadelText} fontSize="9" fontFamily="Be Vietnam Pro, sans-serif" fontWeight="600">
                      Hà Nội
                    </text>

                    {/* Khu vực Liên khu 1 */}
                    <rect
                      x="572"
                      y="222"
                      width="62"
                      height="70"
                      fill={svgColors.lk1Fill}
                      fillOpacity={isDark ? '0.55' : '0.45'}
                      stroke={svgColors.lk1Stroke}
                      strokeWidth="1.2"
                      strokeDasharray="4 2"
                      rx="5"
                    />
                    <text x="572" y="214" fill={svgColors.lk1Text} fontSize="9" fontWeight="700" fontFamily="Be Vietnam Pro, sans-serif">
                      LIÊN KHU 1
                    </text>

                    {/* Tactical Lines */}
                    <g>
                      {/* Pháo đài Láng -> Thành Hà Nội */}
                      <path
                        d="M 410 355 Q 455 295 505 268"
                        fill="none"
                        stroke={svgColors.tacticalRed}
                        strokeWidth="2.2"
                        strokeDasharray="5 3"
                        markerEnd="url(#arrow)"
                      />
                      <text x="415" y="295" fill={svgColors.tacticalRed} fontSize="9.5" fontFamily="Be Vietnam Pro, sans-serif" fontWeight="700">
                        Đạn pháo 20h03
                      </text>

                      {/* Vạn Phúc -> Chùa Trầm */}
                      <path
                        d="M 265 465 Q 190 500 128 545"
                        fill="none"
                        stroke={svgColors.tacticalAmber}
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />
                      <text x="145" y="492" fill={svgColors.tacticalAmber} fontSize="9.5" fontFamily="Be Vietnam Pro, sans-serif" fontWeight="600">
                        Chuyển Lời kêu gọi
                      </text>
                    </g>

                    {/* Monument Markers & Non-overlapping Labels */}
                    {monuments.map((m) => {
                      const pt = regionalPoints[m.id];
                      if (!pt) return null;
                      const isSelected = selectedPointId === m.id;

                      return (
                        <g
                          key={m.id}
                          onClick={() => setSelectedPointId(m.id)}
                          className="cursor-pointer"
                        >
                          {/* Leader line if dense central cluster */}
                          {pt.needsLeader && (
                            <polyline
                              points={`${pt.x},${pt.y} ${pt.labelX - 18},${pt.labelY} ${pt.labelX - 4},${pt.labelY}`}
                              fill="none"
                              stroke={isSelected ? svgColors.leaderSelected : svgColors.leaderDefault}
                              strokeWidth={isSelected ? 1.8 : 1}
                              strokeDasharray={isSelected ? undefined : '2 2'}
                            />
                          )}

                          {isSelected && (
                            <circle cx={pt.x} cy={pt.y} r="14" fill="none" stroke={svgColors.tacticalRed} strokeWidth="2" opacity="0.85" />
                          )}
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isSelected ? 8 : 5.5}
                            fill={isSelected ? svgColors.pinSelected : svgColors.pinDefault}
                            stroke={svgColors.pinStroke}
                            strokeWidth="2"
                          />

                          {/* Label badge for crisp legibility */}
                          {pt.needsLeader ? (
                            <g>
                              <rect
                                x={pt.labelX - 4}
                                y={pt.labelY - 12}
                                width="194"
                                height="24"
                                rx="4"
                                fill={isSelected ? svgColors.badgeBgSelected : svgColors.badgeBg}
                                stroke={isSelected ? svgColors.badgeBorderSelected : svgColors.badgeBorder}
                                strokeWidth={isSelected ? 1.5 : 1}
                              />
                              <text
                                x={pt.labelX + 4}
                                y={pt.labelY + 4}
                                textAnchor="start"
                                fill={isSelected ? svgColors.labelTextSelected : svgColors.labelText}
                                fontSize="10"
                                fontWeight={isSelected ? '700' : '600'}
                                fontFamily="Be Vietnam Pro, sans-serif"
                              >
                                {pt.shortLabel}
                              </text>
                            </g>
                          ) : (
                            <text
                              x={pt.labelX}
                              y={pt.labelY}
                              textAnchor={pt.textAnchor}
                              fill={isSelected ? svgColors.labelTextSelected : svgColors.labelText}
                              fontSize={isSelected ? 11.5 : 10.5}
                              fontWeight={isSelected ? '700' : '600'}
                              fontFamily="Be Vietnam Pro, sans-serif"
                            >
                              {pt.shortLabel}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </g>
                ) : (
                  /* ================= OLD QUARTER (LIÊN KHU 1 & CỬA NAM) CLOSE-UP VIEW ================= */
                  <g>
                    {/* Sông Hồng ven bờ Đông */}
                    <path
                      d="M 770 0 Q 810 220 795 440 T 850 640"
                      fill="none"
                      stroke={svgColors.riverFill}
                      strokeWidth="80"
                      strokeLinecap="round"
                    />
                    <text x="795" y="340" fill={svgColors.riverText} fontSize="12" fontFamily="Lora, Georgia, serif" fontStyle="italic" letterSpacing="3">
                      SÔNG HỒNG
                    </text>

                    {/* Cầu Long Biên */}
                    <line x1="590" y1="88" x2="775" y2="112" stroke={svgColors.bridgeStroke} strokeWidth="4.5" strokeDasharray="6 3" />
                    <text x="610" y="76" fill={svgColors.bridgeText} fontSize="10.5" fontWeight="700" fontFamily="Be Vietnam Pro, sans-serif">
                      Đầu Cầu Long Biên
                    </text>

                    {/* Hồ Hoàn Kiếm (Hồ Gươm) */}
                    <path
                      d="M 455 415 Q 505 390 520 445 T 485 510 T 445 460 Z"
                      fill={svgColors.lakeFill}
                      stroke={svgColors.lakeStroke}
                      strokeWidth="2"
                    />
                    <text x="483" y="458" textAnchor="middle" fill={svgColors.lakeText} fontSize="11" fontWeight="700" fontFamily="Be Vietnam Pro, sans-serif">
                      HỒ GƯƠM
                    </text>

                    {/* Phố Hàng Chiếu */}
                    <line x1="250" y1="175" x2="660" y2="175" stroke={svgColors.streetStroke} strokeWidth="4" />
                    <text x="270" y="167" fill={svgColors.streetText} fontSize="9.5" fontFamily="Be Vietnam Pro, sans-serif" fontWeight="600">
                      Phố Hàng Chiếu
                    </text>

                    {/* Phố Hàng Bạc */}
                    <line x1="360" y1="292" x2="660" y2="292" stroke={svgColors.streetStroke} strokeWidth="5" />
                    <text x="362" y="282" fill={svgColors.streetText} fontSize="10" fontWeight="700" fontFamily="Be Vietnam Pro, sans-serif">
                      Phố Hàng Bạc
                    </text>

                    {/* Phố Đường Thành */}
                    <line x1="245" y1="175" x2="245" y2="410" stroke={svgColors.streetStroke} strokeWidth="5" />
                    <text x="255" y="395" fill={svgColors.streetText} fontSize="10" fontWeight="700" fontFamily="Be Vietnam Pro, sans-serif">
                      Phố Đường Thành
                    </text>

                    {/* Phố Hàng Bài */}
                    <line x1="495" y1="510" x2="495" y2="635" stroke={svgColors.streetStroke} strokeWidth="5" />
                    <text x="415" y="615" fill={svgColors.streetText} fontSize="10" fontWeight="700" fontFamily="Be Vietnam Pro, sans-serif">
                      Phố Hàng Bài
                    </text>

                    {/* Tuyến đục tường xuyên nhà */}
                    <path
                      d="M 425 148 L 425 225 L 540 225 L 540 278"
                      fill="none"
                      stroke={svgColors.tacticalRed}
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                    <text x="315" y="218" fill={svgColors.tacticalRed} fontSize="9.5" fontStyle="italic" fontFamily="Be Vietnam Pro, sans-serif" fontWeight="600">
                      Tuyến đục tường xuyên nhà
                    </text>

                    {/* Monument Markers with Dedicated Non-Overlapping Boxes */}
                    {Object.entries(oldQuarterPoints).map(([id, pt]) => {
                      const m = monuments.find((item) => item.id === id);
                      if (!m) return null;
                      const isSelected = selectedPointId === id;
                      const boxCenterY = pt.boxY + 19;
                      const leaderTargetX = pt.boxX > pt.x ? pt.boxX : pt.boxX + pt.boxW;

                      return (
                        <g
                          key={id}
                          onClick={() => setSelectedPointId(id)}
                          className="cursor-pointer"
                        >
                          {/* Connector line */}
                          <line
                            x1={pt.x}
                            y1={pt.y}
                            x2={leaderTargetX}
                            y2={boxCenterY}
                            stroke={isSelected ? svgColors.leaderSelected : svgColors.leaderDefault}
                            strokeWidth={isSelected ? 1.8 : 1.2}
                          />

                          {isSelected && (
                            <circle cx={pt.x} cy={pt.y} r="16" fill="none" stroke={svgColors.leaderSelected} strokeWidth="2.5" />
                          )}
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isSelected ? 9.5 : 7}
                            fill={isSelected ? svgColors.pinSelected : svgColors.pinDefault}
                            stroke={svgColors.pinStroke}
                            strokeWidth="2.5"
                          />

                          {/* Label Card */}
                          <rect
                            x={pt.boxX}
                            y={pt.boxY}
                            width={pt.boxW}
                            height="38"
                            fill={isSelected ? svgColors.badgeBgSelected : svgColors.badgeBg}
                            stroke={isSelected ? svgColors.badgeBorderSelected : svgColors.badgeBorder}
                            strokeWidth={isSelected ? 1.8 : 1.2}
                            rx="5"
                          />
                          <text
                            x={pt.boxX + 10}
                            y={pt.boxY + 15}
                            fill={isSelected ? svgColors.labelTextSelected : svgColors.labelText}
                            fontSize="10.5"
                            fontWeight="700"
                            fontFamily="Be Vietnam Pro, sans-serif"
                          >
                            {pt.label}
                          </text>
                          <text
                            x={pt.boxX + 10}
                            y={pt.boxY + 29}
                            fill={svgColors.addressText}
                            fontSize="8.8"
                            fontFamily="Be Vietnam Pro, sans-serif"
                          >
                            {pt.address}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}
              </svg>
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#78716C] dark:text-[#A89F91]">
              <span>* Nhấp vào các điểm tròn đỏ hoặc thẻ tên để xem thông tin chi tiết di tích</span>
              <button
                onClick={() => setMapViewMode(mapViewMode === 'regional' ? 'old_quarter' : 'regional')}
                className="text-[#991B1B] dark:text-[#F87171] font-semibold hover:underline flex items-center gap-1"
              >
                {mapViewMode === 'regional' ? (
                  <>
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Phóng to Liên khu 1</span>
                  </>
                ) : (
                  <>
                    <ZoomOut className="w-3.5 h-3.5" />
                    <span>Xem toàn cảnh Thủ đô</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Monument Inspector Sidebar (4 Cols) */}
          <div className="lg:col-span-4 bg-white dark:bg-[#1F1C18] border border-[#DDD3C4] dark:border-[#363029] rounded-xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-sans uppercase text-[#991B1B] dark:text-[#F87171] font-bold mb-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>{selectedMonument.categoryLabel}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-editorial font-bold text-[#1C1917] dark:text-[#F5F0E6] mb-2 leading-snug">
                {selectedMonument.title}
              </h3>
              <p className="font-news text-sm text-[#57534E] dark:text-[#C7BEB2] italic mb-4">
                {selectedMonument.subtitle}
              </p>

              <div className="aspect-[16/10] rounded-md overflow-hidden border border-[#E0D8CB] dark:border-[#363029] mb-4 bg-[#F2ECE1] dark:bg-[#28231E]">
                <img
                  src={selectedMonument.image}
                  alt={selectedMonument.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2 text-xs text-[#57534E] dark:text-[#C7BEB2] mb-4 pb-4 border-b border-[#EFE9DF] dark:border-[#302A24]">
                <div>
                  <strong className="text-[#1C1917] dark:text-[#F5F0E6] block">Địa chỉ hiện nay:</strong>
                  <span>{selectedMonument.currentAddress}</span>
                </div>
                <div>
                  <strong className="text-[#1C1917] dark:text-[#F5F0E6] block">Địa danh lịch sử 1946:</strong>
                  <span>{selectedMonument.historicalAddress}</span>
                </div>
                <div>
                  <strong className="text-[#1C1917] dark:text-[#F5F0E6] block">Thời khắc ghi dấu:</strong>
                  <span className="text-[#991B1B] dark:text-[#F87171] font-medium">{selectedMonument.highlightDate}</span>
                </div>
              </div>

              <p className="text-xs font-news text-[#44403C] dark:text-[#D6CFC4] leading-relaxed line-clamp-3">
                {selectedMonument.significance}
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-[#EFE9DF] dark:border-[#302A24]">
              <button
                onClick={() => onSelectMonument(selectedMonument)}
                className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#991B1B] hover:bg-[#B91C1C] rounded-md transition-all shadow-xs flex items-center justify-center gap-2"
              >
                <span>Xem hồ sơ & tư liệu đầy đủ</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
