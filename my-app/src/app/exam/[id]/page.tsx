'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getAllTickets } from '@/lib/mock-data';

const QUESTION_TIME_SEC = 10;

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

  const ticketId = Number(params.id);

  /*
   * Получаем билет
   */
  const ticket = useMemo(() => {
    if (!Number.isFinite(ticketId)) {
      return null;
    }

    return getAllTickets().find(
      (item) => item.id === ticketId
    ) ?? null;
  }, [ticketId]);

  /*
   * Сортируем вопросы строго по orderNum:
   *
   * index 0 -> orderNum 1
   * index 1 -> orderNum 2
   * index 2 -> orderNum 3
   * index 3 -> orderNum 4
   * index 4 -> orderNum 5
   */
  const orderedQuestions = useMemo(() => {
    if (!ticket) {
      return [];
    }

    return [...ticket.questions].sort(
      (a, b) => a.orderNum - b.orderNum
    );
  }, [ticket]);

  /*
   * Текущий вопрос определяется ТОЛЬКО индексом массива.
   *
   * index 0 -> первый вопрос
   * index 1 -> второй вопрос
   * index 2 -> третий вопрос
   * index 3 -> четвёртый вопрос
   * index 4 -> пятый вопрос
   */
  const currentQuestion =
    orderedQuestions[currentQuestionIndex] ?? null;

  /*
   * Последний вопрос имеет index 4,
   * если всего вопросов 5.
   */
  const isLastQuestion =
    currentQuestionIndex === orderedQuestions.length - 1;

  /*
   * Таймер.
   */
useEffect(() => {
  if (!ticket || orderedQuestions.length === 0) {
    return;
  }

  const timerId = setInterval(() => {
    setTimeLeft((prevTime) => Math.max(prevTime - 1, 0));
  }, 1000);

  return () => clearInterval(timerId);
}, [ticket, orderedQuestions.length]);

useEffect(() => {
  if (timeLeft !== 0) {
    return;
  }

  if (isLastQuestion) {
    router.push('/');
    return;
  }

  setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
  setTimeLeft(QUESTION_TIME_SEC);
}, [timeLeft, isLastQuestion, router]);

  /*
   * Если билет не найден.
   */
  if (!ticket) {
    return (
      <main className="min-h-screen bg-[#0F1729] flex items-center justify-center px-4">
        <div className="w-full max-w-lg rounded-md border border-[#2E3A57] bg-[#1A2338] p-6 text-center text-[#F4F1EA]">
          <p className="text-lg">
            Билет не найден.
          </p>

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

  /*
   * Основной экран экзамена.
   */
  return (
    <main className="min-h-screen bg-[#0F1729] flex items-center justify-center px-4">
      <section className="w-full max-w-3xl rounded-md border border-[#2E3A57] bg-[#1A2338] p-6 sm:p-8">

        <div className="flex items-center justify-between gap-3">

          <p className="text-[#8B93A7] text-xs tracking-widest uppercase">
            Билет №{ticket.number}
          </p>

          <p className="text-[#C9A227] font-mono text-lg">
            {formatTime(timeLeft)}
          </p>

        </div>

        <h1 className="mt-3 text-[#F4F1EA] text-xl sm:text-2xl">
          Вопрос {currentQuestionIndex + 1} из {orderedQuestions.length}
        </h1>

        <p className="mt-4 text-[#F4F1EA] text-base sm:text-lg leading-relaxed">
          {currentQuestion?.text ?? 'Вопрос не найден.'}
        </p>

        <p className="mt-6 text-sm text-[#8B93A7]">
          На каждый вопрос дается 10 секунд.
          После истечения времени откроется следующий вопрос.
        </p>

        {isLastQuestion && (
          <p className="mt-2 text-sm text-[#C9A227]">
            Это последний вопрос.
            После таймера вы вернетесь к рулетке.
          </p>
        )}

      </section>
    </main>
  );
}