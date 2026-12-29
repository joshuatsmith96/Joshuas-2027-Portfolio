export default function PressPicture() {
  return (
    <svg
      viewBox="0 0 400 250"
      role="img"
      aria-label="An online order sends a job ticket to the printer and a file to the press"
      preserveAspectRatio="xMidYMid slice"
      className="block size-full bg-[#e1eafc] dark:bg-[#0b1a38]"
    >
      <g className="fill-none stroke-[#14b8a6] stroke-3 dark:stroke-[#2fe3cf]">
        <path d="M150 125h45M195 125V72h48M195 125v53h48" />
      </g>
      <path
        d="M240 64l14 8-14 8zM240 170l14 8-14 8z"
        className="fill-[#14b8a6] dark:fill-[#2fe3cf]"
      />
      <g className="fill-[#a9c0f0] dark:fill-[#2a4680]">
        <rect x="34" y="70" width="116" height="110" rx="10" />
        <path d="M276 28h74v24h-74z" />
        <rect x="262" y="50" width="102" height="40" rx="5" />
        <path d="M262 150h38l10 12h54v54H262z" />
      </g>
      <g className="fill-[#5b8cff]">
        <path d="M34 80a10 10 0 0 1 10-10h96a10 10 0 0 1 10 10v10H34z" />
        <rect x="48" y="104" width="38" height="38" rx="5" />
      </g>
      <path d="M98 110h38M98 122h26" className="stroke-[#5b8cff] stroke-5" />
      <rect x="48" y="154" width="88" height="14" rx="7" fill="#2fe3cf" />
      <path d="M278 74h70v36h-70z" fill="#ffffff" />
      <path d="M288 86h40M288 97h28" stroke="#0b1a38" strokeWidth="4" />
      <rect x="292" y="172" width="42" height="32" fill="#ffffff" />
      <rect x="292" y="172" width="42" height="11" fill="#2fe3cf" />
    </svg>
  );
}
