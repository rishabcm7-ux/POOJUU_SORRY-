import { useState } from "react";
import CardShell from "./CardShell";
import CuteCat from "./CuteCat";

const STAGES = [
  {
    mood: "sad",
    prompt: "Can you forgive me?",
    noLabel: "Not yet",
  },
  {
    mood: "cry",
    prompt: "Please? I'm really sorry 🥺",
    noLabel: "Hmm... still thinking",
  },
  {
    mood: "corner",
    prompt: "I'll bring your favourite chocolates 🍫",
    noLabel: "Not yet 🥺",
  },
  {
    mood: "plead",
    prompt: "I can't stop thinking about you ♥",
    noLabel: "Almost...",
  },
  {
    mood: "beg",
    prompt: "Pretty please, Pooja?",
    noLabel: "One more...",
  },
  {
    mood: "tissue",
    prompt: "Okay... I'll wait right here.",
    noLabel: "Wait...",
  },
];

const ForgivePrompt = ({ onForgive }) => {
  const [step, setStep] = useState(0);
  const current = STAGES[Math.min(step, STAGES.length - 1)];

  // Forgive button grows each time "Not yet" is clicked; No button shrinks
  const forgiveFontSize = 15 + step * 5;
  const forgivePadX = 28 + step * 16;
  const forgivePadY = 10 + step * 6;
  const noScale = Math.max(0.62, 1 - step * 0.08);

  const handleNo = () => {
    setStep((prev) => Math.min(prev + 1, STAGES.length - 1));
  };

  return (
    <CardShell>
      <h2 className="font-hand text-[34px] font-bold text-[#5a3b42] leading-tight mb-4">
        From my heart...
      </h2>

      {/* Lavender gradient stage */}
      <div className="rounded-2xl bg-gradient-to-b from-[#d5d4fa] via-[#d7cbf7] to-[#cbbef2] border border-purple-200/70 py-5 px-4 mb-4 shadow-inner">
        <CuteCat mood={current.mood} />
      </div>

      <p className="text-sm sm:text-base font-medium text-[#5e444b] mb-5">
        {current.prompt}
      </p>

      {/* Buttons */}
      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={onForgive}
          style={{
            fontSize: `${forgiveFontSize}px`,
            paddingLeft: `${forgivePadX}px`,
            paddingRight: `${forgivePadX}px`,
            paddingTop: `${forgivePadY}px`,
            paddingBottom: `${forgivePadY}px`,
          }}
          className="btn-pink rounded-full font-semibold tracking-wide transition-all duration-300"
        >
          Forgive ♥
        </button>

        {step < STAGES.length - 1 ? (
          <button
            type="button"
            onClick={handleNo}
            style={{ transform: `scale(${noScale})` }}
            className="px-6 py-2 rounded-full bg-gradient-to-r from-[#e5dcf8] to-[#d9ccf4] text-[#6a5678] text-xs font-medium shadow-sm hover:brightness-95 transition-all duration-300"
          >
            {current.noLabel}
          </button>
        ) : (
          <button
            type="button"
            onClick={onForgive}
            style={{ transform: `scale(${noScale})` }}
            className="px-5 py-1.5 rounded-full bg-gradient-to-r from-[#e5dcf8] to-[#d9ccf4] text-[#6a5678] text-xs font-medium opacity-75 hover:opacity-100 transition-all duration-300"
          >
            {current.noLabel}
          </button>
        )}
      </div>
    </CardShell>
  );
};

export default ForgivePrompt;
