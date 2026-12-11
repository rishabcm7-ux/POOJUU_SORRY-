import { useEffect, useRef, useState } from "react";
import CardShell from "./CardShell";

const ScratchCard = ({ onNext, onInteract }) => {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const width = 310;
    const height = 132;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Pastel gradient scratch foil matching the video
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#d7c9f5");
    grad.addColorStop(0.5, "#f2b8d8");
    grad.addColorStop(1, "#fbd3b8");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Soft sparkle dots
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    const dots = [
      [35, 25, 2.2],
      [75, 95, 1.8],
      [115, 32, 2.5],
      [185, 26, 2],
      [230, 98, 2.4],
      [272, 42, 2],
      [255, 78, 1.6],
      [58, 65, 1.6],
    ];
    dots.forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Centered prompt text on scratch coating
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.font = '600 26px "Caveat", cursive';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Scratch here ♥", width / 2, height / 2);
  }, []);

  const getCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 310,
      y: ((e.clientY - rect.top) / rect.height) * 132,
    };
  };

  const scratchTo = (pos) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 34;

    ctx.beginPath();
    if (lastPosRef.current) {
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    } else {
      ctx.moveTo(pos.x, pos.y);
    }
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.restore();

    lastPosRef.current = pos;
  };

  const checkPercentRevealed = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparent = 0;
    // Sample every 16th pixel for fast calculation
    const step = 16 * 4;
    let total = 0;
    for (let i = 3; i < data.length; i += step) {
      total += 1;
      if (data[i] < 40) transparent += 1;
    }
    if (total > 0 && transparent / total > 0.36) {
      setRevealed(true);
    }
  };

  const handlePointerDown = (e) => {
    onInteract?.();
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pos = getCoords(e);
    lastPosRef.current = pos;
    scratchTo(pos);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || revealed) return;
    scratchTo(getCoords(e));
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPosRef.current = null;
    checkPercentRevealed();
  };

  const handleRevealClick = () => {
    onInteract?.();
    setRevealed(true);
  };

  return (
    <CardShell>
      <h1 className="font-hand text-[34px] font-bold text-[#5a3b42] leading-tight">
        I made you something...
      </h1>
      <p className="text-xs sm:text-sm text-[#8b6d74] mt-1 mb-5">
        Scratch the card with your finger ♥
      </p>

      {/* Scratch Box */}
      <div className="relative mx-auto w-full max-w-[310px] h-[132px] rounded-2xl overflow-hidden bg-white border border-pink-100 shadow-inner flex items-center justify-center select-none">
        {/* Hidden Message */}
        <p className="font-hand text-[30px] sm:text-[32px] font-semibold text-[#4c3037] px-3">
          I&apos;m Sorry, Pooja ♥
        </p>

        {/* Scratchable Foil Layer */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`absolute inset-0 w-full h-full touch-none cursor-pointer transition-opacity duration-500 ${
            revealed ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        />
      </div>

      {/* Reveal link & Continue CTA */}
      <div className="mt-5 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={handleRevealClick}
          className="text-xs text-[#9c7b83] hover:text-[#d65b83] underline decoration-pink-200 underline-offset-4 transition-colors"
        >
          Reveal it for me
        </button>

        {revealed && (
          <button
            type="button"
            onClick={() => {
              onInteract?.();
              onNext();
            }}
            className="btn-pink px-7 py-2 rounded-full text-sm font-semibold tracking-wide animate-card-in"
          >
            Continue ♥
          </button>
        )}
      </div>
    </CardShell>
  );
};

export default ScratchCard;
