/** Full-screen loader: an envelope opens and a task sheet rises out of it. */
export function EnvelopeLoader({ label = 'Loading Triago…' }: { label?: string }) {
  return (
    <div className="loading" role="status" aria-live="polite">
      <svg className="envelope" viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
        <defs>
          {/* The sheet is cut off at the envelope's bottom edge while it slides in and out. */}
          <clipPath id="envelope-sheet-clip">
            <rect x="0" y="0" width="120" height="104" />
          </clipPath>
        </defs>

        <rect className="envelope-back" x="14" y="52" width="92" height="54" rx="6" />
        {/* Open flap: folded up behind the sheet. */}
        <path className="envelope-flap envelope-flap-back" d="M14 52 L55 80 Q60 83.5 65 80 L106 52 Z" />
        <g clipPath="url(#envelope-sheet-clip)">
          <g className="envelope-sheet">
            <rect x="30" y="26" width="60" height="64" rx="5" />
            <line x1="41" y1="41" x2="79" y2="41" />
            <line x1="41" y1="52" x2="79" y2="52" />
            <line x1="50" y1="63" x2="70" y2="63" />
          </g>
        </g>
        <path
          className="envelope-pocket"
          d="M14 104 L55 74 Q60 70.5 65 74 L106 104 V100 a6 6 0 0 1 -6 6 H20 a6 6 0 0 1 -6 -6 Z"
        />
        {/* Closed flap: lies over the front, then folds up and hands over to the open flap. */}
        <path className="envelope-flap envelope-flap-front" d="M14 52 L55 80 Q60 83.5 65 80 L106 52 Z" />
      </svg>
      <span className="loading-label">{label}</span>
    </div>
  );
}
