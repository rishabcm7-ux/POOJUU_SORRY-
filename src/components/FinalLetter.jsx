import { useEffect, useState } from "react";

const LETTER_TEXT = `Hey Pooja,
I'm truly sorry. I know I hurt you, and I've felt bad about it ever since.
You mean the world to me. Thank you for forgiving me.
I promise to love and cherish you always ♥`;

const FinalLetter = ({ onReplay, onNextPart }) => {
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTypedLength((prev) => {
        if (prev >= LETTER_TEXT.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 36);

    return () => clearInterval(interval);
  }, []);

  const displayedText = LETTER_TEXT.slice(0, typedLength);

  return (
    <div className="relative z-10 w-full max-w-[440px] flex flex-col items-center text-center px-3 animate-card-in">
      <h1 className="font-hand text-[34px] sm:text-[40px] font-bold text-[#5a3b42] mb-6 drop-shadow-sm">
        Thank you for forgiving me ♥
      </h1>

      {/* Torn stationery paper layered card */}
      <div className="relative w-full max-w-[390px] my-2">
        {/* Back pink torn paper layer */}
        <div
          className="torn-paper-pink absolute inset-0 rounded-xl -rotate-3 translate-y-1 translate-x-0.5 pointer-events-none"
          aria-hidden="true"
        />

        {/* Front cream letter paper */}
        <div className="torn-paper-cream relative rounded-xl px-7 py-7 sm:px-8 sm:py-8 min-h-[250px] text-left">
          {/* Silver Paperclip SVG at top right */}
          <svg
            className="absolute -top-4 right-9 w-9 h-14 text-slate-500/80 drop-shadow-sm pointer-events-none"
            viewBox="0 0 36 60"
            fill="none"
          >
            <path
              d="M11 20 V44 C11 50, 25 50, 25 44 V14 C25 6, 9 6, 9 14 V40 C9 44, 19 44, 19 40 V19"
              stroke="#9ca3af"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>

          {/* Handwritten Typewriter Letter */}
          <p className="font-hand text-[22px] sm:text-[24px] leading-[1.45] text-[#4c383d] whitespace-pre-line pr-4">
            {displayedText}
            {typedLength < LETTER_TEXT.length && (
              <span className="inline-block w-[2px] h-5 bg-rose-400 align-middle ml-0.5 animate-pulse" />
            )}
          </p>

          {/* Delicate Pink Lily/Flower illustration at bottom-right */}
          <svg
            className="absolute -bottom-6 -right-4 w-24 h-24 drop-shadow-md pointer-events-none select-none"
            viewBox="0 0 120 120"
            fill="none"
          >
            {/* Leaves */}
            <path d="M55 82 C38 80, 28 92, 34 102 C44 96, 52 90, 55 82 Z" fill="#8fb98f" />
            <path d="M72 86 C88 94, 98 106, 86 112 C78 104, 72 95, 72 86 Z" fill="#7aa67a" />
            {/* Lily Petals */}
            <g transform="translate(62,62)">
              <path d="M0 0 C-14 -24, -4 -44, 4 -42 C12 -40, 14 -20, 0 0 Z" fill="#f7b7cd" stroke="#e48ea9" strokeWidth="1" />
              <path d="M0 0 C18 -18, 40 -14, 38 -4 C36 6, 16 10, 0 0 Z" fill="#f4a4bf" stroke="#e48ea9" strokeWidth="1" />
              <path d="M0 0 C20 12, 26 34, 16 38 C6 42, -4 20, 0 0 Z" fill="#f7b7cd" stroke="#e48ea9" strokeWidth="1" />
              <path d="M0 0 C-10 20, -32 24, -36 14 C-40 4, -20 -6, 0 0 Z" fill="#f4a4bf" stroke="#e48ea9" strokeWidth="1" />
              <path d="M0 0 C-24 -6, -34 -26, -24 -32 C-14 -38, -2 -18, 0 0 Z" fill="#f9c6d8" stroke="#e48ea9" strokeWidth="1" />
              {/* Center stamens */}
              <circle cx="0" cy="0" r="5" fill="#fde68a" />
              <line x1="0" y1="0" x2="-8" y2="-12" stroke="#d97706" strokeWidth="1.2" />
              <circle cx="-8" cy="-12" r="2" fill="#d97706" />
              <line x1="0" y1="0" x2="10" y2="-9" stroke="#d97706" strokeWidth="1.2" />
              <circle cx="10" cy="-9" r="2" fill="#d97706" />
              <line x1="0" y1="0" x2="5" y2="11" stroke="#d97706" strokeWidth="1.2" />
              <circle cx="5" cy="11" r="2" fill="#d97706" />
            </g>
          </svg>
        </div>
      </div>

      {/* Continue to Part 2 + Replay */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onNextPart}
          className="btn-pink px-7 py-2.5 rounded-full text-sm font-semibold tracking-wide"
        >
          One More Surprise ♥ →
        </button>

        <button
          type="button"
          onClick={onReplay}
          className="px-5 py-2 rounded-full bg-white/85 border border-pink-200 text-xs font-medium text-[#7b5861] shadow-sm hover:bg-white transition-all"
        >
          Replay ↻
        </button>
      </div>
    </div>
  );
};

export default FinalLetter;
