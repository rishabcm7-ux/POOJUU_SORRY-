import CardShell from "./CardShell";
import CuteCat from "./CuteCat";

const IntroCard = ({ onNext }) => {
  return (
    <CardShell>
      {/* Inner pink card stage */}
      <div className="rounded-2xl bg-gradient-to-b from-[#fff5f8] to-[#fcd9e6] border border-pink-100 py-5 px-4 mb-5 shadow-inner">
        <CuteCat mood="intro" />
      </div>

      <h2 className="font-hand text-[38px] font-bold text-[#5a3b42] leading-tight">
        Hey Pooja
      </h2>

      <p className="text-xs sm:text-sm text-[#84666e] mt-2 mb-6 leading-relaxed px-2">
        Can we talk for a moment? There&apos;s something important I want to tell you.
      </p>

      <button
        type="button"
        onClick={onNext}
        className="btn-pink px-8 py-2.5 rounded-full text-sm font-semibold tracking-wide"
      >
        Continue ♥
      </button>
    </CardShell>
  );
};

export default IntroCard;
