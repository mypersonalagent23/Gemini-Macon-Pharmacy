interface MaconLogoProps {
  variant?: "header" | "footer";
}

export function MaconLogo({ variant = "header" }: MaconLogoProps) {
  const wordColor = variant === "footer" ? "#FFFFFF" : "#A30B0E";
  const boxFill = variant === "footer" ? "#FFFFFF" : "#1A428A";
  const mortarFill = variant === "footer" ? "#1A428A" : "#FFFFFF";
  const rxFill = variant === "footer" ? "#FFFFFF" : "#1A428A";
  const pestleStroke = variant === "footer" ? "#FFFFFF" : "#1A428A";

  return (
    <svg
      className={
        variant === "footer" ? "brand-svg brand-svg--footer" : "brand-svg"
      }
      viewBox="0 0 436 74"
      role="img"
      aria-label="Macon Pharmacy"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left wordmark: MACON */}
      <text
        x="2"
        y="50"
        fill={wordColor}
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="800"
        fontSize="36"
        letterSpacing="1.2"
      >
        MACON
      </text>

      {/* Center Heritage Blue rounded square + Mortar & Pestle + Rx */}
      <g transform="translate(148, 4)">
        {/* Main blue rounded badge */}
        <rect x="0" y="10" width="54" height="54" rx="7" fill={boxFill} />

        {/* Protruding pestle top */}
        <ellipse
          cx="35"
          cy="11"
          rx="5.5"
          ry="7.5"
          fill={mortarFill}
          stroke={pestleStroke}
          strokeWidth="2.2"
        />
        {/* Pestle neck */}
        <path
          d="M31.5 17.5 L29.5 23 L37.5 23 L36.5 17.5 Z"
          fill={mortarFill}
        />

        {/* Mortar rim */}
        <rect x="10" y="21" width="34" height="6" rx="3" fill={mortarFill} />

        {/* Mortar body */}
        <path
          d="M14 26 L40 26 L37 45 C36.5 48.5 34.5 51 31.5 52 L22.5 52 C19.5 51 17.5 48.5 17 45 Z"
          fill={mortarFill}
        />

        {/* Mortar base */}
        <rect x="11" y="51" width="32" height="6.5" rx="3.2" fill={mortarFill} />

        {/* Centered Rx symbol */}
        <text
          x="19.5"
          y="42"
          fill={rxFill}
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="800"
          fontSize="16"
        >
          R
        </text>
        <text
          x="29.5"
          y="48"
          fill={rxFill}
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="800"
          fontSize="12.5"
        >
          X
        </text>
      </g>

      {/* Right wordmark: PHARMACY */}
      <text
        x="212"
        y="50"
        fill={wordColor}
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="800"
        fontSize="36"
        letterSpacing="1.2"
      >
        PHARMACY
      </text>
    </svg>
  );
}
