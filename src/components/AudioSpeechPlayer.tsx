import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, RotateCcw, Radio } from 'lucide-react';

interface AudioSpeechPlayerProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const HISTORIC_SPEECH_LOCAL_URL = './audio/loi-keu-goi-1946.mp3';
const HISTORIC_SPEECH_REMOTE_URL =
  'https://hochiminh.vn/upload/3000001/20251024/80250b729fe87e9e21faf396991bd1b702_HCM_DocLoiKeuGoiToanQuocKhangChien_.mp3';

// Exact verbatim spoken transcript of President Ho Chi Minh from the historic recording
export const HISTORIC_SPEECH_DATA = [
  { text: 'Hỡi đồng bào toàn quốc!', time: 0 },
  { text: 'Chúng ta muốn hoà bình, chúng ta đã nhân nhượng.', time: 3 },
  { text: 'Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta một lần nữa!', time: 7 },
  { text: 'Không!', time: 18 },
  { text: 'Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.', time: 20 },
  { text: 'Hỡi đồng bào! Chúng ta phải đứng lên!', time: 27 },
  { text: 'Bất kỳ đàn ông, đàn bà, bất kỳ người già, người trẻ, không chia tôn giáo, đảng phái, dân tộc. Hễ là người Việt Nam thì phải đứng lên đánh thực dân Pháp cứu Tổ quốc.', time: 32 },
  { text: 'Ai có súng thì dùng súng. Ai có gươm thì dùng gươm, không có gươm thì dùng cuốc, thuổng, gậy gộc. Ai cũng phải ra sức chống thực dân cứu nước.', time: 48 },
  { text: 'Hỡi anh em binh sĩ, tự vệ, dân quân!', time: 60 },
  { text: 'Giờ cứu quốc đã đến. Ta phải hy sinh đến giọt máu cuối cùng, để giữ gìn đất nước.', time: 65 },
  { text: 'Dù phải gian khổ kháng chiến, nhưng với một lòng kiên quyết hy sinh, thắng lợi nhất định về dân tộc ta!', time: 72 },
  { text: 'Việt Nam độc lập và thống nhất muôn năm!', time: 81 },
  { text: 'Kháng chiến thắng lợi muôn năm!', time: 85 },
];

export const AudioSpeechPlayer: React.FC<AudioSpeechPlayerProps> = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLineIndex, setActiveLineIndex] = useState<number>(-1);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [cannonFired, setCannonFired] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [durationSec, setDurationSec] = useState(89.8);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const transcriptContainerRef = useRef<HTMLDivElement | null>(null);

  // Synthesize Phao Dai Lang cannon blast using Web Audio API
  const playCannonSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();

      const bufferSize = ctx.sampleRate * 1.5;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + 1.2);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.7, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.3);

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(25, ctx.currentTime + 0.8);

      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(0.6, ctx.currentTime);
      oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.connect(oscGain);
      oscGain.connect(ctx.destination);

      noise.start();
      osc.start();
      noise.stop(ctx.currentTime + 1.3);
      osc.stop(ctx.currentTime + 0.8);

      setCannonFired(true);
      setTimeout(() => setCannonFired(false), 1300);
    } catch {
      // AudioContext not supported
    }
  };

  const syncLineForTime = (timeSec: number, totalSec: number) => {
    const referenceTotal = 89;
    const mappedSec = totalSec > 0 ? (timeSec / totalSec) * referenceTotal : timeSec;

    let targetIdx = 0;
    for (let i = 0; i < HISTORIC_SPEECH_DATA.length; i++) {
      if (mappedSec >= HISTORIC_SPEECH_DATA[i].time) {
        targetIdx = i;
      }
    }
    setActiveLineIndex(targetIdx);
  };

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    setAudioError(null);

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        audio.playbackRate = playbackRate;
        audio.muted = isMuted;
        await audio.play();
        setIsPlaying(true);
      } catch {
        setAudioError('Không thể phát tệp âm thanh. Vui lòng thử bấm lại nút phát.');
        setIsPlaying(false);
      }
    }
  };

  const handleRestart = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setCurrentTimeSec(0);
    setActiveLineIndex(0);
    setAudioError(null);
    try {
      audio.playbackRate = playbackRate;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleSeek = (newTime: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = newTime;
    setCurrentTimeSec(newTime);
    syncLineForTime(newTime, durationSec);
  };

  const handleJumpToTranscriptLine = async (lineTime: number) => {
    const audio = audioRef.current;
    if (!audio) return;

    const referenceTotal = 89;
    const targetSec = durationSec > 0 ? (lineTime / referenceTotal) * durationSec : lineTime;
    audio.currentTime = targetSec;
    setCurrentTimeSec(targetSec);
    syncLineForTime(targetSec, durationSec);
    setAudioError(null);

    try {
      audio.playbackRate = playbackRate;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleCycleRate = () => {
    const rates = [1, 1.15, 0.85];
    const nextRate = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    setPlaybackRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
    const whole = Math.floor(seconds);
    const mins = Math.floor(whole / 60);
    const secs = whole % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = durationSec > 0 ? Math.min(100, (currentTimeSec / durationSec) * 100) : 0;

  return (
    <section id="loi-keu-goi" className="py-14 bg-[#F5F1E9] dark:bg-[#1B1814] border-y border-[#E2D8C9] dark:border-[#302A24] transition-colors">
      <audio
        ref={audioRef}
        preload="auto"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDurationSec(d);
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime;
          const d = e.currentTarget.duration || durationSec;
          setCurrentTimeSec(t);
          if (Number.isFinite(d) && d > 0 && d !== durationSec) {
            setDurationSec(d);
          }
          if (!e.currentTarget.paused || t > 0) {
            syncLineForTime(t, d);
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          setActiveLineIndex(-1);
          setCurrentTimeSec(0);
        }}
        onError={() => {
          setIsPlaying(false);
          setAudioError('Không tải được bản ghi âm lịch sử. Vui lòng thử lại sau.');
        }}
      >
        <source src={HISTORIC_SPEECH_LOCAL_URL} type="audio/mpeg" />
        <source src={HISTORIC_SPEECH_REMOTE_URL} type="audio/mpeg" />
      </audio>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#B45309] dark:text-[#FBBF24] mb-1.5 font-bold">
              <Radio className="w-4 h-4 text-[#991B1B] dark:text-[#F87171]" />
              <span>Tư liệu lịch sử thiêng liêng</span>
              <span aria-hidden="true">·</span>
              <span>Bản ghi âm giọng đọc Chủ tịch Hồ Chí Minh</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-bold uppercase tracking-wide text-[#1C1917] dark:text-[#F5F0E6] leading-snug">
              "LỜI KÊU GỌI TOÀN QUỐC KHÁNG CHIẾN"
              <br />
              CỦA CHỦ TỊCH HỒ CHÍ MINH
            </h2>
            <p className="font-news text-base text-[#57534E] dark:text-[#C7BEB2] mt-3 max-w-3xl leading-relaxed">
              Được Chủ tịch Hồ Chí Minh khởi thảo tại làng lụa Vạn Phúc (nay thuộc phường Hà Đông) vào tháng 12/1946 và phát đi qua làn sóng Đài Tiếng nói Việt Nam từ hang Chùa Trầm (nay thuộc phường Chương Mỹ) rạng sáng ngày 20/12/1946. Lắng nghe bản ghi âm giọng đọc lịch sử của Người cùng toàn văn văn kiện bất hủ:
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-5">
            <button
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md transition-all shadow-md bg-[#991B1B] text-white hover:bg-[#B91C1C] cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current shrink-0" /> : <Play className="w-4 h-4 fill-current shrink-0" />}
              <span>
                {isPlaying
                  ? 'Tạm dừng'
                  : currentTimeSec > 0
                  ? 'Tiếp tục nghe'
                  : 'Lời kêu gọi Toàn quốc kháng chiến của Chủ tịch Hồ Chí Minh'}
              </span>
            </button>

            <button
              onClick={playCannonSound}
              title="Phát tiếng nổ hiệu lệnh Pháo đài Láng 20h03"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-[#44403C] dark:text-[#E5DFD5] bg-white dark:bg-[#24201B] hover:bg-[#EFEAE1] dark:hover:bg-[#322C25] border border-[#D5C9B7] dark:border-[#3E372F] rounded-md transition-colors shadow-sm cursor-pointer"
            >
              <span className={`w-2 h-2 rounded-full ${cannonFired ? 'bg-[#DC2626] scale-125' : 'bg-[#B45309] dark:bg-[#FBBF24]'}`}></span>
              <span>Tiếng pháo 20h03</span>
            </button>
          </div>
        </div>

        {/* Vintage Card Container */}
        <div className="bg-white dark:bg-[#1F1C18] border border-[#DDD4C5] dark:border-[#363029] rounded-xl p-6 sm:p-8 relative shadow-lg">
          {/* Top Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E8DFCF] dark:border-[#363029] text-xs text-[#78716C] dark:text-[#A89F91]">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full inline-block ${isPlaying ? 'bg-[#991B1B] dark:bg-[#EF4444] animate-pulse' : 'bg-[#991B1B] dark:bg-[#EF4444]'}`}></span>
              <span className="font-sans font-semibold text-[#44403C] dark:text-[#E5DFD5] uppercase tracking-wide">
                BẢN GHI ÂM LỊCH SỬ: CHỦ TỊCH HỒ CHÍ MINH ĐỌC LỜI KÊU GỌI
              </span>
            </div>
            <div className="flex items-center gap-4 font-mono tabular-nums text-xs">
              <span className="text-[#991B1B] dark:text-[#F87171] font-semibold">
                {formatTime(currentTimeSec)} / {formatTime(durationSec)}
              </span>
              <span>TỐC ĐỘ: {playbackRate}x</span>
            </div>
          </div>

          {/* Interactive Audio Scrubber */}
          <div className="mb-6">
            <div className="relative flex items-center gap-3">
              <button
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
                className="p-1.5 rounded bg-[#FAF7F2] dark:bg-[#2A241E] hover:bg-[#EFE9DE] dark:hover:bg-[#38312A] text-[#57534E] dark:text-[#D6CFC4] border border-[#E0D8CB] dark:border-[#3E372F] transition-colors"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-[#991B1B] dark:text-[#F87171]" /> : <Volume2 className="w-4 h-4 text-[#991B1B] dark:text-[#F87171]" />}
              </button>

              <div className="relative flex-1 h-2 bg-[#EFE9DE] dark:bg-[#322C25] rounded-full overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-full bg-[#991B1B] dark:bg-[#EF4444] transition-all duration-150"
                  style={{ width: `${progressPercent}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={durationSec || 89}
                  step={0.1}
                  value={currentTimeSec}
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  aria-label="Thanh tua bản ghi âm Lời kêu gọi toàn quốc kháng chiến"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            </div>
            {audioError && (
              <p className="text-xs text-[#991B1B] dark:text-[#F87171] mt-2 font-sans">{audioError}</p>
            )}
          </div>

          {/* Transcript Lines with Active Highlight */}
          <div ref={transcriptContainerRef} className="space-y-4 max-h-[380px] overflow-y-auto pr-3">
            {HISTORIC_SPEECH_DATA.map((item, idx) => {
              const isCurrent = activeLineIndex === idx;
              const isLead = idx === 0 || idx === 3 || idx === 4 || idx === 8 || idx >= 11;

              return (
                <p
                  key={idx}
                  onClick={() => handleJumpToTranscriptLine(item.time)}
                  title="Nhấn để nghe từ câu này"
                  className={`cursor-pointer transition-all duration-300 ${
                    isLead
                      ? 'font-editorial font-bold text-lg sm:text-xl'
                      : 'font-news text-base sm:text-lg leading-relaxed'
                  } ${
                    isCurrent
                      ? 'text-[#991B1B] dark:text-[#FCA5A5] font-semibold bg-[#FEF2F2] dark:bg-[#3B1818] px-3.5 py-1.5 rounded border-l-4 border-[#991B1B] dark:border-[#EF4444] shadow-xs translate-x-1'
                      : isLead
                      ? 'text-[#1C1917] dark:text-[#F5F0E6] hover:text-[#991B1B] dark:hover:text-[#F87171]'
                      : 'text-[#44403C] dark:text-[#C7BEB2] hover:text-[#1C1917] dark:hover:text-white'
                  }`}
                >
                  {item.text}
                </p>
              );
            })}
          </div>

          {/* Audio Controls Footer */}
          <div className="mt-6 pt-4 border-t border-[#EAE2D5] dark:border-[#363029] flex flex-wrap items-center justify-between gap-4 text-xs text-[#78716C] dark:text-[#A89F91]">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-[#1C1917] dark:text-[#F5F0E6]">Chủ tịch Hồ Chí Minh (1890 - 1969)</span>
              <span aria-hidden="true">·</span>
              <span className="italic">Giọng đọc tư liệu gốc & văn bản lịch sử chuẩn xác</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleCycleRate}
                className="px-2.5 py-1 rounded bg-[#F5F0E6] dark:bg-[#2A241E] hover:bg-[#EBE3D5] dark:hover:bg-[#38312A] text-[#44403C] dark:text-[#D6CFC4] transition-colors border border-[#DDD3C2] dark:border-[#443C33] font-mono tabular-nums"
              >
                Tốc độ: {playbackRate}x
              </button>
              {(isPlaying || currentTimeSec > 0) && (
                <button
                  onClick={handleRestart}
                  className="px-2.5 py-1 rounded bg-[#FEE2E2] dark:bg-[#3B1818] hover:bg-[#FECACA] dark:hover:bg-[#4F2020] text-[#991B1B] dark:text-[#FCA5A5] transition-colors border border-[#FCA5A5] dark:border-[#7F1D1D] flex items-center gap-1 font-medium"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Nghe lại từ đầu</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
