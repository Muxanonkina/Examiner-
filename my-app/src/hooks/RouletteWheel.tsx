interface RouletteWheelProps {
  number: number;
  spinning: boolean;
}

function Digit({ value, spinning }: { value: string; spinning: boolean }) {
  return (
    <div
      className={`
        relative w-16 h-24 md:w-20 md:h-28
        bg-[#1A2338] border border-[#2E3A57] rounded-md
        flex items-center justify-center
        font-mono text-5xl md:text-6xl text-[#F4F1EA]
        shadow-inner overflow-hidden
        ${spinning ? 'animate-pulse' : ''}
      `}
    >
      {value}
      <div className="absolute inset-x-0 top-1/2 h-px bg-[#0F1729]/60" />
    </div>
  );
}

export function RouletteWheel({ number, spinning }: RouletteWheelProps) {
  const padded = number > 0 ? String(number).padStart(2, '0') : '--';

  return (
    <div className="flex flex-col items-center gap-4">
      <span className="text-xs tracking-[0.3em] uppercase text-[#8B93A7]">
        Билет №
      </span>
      <div className="flex gap-2">
        {padded.split('').map((d, i) => (
          <Digit key={i} value={d} spinning={spinning} />
        ))}
      </div>
    </div>
  );
}