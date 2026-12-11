const CardShell = ({ children, className = "" }) => {
  return (
    <div
      className={`relative bg-[#fff8f5]/95 backdrop-blur-md rounded-[26px] border border-pink-100/90 shadow-[0_18px_45px_rgba(185,115,135,0.16)] px-7 py-8 sm:px-9 sm:py-9 w-full max-w-[390px] text-center animate-card-in ${className}`}
    >
      {/* Top-left cute cherry blossom flower */}
      <div className="absolute -top-3.5 -left-3.5 pointer-events-none select-none">
        <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
          <g transform="translate(20,20)">
            <ellipse cx="0" cy="-9" rx="5.2" ry="7.5" fill="#f8a5be" />
            <ellipse cx="8.5" cy="-2.8" rx="5.2" ry="7.5" transform="rotate(72)" fill="#f48fb1" />
            <ellipse cx="5.3" cy="7.3" rx="5.2" ry="7.5" transform="rotate(144)" fill="#f8a5be" />
            <ellipse cx="-5.3" cy="7.3" rx="5.2" ry="7.5" transform="rotate(216)" fill="#f48fb1" />
            <ellipse cx="-8.5" cy="-2.8" rx="5.2" ry="7.5" transform="rotate(288)" fill="#f8a5be" />
            <circle cx="0" cy="0" r="4" fill="#ffe680" />
            <circle cx="-1" cy="-1" r="0.9" fill="#d97706" />
            <circle cx="1.2" cy="0.8" r="0.9" fill="#d97706" />
          </g>
        </svg>
      </div>

      {/* Top-right tilted striped pink washi tape */}
      <div
        className="washi-tape absolute -top-3 right-6 w-24 h-6 rounded-[3px] rotate-[4deg] pointer-events-none"
        aria-hidden="true"
      />

      {children}
    </div>
  );
};

export default CardShell;
