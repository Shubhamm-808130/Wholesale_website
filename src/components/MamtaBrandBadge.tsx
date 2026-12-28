interface MamtaBrandBadgeProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function MamtaBrandBadge({ size = 'md', className = '' }: MamtaBrandBadgeProps) {
  const dimensions =
    size === 'sm'
      ? 'h-10 w-auto'
      : size === 'lg'
        ? 'h-20 sm:h-24 w-auto'
        : 'h-14 w-auto';

  return (
    <svg
      viewBox="0 0 340 130"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="KT Food's Mamta Brand"
      className={`${dimensions} select-none ${className}`}
    >
      {/* Outer dark shadow */}
      <rect x="10" y="34" width="320" height="68" rx="34" fill="#1C1009" />
      <ellipse cx="170" cy="68" rx="112" ry="54" fill="#1C1009" />

      {/* Golden outer rim */}
      <rect x="8" y="30" width="320" height="66" rx="33" fill="#F2C85B" />
      <ellipse cx="168" cy="63" rx="110" ry="53" fill="#F2C85B" />

      {/* Red side wings */}
      <rect x="14" y="36" width="308" height="54" rx="27" fill="#D41C24" />

      {/* Cream inner oval */}
      <ellipse
        cx="168"
        cy="63"
        rx="102"
        ry="46"
        fill="#FFFDF5"
        stroke="#E9B949"
        strokeWidth="3"
      />

      {/* "kt" italic bold */}
      <text
        x="154"
        y="40"
        textAnchor="end"
        fill="#1C1009"
        fontFamily="'Plus Jakarta Sans', 'Noto Sans', sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="24"
        letterSpacing="-1"
      >
        kt
      </text>

      {/* "FOOD'S" */}
      <text
        x="158"
        y="40"
        textAnchor="start"
        fill="#1C1009"
        fontFamily="'Plus Jakarta Sans', 'Noto Sans', sans-serif"
        fontWeight="800"
        fontSize="9"
        letterSpacing="0.8"
      >
        FOOD&apos;S
      </text>

      {/* "MAMTA" in rich green serif */}
      <text
        x="168"
        y="74"
        textAnchor="middle"
        fill="#3F8E2F"
        fontFamily="'Playfair Display', Georgia, serif"
        fontWeight="800"
        fontSize="36"
        letterSpacing="1.5"
      >
        MAMTA
      </text>

      {/* Decorative lines + "BRAND" */}
      <line x1="94" y1="88" x2="124" y2="88" stroke="#6E5233" strokeWidth="1.4" />
      <text
        x="168"
        y="92"
        textAnchor="middle"
        fill="#1C1009"
        fontFamily="'Playfair Display', Georgia, serif"
        fontWeight="700"
        fontSize="12"
        letterSpacing="4.5"
      >
        BRAND
      </text>
      <line x1="212" y1="88" x2="242" y2="88" stroke="#6E5233" strokeWidth="1.4" />
    </svg>
  );
}
