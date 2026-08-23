import type { Ticket } from '@/types/exam';

interface SelectedTicketCardProps {
  ticket: Ticket;
  onStart: () => void;
}

export function SelectedTicketCard({ ticket, onStart }: SelectedTicketCardProps) {
  return (
    <div className="w-full max-w-md rounded-md border border-[#2E3A57] bg-[#1A2338] p-6 flex flex-col gap-4">
      <div className="flex items-baseline justify-between">
        <h3 className="font-serif text-2xl text-[#F4F1EA]">Билет №{ticket.number}</h3>
        <span className="text-sm text-[#8B93A7]">{ticket.questions.length} та савол</span>
      </div>

      <ul className="flex flex-col gap-2">
        {ticket.questions.map((q) => (
          <li key={q.id} className="text-sm text-[#C7CCDA] flex gap-2">
            <span className="text-[#C9A227] font-mono">{q.orderNum}.</span>
            <span className="line-clamp-1">{q.text}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={onStart}
        className="mt-2 w-full py-3 rounded-sm bg-[#C9A227] text-[#0F1729] font-semibold hover:bg-[#DBB43A] transition-colors"
      >
        Экзаменни бошлаш
      </button>
    </div>
  );
}