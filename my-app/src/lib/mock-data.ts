import type { Ticket } from '@/types/exam';

import ticket01 from '@/data/tickets/ticket-01.json';
import ticket02 from '@/data/tickets/ticket-02.json';
import ticket03 from '@/data/tickets/ticket-03.json';

export const mockTickets: Ticket[] = [
  ticket01,
  ticket02,
  ticket03,
] as Ticket[];

export function getAllTickets(): Ticket[] {
  return mockTickets;
}

export function getTicketByNumber(number: number): Ticket | undefined {
  return mockTickets.find((t) => t.number === number);
}

export function getRandomTicket(): Ticket {
  const randomIndex = Math.floor(Math.random() * mockTickets.length);
  return mockTickets[randomIndex];
}