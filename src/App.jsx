import { useCallback, useEffect, useRef, useState } from "react";
import FloatingHearts from "./components/FloatingHearts";
import ScratchCard from "./components/ScratchCard";
import IntroCard from "./components/IntroCard";
import LittleThings from "./components/LittleThings";
import ForgivePrompt from "./components/ForgivePrompt";
import FinalLetter from "./components/FinalLetter";
import InteractiveApologyCard from "./components/InteractiveApologyCard";

function App() {
  // 0: scratch, 1: intro, 2: notes, 3: forgive, 4: letter, 5: part 2 interactive apology card
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const startSong = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || muted) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Browser blocked autoplay until user gesture
        });
    }
  }, [muted]);

  useEffect(() => {
    // Attempt autoplay on load, and unlock on first user interaction anywhere
    startSong();
    const unlock = () => startSong();
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [startSong]);

  const handleToggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (muted) {
      audio.muted = false;
      setMuted(false);
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      audio.muted = true;
      setMuted(true);
      setIsPlaying(false);
    }
  };

  const handleReplay = () => {
    setStep(0);
  };

  return (
    <div className="pastel-wallpaper min-h-screen w-full relative flex flex-col items-center justify-center px-4 py-10 overflow-hidden">
      {/* Song from the WhatsApp video playing across the entire website */}
      <audio ref={audioRef} src="/song.mp4" loop preload="auto" />

      {/* Floating hearts background (extra festive on letter & part 2) */}
      <FloatingHearts dense={step >= 4} />

      {/* Music toggle in top right */}
      <button
        type="button"
        onClick={handleToggleMute}
        title={muted ? "Play song" : "Mute song"}
        className="fixed top-4 right-4 z-20 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-pink-200/80 text-xs font-medium text-[#7b5861] shadow-sm hover:bg-white transition-all"
      >
        {muted ? "🔇 Sound Off" : isPlaying ? "🎵 Song Playing" : "🎵 Tap for Song"}
      </button>

      {/* Active step */}
      <main className="relative z-10 w-full flex items-center justify-center">
        {step === 0 && (
          <ScratchCard onInteract={startSong} onNext={() => setStep(1)} />
        )}
        {step === 1 && <IntroCard onNext={() => setStep(2)} />}
        {step === 2 && <LittleThings onNext={() => setStep(3)} />}
        {step === 3 && <ForgivePrompt onForgive={() => setStep(4)} />}
        {step === 4 && (
          <FinalLetter
            onReplay={handleReplay}
            onNextPart={() => setStep(5)}
          />
        )}
        {step === 5 && <InteractiveApologyCard onReplayAll={handleReplay} />}
      </main>
    </div>
  );
}

export default App;
