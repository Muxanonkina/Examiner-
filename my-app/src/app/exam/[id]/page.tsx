'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getAllTickets } from '@/lib/mock-data';

const QUESTION_TIME_SEC = 5;

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export default function ExamTicketPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_SEC);
  const isFinishedRef = useRef(false);

  const ticketId = Number(params.id);

  const ticket = useMemo(() => {
    if (!Number.isFinite(ticketId)) return null;
    return getAllTickets().find((item) => item.id === ticketId) ?? null;
  }, [ticketId]);

  const orderedQuestions = useMemo(() => {
    if (!ticket) return [];
    return [...ticket.questions].sort((a, b) => a.orderNum - b.orderNum);
  }, [ticket]);

  const currentQuestion = orderedQuestions[currentQuestionIndex] ?? null;
  const isLastQuestion =
    orderedQuestions.length > 0 &&
    currentQuestionIndex === orderedQuestions.length - 1;

  useEffect(() => {
    if (!ticket || orderedQuestions.length === 0 || isFinishedRef.current) return;

    const intervalId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev > 1) return prev - 1;

        if (isLastQuestion) {
          isFinishedRef.current = true;
          router.push('/');
          return QUESTION_TIME_SEC;
        }

        setCurrentQuestionIndex((index) => index + 1);
        return QUESTION_TIME_SEC;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [ticket, orderedQuestions.length, isLastQuestion, router]);

  useEffect(() => {
    setTimeLeft(QUESTION_TIME_SEC);
  }, [currentQuestionIndex]);

  if (!ticket) {
    return (
      <main className="min-h-screen bg-[#0F1729] flex items-center justify-center px-4">
        <div className="w-full max-w-lg rounded-md border border-[#2E3A57] bg-[#1A2338] p-6 text-center text-[#F4F1EA]">
          <p className="text-lg">Билет не найден.</p>
          <button
            onClick={() => router.push('/')}
            className="mt-4 px-5 py-2 rounded-sm bg-[#C9A227] text-[#0F1729] font-semibold hover:bg-[#DBB43A] transition-colors"
          >
            Вернуться к рулетке
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0F1729] flex items-center justify-center px-4">
      <section className="w-full max-w-3xl rounded-md border border-[#2E3A57] bg-[#1A2338] p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[#8B93A7] text-xs tracking-widest uppercase">
            Билет №{ticket.number}
          </p>
          <p className="text-[#C9A227] font-mono text-lg">{formatTime(timeLeft)}</p>
        </div>

        <h1 className="mt-3 text-[#F4F1EA] text-xl sm:text-2xl">
          Вопрос {currentQuestionIndex + 1} из {orderedQuestions.length}
        </h1>

        <p className="mt-4 text-[#F4F1EA] text-base sm:text-lg leading-relaxed">
          {currentQuestion?.text ?? 'Вопрос не найден.'}
        </p>

        <p className="mt-6 text-sm text-[#8B93A7]">
          На каждый вопрос дается 3 минуты. После истечения времени откроется следующий вопрос.
        </p>

        {isLastQuestion && (
          <p className="mt-2 text-sm text-[#C9A227]">
            Это последний вопрос. После таймера вы вернетесь к рулетке.
          </p>
        )}
      </section>
    </main>
  );
}
