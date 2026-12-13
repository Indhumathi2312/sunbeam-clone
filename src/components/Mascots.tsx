const SCALLOPED_SUN_PATH =
  "M 133.40 70.00 C 133.40 72.52 128.56 73.24 128.32 75.74 C 128.07 78.25 132.67 79.90 132.18 82.37 C 131.69 84.84 126.81 84.60 126.08 87.01 C 125.35 89.42 129.54 91.94 128.57 94.26 C 127.61 96.59 122.87 95.41 121.68 97.62 C 120.49 99.84 124.11 103.13 122.72 105.22 C 121.32 107.31 116.89 105.23 115.30 107.18 C 113.70 109.12 116.61 113.05 114.83 114.83 C 113.05 116.61 109.12 113.70 107.18 115.30 C 105.23 116.89 107.31 121.32 105.22 122.72 C 103.13 124.11 99.84 120.49 97.62 121.68 C 95.41 122.87 96.59 127.61 94.26 128.57 C 91.94 129.54 89.42 125.35 87.01 126.08 C 84.60 126.81 84.84 131.69 82.37 132.18 C 79.90 132.67 78.25 128.07 75.74 128.32 C 73.24 128.56 72.52 133.40 70.00 133.40 C 67.48 133.40 66.76 128.56 64.26 128.32 C 61.75 128.07 60.10 132.67 57.63 132.18 C 55.16 131.69 55.40 126.81 52.99 126.08 C 50.58 125.35 48.06 129.54 45.74 128.57 C 43.41 127.61 44.59 122.87 42.38 121.68 C 40.16 120.49 36.87 124.11 34.78 122.72 C 32.69 121.32 34.77 116.89 32.82 115.30 C 30.88 113.70 26.95 116.61 25.17 114.83 C 23.39 113.05 26.30 109.12 24.70 107.18 C 23.11 105.23 18.68 107.31 17.28 105.22 C 15.89 103.13 19.51 99.84 18.32 97.62 C 17.13 95.41 12.39 96.59 11.43 94.26 C 10.46 91.94 14.65 89.42 13.92 87.01 C 13.19 84.60 8.31 84.84 7.82 82.37 C 7.33 79.90 11.93 78.25 11.68 75.74 C 11.44 73.24 6.60 72.52 6.60 70.00 C 6.60 67.48 11.44 66.76 11.68 64.26 C 11.93 61.75 7.33 60.10 7.82 57.63 C 8.31 55.16 13.19 55.40 13.92 52.99 C 14.65 50.58 10.46 48.06 11.43 45.74 C 12.39 43.41 17.13 44.59 18.32 42.38 C 19.51 40.16 15.89 36.87 17.28 34.78 C 18.68 32.69 23.11 34.77 24.70 32.82 C 26.30 30.88 23.39 26.95 25.17 25.17 C 26.95 23.39 30.88 26.30 32.82 24.70 C 34.77 23.11 32.69 18.68 34.78 17.28 C 36.87 15.89 40.16 19.51 42.38 18.32 C 44.59 17.13 43.41 12.39 45.74 11.43 C 48.06 10.46 50.58 14.65 52.99 13.92 C 55.40 13.19 55.16 8.31 57.63 7.82 C 60.10 7.33 61.75 11.93 64.26 11.68 C 66.76 11.44 67.48 6.60 70.00 6.60 C 72.52 6.60 73.24 11.44 75.74 11.68 C 78.25 11.93 79.90 7.33 82.37 7.82 C 84.84 8.31 84.60 13.19 87.01 13.92 C 89.42 14.65 91.94 10.46 94.26 11.43 C 96.59 12.39 95.41 17.13 97.62 18.32 C 99.84 19.51 103.13 15.89 105.22 17.28 C 107.31 18.68 105.23 23.11 107.18 24.70 C 109.12 26.30 113.05 23.39 114.83 25.17 C 116.61 26.95 113.70 30.88 115.30 32.82 C 116.89 34.77 121.32 32.69 122.72 34.78 C 124.11 36.87 120.49 40.16 121.68 42.38 C 122.87 44.59 127.61 43.41 128.57 45.74 C 129.54 48.06 125.35 50.58 126.08 52.99 C 126.81 55.40 131.69 55.16 132.18 57.63 C 132.67 60.10 128.07 61.75 128.32 64.26 C 128.56 66.76 133.40 67.48 133.40 70.00 Z";

/**
 * Shared 32-lobe scalloped lime sun body with unique SVG defs IDs per instance
 * so multiple sun mascots on the page do not share gradient/mask references.
 */
function ScallopedLimeSun({
  idPrefix,
  grainSeed,
  eyePathLeft,
  eyePathRight,
  mouthPath,
  faceClassName,
  className = "",
  ariaLabel,
  shadowClassName,
}: {
  idPrefix: string;
  grainSeed: number;
  eyePathLeft: string;
  eyePathRight: string;
  mouthPath: string;
  faceClassName: string;
  className?: string;
  ariaLabel: string;
  shadowClassName: string;
}) {
  const gradId = `${idPrefix}LimeGrad`;
  const grainId = `${idPrefix}LimeGrain`;
  const maskId = `${idPrefix}SunMask`;

  return (
    <svg
      viewBox="0 0 140 140"
      className={`h-full w-full ${shadowClassName} ${className}`}
      aria-label={ariaLabel}
    >
      <defs>
        <linearGradient id={gradId} x1="16%" y1="12%" x2="88%" y2="88%">
          <stop offset="0%" stopColor="#e5fe5d" />
          <stop offset="42%" stopColor="#caf73a" />
          <stop offset="78%" stopColor="#a7eb26" />
          <stop offset="100%" stopColor="#82d917" />
        </linearGradient>
        <filter id={grainId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="3"
            seed={grainSeed}
            result="noise"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.85  0 0 0 0.24 -0.06"
          />
        </filter>
        <mask id={maskId}>
          <rect x="0" y="0" width="140" height="140" fill="#000000" />
          <g className="animate-sun-rays">
            <path d={SCALLOPED_SUN_PATH} fill="#ffffff" />
          </g>
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        <rect x="0" y="0" width="140" height="140" fill={`url(#${gradId})`} />
        <rect
          x="0"
          y="0"
          width="140"
          height="140"
          fill="#ffffff"
          filter={`url(#${grainId})`}
        />
      </g>

      <g className={faceClassName}>
        <path
          d={eyePathLeft}
          fill="none"
          stroke="#4a5d07"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <path
          d={eyePathRight}
          fill="none"
          stroke="#4a5d07"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <path
          d={mouthPath}
          fill="none"
          stroke="#4a5d07"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function HeroYellowMascot({ className = "" }: { className?: string }) {
  return (
    <ScallopedLimeSun
      idPrefix="sunbeamHero"
      grainSeed={7}
      eyePathLeft="M50 63 C53 51, 64 51, 67 63"
      eyePathRight="M73 63 C76 51, 87 51, 90 63"
      mouthPath="M54 74 C59 95, 81 95, 86 74"
      faceClassName="animate-sun-face"
      className={className}
      ariaLabel="Sunbeam scalloped lime sun mascot"
      shadowClassName="drop-shadow-[0_10px_22px_rgba(148,224,24,0.2)]"
    />
  );
}

export function IntegrationsHubMascot({
  className = "",
}: {
  className?: string;
}) {
  return (
    <ScallopedLimeSun
      idPrefix="sunbeamHub"
      grainSeed={13}
      eyePathLeft="M50 47 C53 35, 64 35, 67 47"
      eyePathRight="M73 47 C76 35, 87 35, 90 47"
      mouthPath="M54 58 C59 79, 81 79, 86 58"
      faceClassName="animate-hub-face"
      className={className}
      ariaLabel="Sunbeam central hub mascot"
      shadowClassName="drop-shadow-[0_12px_28px_rgba(148,224,24,0.28)]"
    />
  );
}

export function FooterGreenMascot({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 112 112"
      className={`h-full w-full drop-shadow-[0_10px_22px_rgba(163,230,53,0.28)] ${className}`}
      aria-label="Mr. Green smiley mascot"
    >
      <defs>
        <linearGradient id="mrGreenGrad" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#dbfc74" />
          <stop offset="55%" stopColor="#ccf062" />
          <stop offset="100%" stopColor="#86efac" />
        </linearGradient>
      </defs>
      <g transform="rotate(10 56 56)">
        <rect
          x="16"
          y="16"
          width="80"
          height="80"
          rx="26"
          fill="url(#mrGreenGrad)"
        />
        <path
          d="M37 49 C40 43, 46 43, 49 49"
          fill="none"
          stroke="#1f3a2e"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M63 49 C66 43, 72 43, 75 49"
          fill="none"
          stroke="#1f3a2e"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M44 63 C50 71, 62 71, 68 63"
          fill="none"
          stroke="#1f3a2e"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
