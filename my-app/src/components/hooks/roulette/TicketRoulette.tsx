'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useRoulette } from '@/components/hooks/hooks/useRoulette';
import type { Ticket } from '@/types/exam';
import { RouletteWheel } from './RouletteWheel';
import { RouletteButton } from './RouletteButton';
import { SelectedTicketCard } from './SelectedTicketCard';

interface TicketRouletteProps {
  onTicketSelected?: (ticket: Ticket) => void;
}

export function TicketRoulette({ onTicketSelected }: TicketRouletteProps) {
  const router = useRouter();
  const { status, displayNumber, selectedTicket, spin } = useRoulette();

  useEffect(() => {
    if (status === 'stopped' && selectedTicket) {
      onTicketSelected?.(selectedTicket);
    }
  }, [status, selectedTicket, onTicketSelected]);

  const handleStartExam = () => {
    if (selectedTicket) {
      router.push(`/exam/${selectedTicket.id}`);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-12">
      <RouletteWheel number={displayNumber} spinning={status === 'spinning'} />

      <RouletteButton onClick={spin} disabled={status === 'spinning'} />

      {status === 'stopped' && selectedTicket && (
        <SelectedTicketCard ticket={selectedTicket} onStart={handleStartExam} />
      )}
    </div>
  );
}