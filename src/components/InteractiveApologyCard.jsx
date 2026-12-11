import { useState } from "react";
import Part2Characters from "./Part2Characters";

const STICKY_NOTES = [
  { text: "💬 I'm really sorry!", pos: "top-5 left-5 -rotate-3" },
  { text: "❤️ I'm waiting for you", pos: "top-5 right-5 rotate-3" },
  { text: "🌸 Promise never again", pos: "bottom-5 left-5 rotate-2" },
  { text: "✨ You're my world, Pooja", pos: "bottom-5 right-5 -rotate-2" },
];

const LOVE_NOTES = [
  { text: "I love you more each day ♥", pos: "top-14 left-4 sm:left-8 -rotate-6" },
  { text: "Thank you for being mine, Pooja ✨", pos: "top-16 right-4 sm:right-8 rotate-6" },
  { text: "You are my happiness ♥", pos: "bottom-16 left-4 sm:left-10 rotate-3" },
  { text: "Forever yours, Pooja 💖", pos: "bottom-14 right-4 sm:right-10 -rotate-3" },
];

const STAGES = [
  {
    bg: "from-[#eaf2ff] via-[#f8eff9] to-[#fdeef6]",
    border: "border-indigo-100",
    heading: "Are you still mad at me, Pooja?",
    subtitle: "I'm really really sorry... Please forgive me! 🥺",
    yesLabel: "Yes, I forgive you",
    yesGradient: "from-[#9b8cf5] to-[#7c6be6] text-white shadow-indigo-300/50",
    noLabel: "No 😢",
  },
  {
    bg: "from-[#ffeef5] via-[#fff5f8] to-[#fde4ef]",
    border: "border-pink-200",
    heading: "Are you really sure?",
    subtitle:
      "Do you truly forgive me from your heart, Pooja? I promise I will never make you sad again. ❤️✨",
    yesLabel: "Yes, I've forgiven you",
    yesGradient: "from-[#ec4899] to-[#db2777] text-white shadow-pink-300/50",
    noLabel: "I don't know yet... 😕",
  },
  {
    bg: "from-[#e6f0ff] via-[#eef4ff] to-[#e2ebff]",
    border: "border-blue-200",
    heading: "Please Don't Stay Mad... 😢",
    subtitle:
      "Seeing you upset breaks my whole heart into pieces. I am so deeply sorry, Pooja! Please forgive me, I can't bear seeing you sad. 🥺💔",
    yesLabel: "Okay, I forgive you 💖",
    yesGradient: "from-[#6088f7] to-[#4f6ee8] text-white shadow-blue-300/50",
    noLabel: "Still mad! 😤",
  },
  {
    bg: "from-[#f3eaff] via-[#f7f0ff] to-[#ebe0ff]",
    border: "border-purple-200",
    heading: "I'm 10000% Sorry, Please! 😭💔",
    subtitle:
      "I am literally on my knees begging for your forgiveness. I can't bear you being upset with me for even one second! I promise on my life to never make this mistake again. Please forgive your dummy, Pooja! 🙏🥺",
    yesLabel: "Okay, I forgive you! Don't cry 💖",
    yesGradient: "from-[#a855f7] to-[#7e3af2] text-white shadow-purple-300/50",
    noLabel: "I'm still mad! (Last chance)",
  },
];

const InteractiveApologyCard = ({ onReplayAll }) => {
  const [stage, setStage] = useState(0);
  const [extraBegs, setExtraBegs] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [infinityClicked, setInfinityClicked] = useState(false);

  const current = STAGES[stage];

  const handleNo = () => {
    if (stage < STAGES.length - 1) {
      setStage((s) => s + 1);
    } else {
      setExtraBegs((b) => Math.min(b + 1, 4));
    }
  };

  if (accepted) {
    return (
      <div className="relative z-10 w-full max-w-[660px] rounded-[28px] bg-gradient-to-b from-[#fff5f7] via-[#fffafa] to-[#ffeaf0] border-2 border-pink-200/80 shadow-[0_20px_60px_rgba(220,120,150,0.25)] px-6 py-12 sm:px-12 sm:py-14 text-center overflow-hidden animate-card-in">
        {/* Top colorful bunting flags */}
        <div className="absolute top-0 left-0 right-0 flex justify-around pointer-events-none select-none">
          {["#fb7185", "#f472b6", "#fbbf24", "#c084fc", "#f43f5e", "#fda4af", "#fb7185", "#f472b6", "#fbbf24", "#c084fc"].map(
            (color, idx) => (
              <div
                key={idx}
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: "14px solid transparent",
                  borderRight: "14px solid transparent",
                  borderTop: `20px solid ${color}`,
                }}
              />
            )
          )}
        </div>

        {/* Floating handwritten love notes */}
        {LOVE_NOTES.map((note, idx) => (
          <span
            key={idx}
            className={`hidden sm:inline-block absolute ${note.pos} font-hand text-base text-rose-400/80 pointer-events-none select-none`}
          >
            {note.text}
          </span>
        ))}

        {/* Left & Right heart balloon clusters */}
        <div className="hidden sm:flex flex-col gap-1 absolute left-4 top-1/2 -translate-y-1/2 text-2xl pointer-events-none animate-bob">
          <span>🎈</span>
          <span className="text-rose-400">💗</span>
        </div>
        <div className="hidden sm:flex flex-col gap-1 absolute right-4 top-1/2 -translate-y-1/2 text-2xl pointer-events-none animate-bob">
          <span>🎈</span>
          <span className="text-rose-400">💖</span>
        </div>

        <Part2Characters accepted />

        <h1 className="font-hand text-[36px] sm:text-[44px] font-bold text-[#9d174d] leading-tight mt-2">
          Thank You for Forgiving Me, Pooja ❤️
        </h1>

        <p className="text-xs sm:text-sm text-[#6b4c57] max-w-md mx-auto mt-3 mb-7 leading-relaxed">
          You mean the absolute world to me. My heart only finds peace when you
          smile. I promise to cherish you, protect your happiness, and love you
          endlessly, forever and always. 🌹✨
        </p>

        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => setInfinityClicked(true)}
            className="px-7 py-2.5 rounded-full bg-gradient-to-r from-[#f43f5e] to-[#ec4899] text-white text-sm font-semibold shadow-lg shadow-rose-300/50 hover:scale-105 active:scale-95 transition-all"
          >
            Love You To Infinity ♥
          </button>

          {infinityClicked && (
            <p className="font-hand text-xl text-rose-500 animate-card-in">
              💖 Forever &amp; Always yours, Pooja! 💖
            </p>
          )}

          <button
            type="button"
            onClick={onReplayAll}
            className="mt-2 text-xs text-[#9c7b83] hover:text-rose-500 underline underline-offset-4 transition-colors"
          >
            Replay from the beginning ↻
          </button>
        </div>
      </div>
    );
  }

  const forgiveScale = 1 + extraBegs * 0.14;

  return (
    <div
      className={`relative z-10 w-full max-w-[660px] rounded-[28px] bg-gradient-to-br ${current.bg} border-2 ${current.border} shadow-[0_20px_60px_rgba(140,120,180,0.22)] px-6 py-12 sm:px-12 sm:py-14 text-center overflow-hidden animate-card-in`}
    >
      {/* Stage-specific floating background accents */}
      {stage === 0 &&
        STICKY_NOTES.map((note, i) => (
          <span
            key={i}
            className={`hidden sm:inline-block absolute ${note.pos} px-3 py-1 rounded-full bg-white/85 border border-pink-100 text-[11px] font-medium text-[#6b5a63] shadow-sm pointer-events-none`}
          >
            {note.text}
          </span>
        ))}

      {stage === 1 && (
        <div className="absolute inset-4 pointer-events-none select-none">
          <span className="absolute top-2 left-3 text-pink-400 text-lg">💗</span>
          <span className="absolute top-2 right-3 text-pink-400 text-lg">💖</span>
          <span className="absolute bottom-2 left-3 text-pink-400 text-lg">💕</span>
          <span className="absolute bottom-2 right-3 text-pink-400 text-lg">💗</span>
        </div>
      )}

      {stage === 2 && (
        <div className="flex justify-between px-4 -mt-6 mb-2 text-2xl opacity-75 pointer-events-none select-none">
          <span>🌧️</span>
          <span>🌧️</span>
        </div>
      )}

      {stage === 3 && (
        <div className="absolute inset-5 pointer-events-none select-none">
          <span className="absolute top-2 left-4 text-xl">💔</span>
          <span className="absolute top-2 right-4 text-xl">💔</span>
          <span className="absolute bottom-3 left-6 text-lg opacity-75">😢</span>
          <span className="absolute bottom-3 right-6 text-lg opacity-75">🥺</span>
        </div>
      )}

      <Part2Characters stage={stage} />

      <h2 className="font-hand text-[34px] sm:text-[42px] font-bold text-[#3f334d] leading-tight mt-2">
        {current.heading}
      </h2>

      <p className="text-xs sm:text-sm text-[#665b73] max-w-md mx-auto mt-2.5 mb-7 leading-relaxed">
        {current.subtitle}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setAccepted(true)}
          style={{ transform: `scale(${forgiveScale})` }}
          className={`px-7 py-2.5 rounded-full bg-gradient-to-r ${current.yesGradient} text-sm font-semibold shadow-md hover:brightness-105 transition-all duration-300`}
        >
          {current.yesLabel}
        </button>

        <button
          type="button"
          onClick={handleNo}
          style={{ transform: `scale(${Math.max(0.72, 1 - extraBegs * 0.08)})` }}
          className="px-4 py-2 rounded-full bg-white/85 border border-gray-200 text-xs font-medium text-gray-600 shadow-sm hover:bg-white transition-all duration-200"
        >
          {current.noLabel}
        </button>
      </div>
    </div>
  );
};

export default InteractiveApologyCard;
