'use client';

import { useCallback, useRef, useState } from 'react';
import { getRandomTicket } from '@/lib/mock-data';
import type { Ticket } from '@/types/exam';

export type RouletteStatus = 'idle' | 'spinning' | 'stopped';

interface UseRouletteOptions {
  spinDurationMs?: number;
  tickIntervalMs?: number;
}

interface UseRouletteReturn {
  status: RouletteStatus;
  displayNumber: number;
  selectedTicket: Ticket | null;
  spin: () => void;
  reset: () => void;
}

export function useRoulette(options: UseRouletteOptions = {}): UseRouletteReturn {
  const { spinDurationMs = 2200, tickIntervalMs = 60 } = options;

  const [status, setStatus] = useState<RouletteStatus>('idle');
  const [displayNumber, setDisplayNumber] = useState(0);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    intervalRef.current = null;
    timeoutRef.current = null;
  }, []);

  const spin = useCallback(() => {
    if (status === 'spinning') return;

    clearTimers();
    setStatus('spinning');
    setSelectedTicket(null);

    // финальный билет выбирается сразу, показываем его только по завершении анимации
    const ticket = getRandomTicket();

    intervalRef.current = setInterval(() => {
      setDisplayNumber(Math.floor(Math.random() * 42) + 1);
    }, tickIntervalMs);

    timeoutRef.current = setTimeout(() => {
      clearTimers();
      setDisplayNumber(ticket.number);
      setSelectedTicket(ticket);
      setStatus('stopped');
    }, spinDurationMs);
  }, [status, tickIntervalMs, spinDurationMs, clearTimers]);

  const reset = useCallback(() => {
    clearTimers();
    setStatus('idle');
    setDisplayNumber(0);
    setSelectedTicket(null);
  }, [clearTimers]);

  return { status, displayNumber, selectedTicket, spin, reset };
}