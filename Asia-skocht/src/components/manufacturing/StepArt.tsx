/**
 * Minimal line-art for each manufacturing stage. Placeholder media until real
 * factory photography or video is supplied (see data in locales/*.manufacturing).
 */
const common = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function StepArt({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 320 220" className="h-full w-full text-text/70" aria-hidden>
      <defs>
        <linearGradient id={`sa-${step}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {step === 0 && (
        <g {...common}>
          <rect x="60" y="110" width="80" height="70" rx="6" />
          <rect x="150" y="90" width="110" height="90" rx="6" />
          <path d="M150 120h110M150 150h110" opacity=".5" />
          <circle cx="100" cy="80" r="22" stroke={`url(#sa-${step})`} strokeWidth="3" />
          <path d="M90 80h20M100 70v20" stroke="var(--accent)" />
        </g>
      )}
      {step === 1 && (
        <g {...common}>
          <circle cx="90" cy="110" r="38" />
          <circle cx="90" cy="110" r="10" />
          <circle cx="230" cy="110" r="38" />
          <circle cx="230" cy="110" r="10" />
          <path d="M90 72h140M90 148h140" />
          <path d="M120 72h80" stroke={`url(#sa-${step})`} strokeWidth="6" />
          <path d="M160 40v22M150 52l10 10 10-10" stroke="var(--accent)" />
        </g>
      )}
      {step === 2 && (
        <g {...common}>
          <ellipse cx="160" cy="110" rx="34" ry="78" />
          <ellipse cx="160" cy="110" rx="12" ry="28" />
          {[46, 58, 70].map((r) => (
            <ellipse key={r} cx="160" cy="110" rx={r * 0.44} ry={r} opacity=".35" />
          ))}
          <path d="M160 32h110v156H160" />
          <path d="M270 32v156" stroke={`url(#sa-${step})`} strokeWidth="4" />
        </g>
      )}
      {step === 3 && (
        <g {...common}>
          <rect x="40" y="90" width="240" height="40" rx="20" />
          {[100, 160, 220].map((x) => (
            <path key={x} d={`M${x} 70v80`} stroke="var(--accent)" strokeDasharray="4 5" />
          ))}
          <circle cx="160" cy="45" r="14" />
          <path d="M150 55l-12 20M170 55l12 20" />
        </g>
      )}
      {step === 4 && (
        <g {...common}>
          <circle cx="140" cy="110" r="52" />
          <circle cx="140" cy="110" r="20" />
          <circle cx="215" cy="140" r="32" stroke={`url(#sa-${step})`} strokeWidth="3" />
          <path d="M238 163l28 28" stroke="var(--accent)" strokeWidth="3" />
          <path d="M200 140l10 10 18-20" stroke="var(--accent)" />
        </g>
      )}
      {step === 5 && (
        <g {...common}>
          <path d="M70 100l90-40 90 40v80l-90 30-90-30z" />
          <path d="M70 100l90 30 90-30M160 130v80" />
          <path d="M115 80l90 40" stroke={`url(#sa-${step})`} strokeWidth="6" />
          <path d="M20 190h60M30 200h40" opacity=".5" />
        </g>
      )}
    </svg>
  );
}
