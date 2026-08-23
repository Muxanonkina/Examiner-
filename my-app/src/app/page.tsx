'use client';

import { useMemo, useState } from 'react';
import { TicketRoulette } from '@/components/hooks/roulette/TicketRoulette';
import type { Ticket } from '@/types/exam';

export default function Home() {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const orderedQuestions = useMemo(() => {
    if (!selectedTicket) return [];
    return [...selectedTicket.questions].sort((a, b) => a.orderNum - b.orderNum);
  }, [selectedTicket]);

  const currentQuestion = orderedQuestions[currentQuestionIndex] ?? null;

  const isLastQuestion =
    orderedQuestions.length > 0 &&
    currentQuestionIndex === orderedQuestions.length - 1;

  const handleTicketSelected = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setCurrentQuestionIndex(0); // сброс на первый вопрос при выборе нового билета
  };

  const goToNextQuestion = () => {
    setCurrentQuestionIndex((prev) =>
      prev + 1 < orderedQuestions.length ? prev + 1 : prev
    );
  };
  
  


  return (
    <main className="min-h-screen bg-[#0F1729] flex flex-col items-center justify-center gap-4 px-4">
      {currentQuestion && selectedTicket ? (
        <div className="flex flex-col items-center gap-3 max-w-lg text-center">
          <p className="text-[#8B93A7] text-xs tracking-widest uppercase">
            Вопрос {currentQuestion.orderNum} из {orderedQuestions.length}
          </p>
          <p className="text-[#F4F1EA] text-lg">{currentQuestion.text}</p>

          {!isLastQuestion && (
            <button
              onClick={goToNextQuestion}
              className="mt-2 px-6 py-2 rounded-sm bg-[#C9A227] text-[#0F1729] font-semibold hover:bg-[#DBB43A] transition-colors"
            >
              Следующий вопрос
            </button>
          )}

          {isLastQuestion && (
            <p className="text-[#8B93A7] text-sm mt-2">
              Это последний вопрос билета.
            </p>
          )}
        </div>
      ) : (
        <p className="text-[#F4F1EA] text-sm">
          Выберите билет, чтобы увидеть текущий вопрос
        </p>
      )}

      <TicketRoulette onTicketSelected={handleTicketSelected} />
    </main>
  );
}