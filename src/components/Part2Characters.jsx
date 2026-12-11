// Expressive cute vector characters for Part 2 (Interactive Apology Card)
const Part2Characters = ({ stage = 0, accepted = false }) => {
  if (accepted) {
    // Two happy hugging bears/cats with a glowing heart above
    return (
      <div className="w-44 h-36 mx-auto flex items-center justify-center animate-bob select-none">
        <svg viewBox="0 0 220 160" className="w-full h-full drop-shadow-sm">
          {/* Glowing floating heart above */}
          <path
            d="M110 26 C110 18, 99 16, 99 24 C99 32, 110 38, 110 38 C110 38, 121 32, 121 24 C121 16, 110 18, 110 26 Z"
            fill="#f43f5e"
          />
          <circle cx="84" cy="24" r="3" fill="#fda4af" />
          <circle cx="136" cy="24" r="3" fill="#fda4af" />

          {/* Left warm-brown bear */}
          <circle cx="62" cy="56" r="10" fill="#d6a374" stroke="#5b3e2b" strokeWidth="2.5" />
          <circle cx="96" cy="54" r="10" fill="#d6a374" stroke="#5b3e2b" strokeWidth="2.5" />
          <ellipse cx="82" cy="96" rx="34" ry="38" fill="#e5b88b" stroke="#5b3e2b" strokeWidth="2.5" />
          {/* Happy closed eyes */}
          <path d="M67 84 Q72 79 77 84" fill="none" stroke="#5b3e2b" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M87 84 Q92 79 97 84" fill="none" stroke="#5b3e2b" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="64" cy="92" rx="5.5" ry="3.5" fill="#fb7185" opacity="0.55" />
          <path d="M77 95 Q82 100 87 95" fill="none" stroke="#5b3e2b" strokeWidth="2.2" strokeLinecap="round" />

          {/* Right cream bear/kitty */}
          <circle cx="124" cy="54" r="10" fill="#fff7ed" stroke="#5b3e2b" strokeWidth="2.5" />
          <circle cx="158" cy="56" r="10" fill="#fff7ed" stroke="#5b3e2b" strokeWidth="2.5" />
          <ellipse cx="138" cy="96" rx="34" ry="38" fill="#fffaf3" stroke="#5b3e2b" strokeWidth="2.5" />
          <path d="M123 84 Q128 79 133 84" fill="none" stroke="#5b3e2b" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M143 84 Q148 79 153 84" fill="none" stroke="#5b3e2b" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="156" cy="92" rx="5.5" ry="3.5" fill="#fb7185" opacity="0.55" />
          <path d="M133 95 Q138 100 143 95" fill="none" stroke="#5b3e2b" strokeWidth="2.2" strokeLinecap="round" />

          {/* Hugging arms + center heart */}
          <ellipse cx="110" cy="112" rx="14" ry="9" fill="#e5b88b" stroke="#5b3e2b" strokeWidth="2.2" />
          <path
            d="M110 105 C110 100, 102 100, 102 105 C102 110, 110 115, 110 115 C110 115, 118 110, 118 105 C118 100, 110 100, 110 105 Z"
            fill="#fb7185"
          />
        </svg>
      </div>
    );
  }

  if (stage === 0) {
    // Stage 0: Cute orange/peach bear holding a tiny heart
    return (
      <div className="w-36 h-32 mx-auto flex items-center justify-center animate-bob select-none">
        <svg viewBox="0 0 180 150" className="w-full h-full drop-shadow-sm">
          <ellipse cx="90" cy="138" rx="42" ry="7" fill="rgba(100,90,140,0.12)" />
          <circle cx="56" cy="46" r="12" fill="#f7b277" stroke="#5b3e2b" strokeWidth="2.8" />
          <circle cx="124" cy="46" r="12" fill="#f7b277" stroke="#5b3e2b" strokeWidth="2.8" />
          <circle cx="56" cy="46" r="6" fill="#fed7aa" />
          <circle cx="124" cy="46" r="6" fill="#fed7aa" />

          <path
            d="M46 84 C44 48, 66 36, 90 36 C114 36, 136 48, 134 84 C135 118, 118 132, 90 132 C62 132, 45 118, 46 84 Z"
            fill="#fbbf84"
            stroke="#5b3e2b"
            strokeWidth="2.8"
          />
          <ellipse cx="90" cy="90" rx="22" ry="15" fill="#fff3e6" />
          <circle cx="71" cy="71" r="5.5" fill="#4b3224" />
          <circle cx="69.2" cy="69" r="2" fill="#ffffff" />
          <circle cx="109" cy="71" r="5.5" fill="#4b3224" />
          <circle cx="107.2" cy="69" r="2" fill="#ffffff" />

          <ellipse cx="59" cy="82" rx="7" ry="4" fill="#fb7185" opacity="0.55" />
          <ellipse cx="121" cy="82" rx="7" ry="4" fill="#fb7185" opacity="0.55" />
          <path d="M84 88 Q90 84 96 88" fill="none" stroke="#5b3e2b" strokeWidth="2.4" strokeLinecap="round" />

          {/* Tiny floating heart held in front */}
          <path
            d="M90 105 C90 99, 80 98, 80 105 C80 112, 90 118, 90 118 C90 118, 100 112, 100 105 C100 98, 90 99, 90 105 Z"
            fill="#f43f5e"
          />
          <ellipse cx="72" cy="112" rx="9" ry="7" fill="#fbbf84" stroke="#5b3e2b" strokeWidth="2.4" />
          <ellipse cx="108" cy="112" rx="9" ry="7" fill="#fbbf84" stroke="#5b3e2b" strokeWidth="2.4" />
        </svg>
      </div>
    );
  }

  if (stage === 1) {
    // Stage 1: Shy blushing bunny peeking over a soft pink cushion
    return (
      <div className="w-36 h-32 mx-auto flex items-center justify-center animate-bob select-none">
        <svg viewBox="0 0 180 150" className="w-full h-full drop-shadow-sm">
          {/* Long bunny ears */}
          <ellipse cx="66" cy="38" rx="11" ry="26" transform="rotate(-12 66 38)" fill="#f3d5b5" stroke="#5b3e2b" strokeWidth="2.8" />
          <ellipse cx="114" cy="38" rx="11" ry="26" transform="rotate(12 114 38)" fill="#f3d5b5" stroke="#5b3e2b" strokeWidth="2.8" />
          <ellipse cx="66" cy="40" rx="5.5" ry="17" transform="rotate(-12 66 40)" fill="#fbcfe8" />
          <ellipse cx="114" cy="40" rx="5.5" ry="17" transform="rotate(12 114 40)" fill="#fbcfe8" />

          {/* Face */}
          <ellipse cx="90" cy="84" rx="40" ry="34" fill="#fff8f0" stroke="#5b3e2b" strokeWidth="2.8" />
          <circle cx="72" cy="76" r="5" fill="#4b3224" />
          <circle cx="70.5" cy="74" r="1.8" fill="#ffffff" />
          <circle cx="108" cy="76" r="5" fill="#4b3224" />
          <circle cx="106.5" cy="74" r="1.8" fill="#ffffff" />
          <ellipse cx="61" cy="86" rx="7" ry="4" fill="#fda4af" opacity="0.7" />
          <ellipse cx="119" cy="86" rx="7" ry="4" fill="#fda4af" opacity="0.7" />
          <path d="M85 86 Q90 90 95 86" fill="none" stroke="#5b3e2b" strokeWidth="2.3" strokeLinecap="round" />

          {/* Pink heart cushion */}
          <rect x="44" y="102" width="92" height="32" rx="16" fill="#fbcfe8" stroke="#e48ea9" strokeWidth="2.4" />
          <path
            d="M90 114 C90 110, 83 110, 83 114 C83 119, 90 123, 90 123 C90 123, 97 119, 97 114 C97 110, 90 110, 90 114 Z"
            fill="#f43f5e"
          />
        </svg>
      </div>
    );
  }

  if (stage === 2) {
    // Stage 2: Sad crying kitty under rainy clouds
    return (
      <div className="w-36 h-32 mx-auto flex items-center justify-center animate-bob select-none">
        <svg viewBox="0 0 180 150" className="w-full h-full drop-shadow-sm">
          {/* Cute pink/white headband & big watery eyes */}
          <path d="M46 72 C46 42, 134 42, 134 72 C136 112, 118 128, 90 128 C62 128, 44 112, 46 72 Z" fill="#fff5f7" stroke="#5b3e2b" strokeWidth="2.8" />
          <path d="M52 56 Q90 36 128 56" fill="none" stroke="#f9a8d4" strokeWidth="10" strokeLinecap="round" />

          {/* Big shiny puppy eyes */}
          <circle cx="71" cy="76" r="8" fill="#3b2f35" />
          <circle cx="68" cy="72.5" r="3" fill="#ffffff" />
          <circle cx="74" cy="79" r="1.5" fill="#ffffff" />
          <circle cx="109" cy="76" r="8" fill="#3b2f35" />
          <circle cx="106" cy="72.5" r="3" fill="#ffffff" />
          <circle cx="112" cy="79" r="1.5" fill="#ffffff" />

          {/* Teardrops */}
          <ellipse cx="64" cy="90" rx="3" ry="5" fill="#60a5fa" />
          <ellipse cx="116" cy="90" rx="3" ry="5" fill="#60a5fa" />
          <ellipse cx="59" cy="92" rx="7" ry="4" fill="#fda4af" opacity="0.65" />
          <ellipse cx="121" cy="92" rx="7" ry="4" fill="#fda4af" opacity="0.65" />

          <path d="M84 96 Q90 90 96 96" fill="none" stroke="#5b3e2b" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  // Stage 3: Dramatic begging bunny/cat on knees
  return (
    <div className="w-36 h-32 mx-auto flex items-center justify-center animate-bob select-none">
      <svg viewBox="0 0 180 150" className="w-full h-full drop-shadow-sm">
        <ellipse cx="90" cy="138" rx="45" ry="7" fill="rgba(100,80,140,0.14)" />
        {/* Long drooping ears */}
        <ellipse cx="54" cy="64" rx="10" ry="24" transform="rotate(24 54 64)" fill="#ffffff" stroke="#5b3e2b" strokeWidth="2.6" />
        <ellipse cx="126" cy="64" rx="10" ry="24" transform="rotate(-24 126 64)" fill="#ffffff" stroke="#5b3e2b" strokeWidth="2.6" />

        {/* Head & body */}
        <ellipse cx="90" cy="72" rx="36" ry="30" fill="#ffffff" stroke="#5b3e2b" strokeWidth="2.8" />
        <ellipse cx="90" cy="114" rx="28" ry="20" fill="#ffffff" stroke="#5b3e2b" strokeWidth="2.8" />

        {/* Crying >< eyes */}
        <path d="M66 66 L76 71 L66 76" fill="none" stroke="#5b3e2b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M114 66 L104 71 L114 76" fill="none" stroke="#5b3e2b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M68 77 Q65 92 67 104" fill="none" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M112 77 Q115 92 113 104" fill="none" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round" />

        {/* Wobbly mouth + begging paws */}
        <ellipse cx="90" cy="85" rx="5.5" ry="4.5" fill="#fda4af" stroke="#5b3e2b" strokeWidth="2.2" />
        <ellipse cx="80" cy="108" rx="8" ry="10" fill="#ffffff" stroke="#5b3e2b" strokeWidth="2.4" />
        <ellipse cx="100" cy="108" rx="8" ry="10" fill="#ffffff" stroke="#5b3e2b" strokeWidth="2.4" />
      </svg>
    </div>
  );
};

export default Part2Characters;
