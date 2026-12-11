import { useState } from "react";
import CardShell from "./CardShell";

const NOTES = [
  {
    id: 0,
    text: "I'm sorry for the words that hurt you, Pooja.",
    gradient: "from-[#fad0c4] to-[#f4aeb8]",
  },
  {
    id: 1,
    text: "You are the best part of my days.",
    gradient: "from-[#f8b6cd] to-[#ef96b8]",
  },
  {
    id: 2,
    text: "Please forgive me... you mean so much to me.",
    gradient: "from-[#e2d4f8] to-[#cbb5ee]",
  },
];

const LittleThings = ({ onNext }) => {
  const [opened, setOpened] = useState([false, false, false]);

  const toggleNote = (index) => {
    setOpened((prev) => prev.map((v, i) => (i === index ? true : v)));
  };

  const allOpened = opened.every(Boolean);

  return (
    <CardShell>
      <h2 className="font-hand text-[34px] font-bold text-[#5a3b42] leading-tight">
        Little things I want to tell you...
      </h2>
      <p className="text-xs sm:text-sm text-[#8b6d74] mt-1 mb-5">
        Tap each one
      </p>

      <div className="flex flex-col gap-3">
        {NOTES.map((note, idx) => {
          const isOpen = opened[idx];
          return (
            <button
              key={note.id}
              type="button"
              onClick={() => toggleNote(idx)}
              className={`w-full min-h-[50px] px-4 py-3 rounded-2xl bg-gradient-to-r ${note.gradient} shadow-[0_4px_12px_rgba(200,140,165,0.2)] transition-all duration-300 flex items-center justify-center text-center ${
                isOpen
                  ? "scale-[1.01] text-[#4c2f37]"
                  : "hover:scale-[1.02] active:scale-[0.98] text-[#5e3d47]"
              }`}
            >
              {isOpen ? (
                <span className="text-sm font-medium leading-snug animate-card-in">
                  {note.text}
                </span>
              ) : (
                <span className="text-base tracking-widest">♥</span>
              )}
            </button>
          );
        })}
      </div>

      {allOpened && (
        <div className="mt-6 animate-card-in">
          <button
            type="button"
            onClick={onNext}
            className="btn-pink px-7 py-2.5 rounded-full text-sm font-semibold tracking-wide"
          >
            My message →
          </button>
        </div>
      )}
    </CardShell>
  );
};

export default LittleThings;
