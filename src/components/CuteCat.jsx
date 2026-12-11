// Cute chubby white mochi cat illustrations matching each story mood
const CuteCat = ({ mood = "intro" }) => {
  return (
    <div className="w-36 h-32 mx-auto flex items-center justify-center animate-bob select-none">
      <svg viewBox="0 0 180 150" className="w-full h-full drop-shadow-sm">
        {/* Soft floor shadow */}
        <ellipse cx="90" cy="136" rx="46" ry="8" fill="rgba(120,90,110,0.12)" />

        {/* Ears */}
        <path
          d="M52 54 C46 30, 60 22, 72 40 Z"
          fill="#ffffff"
          stroke="#4b3b42"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M128 54 C134 30, 120 22, 108 40 Z"
          fill="#ffffff"
          stroke="#4b3b42"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Inner ears */}
        <path d="M56 48 C54 35, 62 32, 68 41 Z" fill="#fbcfe8" />
        <path d="M124 48 C126 35, 118 32, 112 41 Z" fill="#fbcfe8" />

        {/* Chubby body/head */}
        <path
          d="M44 86 C42 52, 62 38, 90 38 C118 38, 138 52, 136 86 C138 118, 122 132, 90 132 C58 132, 42 118, 44 86 Z"
          fill="#ffffff"
          stroke="#4b3b42"
          strokeWidth="3"
        />

        {/* Rosy cheeks */}
        <ellipse cx="62" cy="84" rx="8" ry="4.5" fill="#fda4af" opacity="0.65" />
        <ellipse cx="118" cy="84" rx="8" ry="4.5" fill="#fda4af" opacity="0.65" />

        {/* Expressions by mood */}
        {mood === "intro" && (
          <>
            {/* Happy gentle eyes */}
            <circle cx="72" cy="72" r="4" fill="#4b3b42" />
            <circle cx="70.7" cy="70.7" r="1.4" fill="#ffffff" />
            <circle cx="108" cy="72" r="4" fill="#4b3b42" />
            <circle cx="106.7" cy="70.7" r="1.4" fill="#ffffff" />
            {/* Tiny cute ":3" smile */}
            <path
              d="M84 80 Q87 84 90 80 Q93 84 96 80"
              fill="none"
              stroke="#4b3b42"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Waving paw + little heart */}
            <ellipse
              cx="132"
              cy="96"
              rx="10"
              ry="13"
              transform="rotate(-25 132 96)"
              fill="#ffffff"
              stroke="#4b3b42"
              strokeWidth="3"
            />
            <path
              d="M148 56 C148 51, 155 51, 155 56 C155 51, 162 51, 162 56 C162 62, 155 66, 155 66 C155 66, 148 62, 148 56 Z"
              fill="#f472b6"
            />
          </>
        )}

        {(mood === "sad" || mood === "plead") && (
          <>
            {/* Big watery puppy eyes */}
            <circle cx="71" cy="72" r="6" fill="#4b3b42" />
            <circle cx="69" cy="69.5" r="2.2" fill="#ffffff" />
            <circle cx="73" cy="74" r="1" fill="#ffffff" />
            <circle cx="109" cy="72" r="6" fill="#4b3b42" />
            <circle cx="107" cy="69.5" r="2.2" fill="#ffffff" />
            <circle cx="111" cy="74" r="1" fill="#ffffff" />
            {/* Worried eyebrows */}
            <path d="M62 62 Q70 59 76 63" fill="none" stroke="#4b3b42" strokeWidth="2.3" strokeLinecap="round" />
            <path d="M118 62 Q110 59 104 63" fill="none" stroke="#4b3b42" strokeWidth="2.3" strokeLinecap="round" />
            {/* Small quivering mouth */}
            <path
              d="M84 85 Q90 80 96 85"
              fill="none"
              stroke="#4b3b42"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Little paws on desk/front */}
            <ellipse cx="70" cy="118" rx="10" ry="7" fill="#ffffff" stroke="#4b3b42" strokeWidth="2.5" />
            <ellipse cx="110" cy="118" rx="10" ry="7" fill="#ffffff" stroke="#4b3b42" strokeWidth="2.5" />
            {mood === "plead" && (
              <>
                <ellipse cx="64" cy="81" rx="2.5" ry="4" fill="#93c5fd" />
                <ellipse cx="116" cy="81" rx="2.5" ry="4" fill="#93c5fd" />
              </>
            )}
          </>
        )}

        {mood === "cry" && (
          <>
            {/* Tightly shut crying eyes */}
            <path d="M64 70 L76 74 L64 78" fill="none" stroke="#4b3b42" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M116 70 L104 74 L116 78" fill="none" stroke="#4b3b42" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Tear streams */}
            <path d="M66 79 Q63 92 65 102" fill="none" stroke="#93c5fd" strokeWidth="4" strokeLinecap="round" />
            <path d="M114 79 Q117 92 115 102" fill="none" stroke="#93c5fd" strokeWidth="4" strokeLinecap="round" />
            {/* Open wobbly mouth */}
            <ellipse cx="90" cy="88" rx="6" ry="5" fill="#fda4af" stroke="#4b3b42" strokeWidth="2.3" />
          </>
        )}

        {mood === "corner" && (
          <>
            {/* Sad eyes + chocolate bar */}
            <circle cx="71" cy="72" r="5" fill="#4b3b42" />
            <circle cx="69.5" cy="70" r="1.8" fill="#ffffff" />
            <circle cx="109" cy="72" r="5" fill="#4b3b42" />
            <circle cx="107.5" cy="70" r="1.8" fill="#ffffff" />
            <path d="M84 85 Q90 81 96 85" fill="none" stroke="#4b3b42" strokeWidth="2.4" strokeLinecap="round" />
            {/* Holding chocolate */}
            <rect x="76" y="96" width="28" height="22" rx="4" fill="#7c4a32" stroke="#4b3b42" strokeWidth="2.2" />
            <rect x="76" y="106" width="28" height="12" rx="2" fill="#f472b6" opacity="0.9" />
            <ellipse cx="70" cy="108" rx="8" ry="6" fill="#ffffff" stroke="#4b3b42" strokeWidth="2.4" />
            <ellipse cx="110" cy="108" rx="8" ry="6" fill="#ffffff" stroke="#4b3b42" strokeWidth="2.4" />
          </>
        )}

        {mood === "beg" && (
          <>
            {/* Sparkly big pleading eyes */}
            <circle cx="71" cy="71" r="6.5" fill="#4b3b42" />
            <circle cx="68.5" cy="68.5" r="2.5" fill="#ffffff" />
            <circle cx="73" cy="73.5" r="1.2" fill="#ffffff" />
            <circle cx="109" cy="71" r="6.5" fill="#4b3b42" />
            <circle cx="106.5" cy="68.5" r="2.5" fill="#ffffff" />
            <circle cx="111" cy="73.5" r="1.2" fill="#ffffff" />
            <path d="M84 83 Q87 86 90 83 Q93 86 96 83" fill="none" stroke="#4b3b42" strokeWidth="2.3" strokeLinecap="round" />
            {/* Clasped pleading paws */}
            <ellipse cx="83" cy="106" rx="8" ry="9" fill="#ffffff" stroke="#4b3b42" strokeWidth="2.4" />
            <ellipse cx="97" cy="106" rx="8" ry="9" fill="#ffffff" stroke="#4b3b42" strokeWidth="2.4" />
          </>
        )}

        {mood === "tissue" && (
          <>
            {/* Teary eyes */}
            <circle cx="71" cy="72" r="5" fill="#4b3b42" />
            <circle cx="69.5" cy="70" r="1.8" fill="#ffffff" />
            <circle cx="109" cy="72" r="5" fill="#4b3b42" />
            <circle cx="107.5" cy="70" r="1.8" fill="#ffffff" />
            <ellipse cx="65" cy="80" rx="2.5" ry="4" fill="#93c5fd" />
            <ellipse cx="115" cy="80" rx="2.5" ry="4" fill="#93c5fd" />
            <path d="M85 85 Q90 82 95 85" fill="none" stroke="#4b3b42" strokeWidth="2.4" strokeLinecap="round" />
            {/* Tissue box */}
            <rect x="72" y="106" width="36" height="20" rx="4" fill="#fbcfe8" stroke="#4b3b42" strokeWidth="2.2" />
            <path d="M83 106 Q90 92 98 106 Z" fill="#ffffff" stroke="#4b3b42" strokeWidth="2" />
          </>
        )}
      </svg>
    </div>
  );
};

export default CuteCat;
