import React, { useState } from 'react';
import { QuizQuestion, Monument } from '../types';
import { HelpCircle, Award, CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';

interface HistoricalQuizProps {
  questions: QuizQuestion[];
  allMonuments: Monument[];
  onSelectMonumentById: (id: string) => void;
}

function shuffleQuizOptions(questions: QuizQuestion[]): QuizQuestion[] {
  return questions.map((q) => {
    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    // Fisher-Yates shuffle
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    const newCorrectIndex = indexed.findIndex((item) => item.isCorrect);
    return {
      ...q,
      options: indexed.map((item) => item.text),
      correctIndex: newCorrectIndex,
    };
  });
}

export const HistoricalQuiz: React.FC<HistoricalQuizProps> = ({
  questions,
  onSelectMonumentById,
}) => {
  const [shuffledQuestions, setShuffledQuestions] = useState<QuizQuestion[]>(() =>
    shuffleQuizOptions(questions)
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const question = shuffledQuestions[currentQuestionIndex];
  const selectedOption = selectedAnswers[question.id];
  const hasAnsweredCurrent = selectedOption !== undefined;

  const handleSelectOption = (index: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({ ...prev, [question.id]: index }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setShuffledQuestions(shuffleQuizOptions(questions));
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setIsCompleted(false);
  };

  const score = shuffledQuestions.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  return (
    <section id="quiz" className="py-16 bg-[#FBF9F5] dark:bg-[#141210] border-b border-[#E5DFD5] dark:border-[#302A24] transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#B45309] dark:text-[#FBBF24] mb-1.5 font-bold">
            <HelpCircle className="w-4 h-4 text-[#991B1B] dark:text-[#F87171]" />
            <span>Trắc nghiệm tương tác</span>
            <span aria-hidden="true">·</span>
            <span>Ký ức Hà Nội 1946</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-bold uppercase tracking-wide text-[#1C1917] dark:text-[#F5F0E6] leading-snug">
            BẠN HIỂU BIẾT THẾ NÀO
            <br />
            VỀ NGÀY TOÀN QUỐC KHÁNG CHIẾN?
          </h2>
          <p className="font-news text-base text-[#57534E] dark:text-[#C7BEB2] mt-2">
            Thử tài kiến thức qua 5 câu hỏi nhanh về các địa danh, nhân vật và sự kiện lịch sử mùa đông 1946.
          </p>
        </div>

        {/* Quiz Body Container */}
        <div className="bg-white dark:bg-[#1F1C18] border border-[#DDD3C4] dark:border-[#363029] rounded-xl p-6 sm:p-8 shadow-sm">
          {!isCompleted ? (
            <div>
              {/* Progress Bar */}
              <div className="flex items-center justify-between text-xs font-sans text-[#78716C] dark:text-[#A89F91] mb-3">
                <span className="font-bold text-[#1C1917] dark:text-[#F5F0E6] uppercase tracking-wide">
                  CÂU HỎI <span className="font-mono tabular-nums">{currentQuestionIndex + 1} / {shuffledQuestions.length}</span>
                </span>
                <span className="text-[#991B1B] dark:text-[#F87171] font-semibold">
                  Đã trả lời: <span className="font-mono tabular-nums">{Object.keys(selectedAnswers).length}/{shuffledQuestions.length}</span>
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#EFE9DF] dark:bg-[#322C25] rounded-full overflow-hidden mb-6">
                <div
                  className="h-full bg-[#991B1B] dark:bg-[#EF4444] transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / shuffledQuestions.length) * 100}%` }}
                ></div>
              </div>

              {/* Question Text */}
              <h3 className="text-xl sm:text-2xl font-editorial font-bold text-[#1C1917] dark:text-[#F5F0E6] mb-6 leading-snug">
                {question.question}
              </h3>

              {/* Options */}
              <div className="space-y-3 mb-6">
                {question.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === question.correctIndex;
                  let optionStyles =
                    'bg-[#FAF7F2] dark:bg-[#26221D] border-[#E0D8CB] dark:border-[#3B342D] text-[#332F2B] dark:text-[#E5DFD5] hover:bg-[#F2ECE1] dark:hover:bg-[#302A24]';

                  if (hasAnsweredCurrent) {
                    if (isCorrect) {
                      optionStyles =
                        'bg-[#ECFDF5] dark:bg-[#0D3326] border-[#10B981] dark:border-[#10B981] text-[#065F46] dark:text-[#6EE7B7] font-medium';
                    } else if (isSelected && !isCorrect) {
                      optionStyles =
                        'bg-[#FEF2F2] dark:bg-[#3B1818] border-[#EF4444] dark:border-[#EF4444] text-[#991B1B] dark:text-[#FCA5A5]';
                    } else {
                      optionStyles =
                        'bg-[#FAF7F2] dark:bg-[#221E1A] border-[#E8DFD3] dark:border-[#332D27] text-[#A8A29E] dark:text-[#78716C] opacity-70';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={hasAnsweredCurrent}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full p-4 rounded-lg border text-left text-sm sm:text-base font-news flex items-center justify-between gap-3 transition-colors ${optionStyles}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full border border-current/40 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{option}</span>
                      </div>
                      {hasAnsweredCurrent && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                      )}
                      {hasAnsweredCurrent && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-[#EF4444] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Note */}
              {hasAnsweredCurrent && (
                <div className="p-4 rounded-lg bg-[#FAF7F2] dark:bg-[#26221D] border border-[#DDD3C4] dark:border-[#3B342D] mb-6">
                  <div className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#991B1B] dark:text-[#F87171] mb-1">
                    <span>Giải thích lịch sử:</span>
                  </div>
                  <p className="text-sm sm:text-base font-news text-[#44403C] dark:text-[#D6CFC4] leading-relaxed">
                    {question.explanation}
                  </p>
                  <button
                    onClick={() => onSelectMonumentById(question.monumentId)}
                    className="mt-2 text-xs text-[#991B1B] dark:text-[#F87171] font-semibold hover:underline inline-flex items-center gap-1 font-sans"
                  >
                    <span>Xem hồ sơ di tích này</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}

              {/* Next Button */}
              {hasAnsweredCurrent && (
                <div className="flex justify-end">
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded bg-[#991B1B] hover:bg-[#B91C1C] text-white transition-all shadow-xs"
                  >
                    <span>
                      {currentQuestionIndex === shuffledQuestions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Results Screen */
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#FEF2F2] dark:bg-[#3B1818] border border-[#FECACA] dark:border-[#7F1D1D] flex items-center justify-center mx-auto text-[#991B1B] dark:text-[#FCA5A5]">
                <Award className="w-8 h-8" />
              </div>

              <div>
                <div className="text-xs font-sans uppercase tracking-widest text-[#B45309] dark:text-[#FBBF24] mb-1 font-bold">
                  Kết quả thử thách
                </div>
                <h3 className="text-2xl sm:text-3xl font-editorial font-bold text-[#1C1917] dark:text-[#F5F0E6]">
                  {score === 5
                    ? 'Xuất Sắc! Bạn Đạt Danh Hiệu "Chiến Sĩ Vệ Quốc Đoàn Thủ Đô"'
                    : score >= 3
                    ? 'Rất Tốt! Bạn Nắm Rất Rõ Lịch Sử Toàn Quốc Kháng Chiến'
                    : 'Cảm Ơn Bạn Đã Tham Gia Tìm Hiểu Ký Ức 1946'}
                </h3>
                <p className="text-sm sm:text-base font-news text-[#57534E] dark:text-[#C7BEB2] mt-2">
                  Bạn đã trả lời đúng <strong className="text-[#991B1B] dark:text-[#F87171] font-mono text-base tabular-nums">{score}/{shuffledQuestions.length}</strong> câu hỏi.
                </p>
              </div>

              <div className="flex justify-center gap-4">
                <button
                  onClick={handleRestart}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded bg-[#FAF7F2] dark:bg-[#2A241E] hover:bg-[#EFEAE1] dark:hover:bg-[#38312A] border border-[#D5CBBF] dark:border-[#443C33] text-[#1C1917] dark:text-[#F5F0E6] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Làm lại bài trắc nghiệm (đảo đáp án mới)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
