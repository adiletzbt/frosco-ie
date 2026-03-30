export function FroscoLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 50"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sky blue arc */}
      <path
        d="M10 25C10 14.507 18.507 6 29 6h122c10.493 0 19 8.507 19 19"
        stroke="#6EC6EA"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Lime green wave */}
      <path
        d="M5 38c15-8 30 8 45 0s30-8 45 0 30 8 45 0 30-8 40 0"
        stroke="#8DC63F"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* FROSCO text */}
      <text
        x="90"
        y="30"
        textAnchor="middle"
        fill="#1A5C2A"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="24"
        letterSpacing="2"
      >
        FROSCO
      </text>
    </svg>
  )
}
