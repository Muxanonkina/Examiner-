'use client';

interface RouletteButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function RouletteButton({ onClick, disabled }: RouletteButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="
        px-8 py-4 rounded-sm font-semibold tracking-wide
        bg-[#C9A227] text-[#0F1729]
        transition-all duration-200
        hover:bg-[#DBB43A] active:scale-[0.98]
        disabled:bg-[#4A5268] disabled:text-[#8B93A7] disabled:cursor-not-allowed
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]
      "
    >
      {disabled ? 'Тортилмоқда...' : 'Билетни тортиш'}
    </button>
  );
}