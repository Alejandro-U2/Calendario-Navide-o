import React from "react";

export function PatternBackground({ day, pattern, color, isSpecial }) {
  const id = `pat-${day}-${pattern}`;
  const strokeOpacity = isSpecial ? 0.22 : 0.14;

  switch (pattern) {
    case "plaid":
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <defs>
            <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
              <rect width="24" height="6" y="4" fill={color} fillOpacity={strokeOpacity} />
              <rect width="6" height="24" x="4" fill={color} fillOpacity={strokeOpacity} />
              <line x1="0" y1="18" x2="24" y2="18" stroke={color} strokeOpacity={strokeOpacity} strokeWidth="1.5" />
              <line x1="18" y1="0" x2="18" y2="24" stroke={color} strokeOpacity={strokeOpacity} strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
      );
    case "argyle":
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <defs>
            <pattern id={id} width="28" height="36" patternUnits="userSpaceOnUse">
              <polygon points="14,0 28,18 14,36 0,18" fill={color} fillOpacity={strokeOpacity * 0.85} />
              <path
                d="M0 0 L28 36 M28 0 L0 36"
                stroke={color}
                strokeOpacity={strokeOpacity}
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
      );
    case "knit":
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <defs>
            <pattern id={id} width="20" height="16" patternUnits="userSpaceOnUse">
              <path
                d="M0 8 L5 2 L10 8 L15 2 L20 8 M0 16 L5 10 L10 16 L15 10 L20 16"
                fill="none"
                stroke={color}
                strokeOpacity={strokeOpacity * 1.2}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
      );
    case "checker":
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <defs>
            <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="12" height="12" fill={color} fillOpacity={strokeOpacity * 0.9} />
              <rect x="12" y="12" width="12" height="12" fill={color} fillOpacity={strokeOpacity * 0.9} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
      );
    case "stripes":
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <defs>
            <pattern id={id} width="16" height="16" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
              <rect width="7" height="16" fill={color} fillOpacity={strokeOpacity} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
      );
    case "dots":
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <defs>
            <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="5" cy="5" r="2.2" fill={color} fillOpacity={strokeOpacity * 1.25} />
              <circle cx="15" cy="15" r="2.2" fill={color} fillOpacity={strokeOpacity * 1.25} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
      );
    case "grand":
    default:
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <defs>
            <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M16 2 L18 14 L30 16 L18 18 L16 30 L14 18 L2 16 L14 14 Z"
                fill="#FACC15"
                fillOpacity="0.18"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
      );
  }
}

export function TileIllustration({ icon, color, isSpecial }) {
  const cls = isSpecial
    ? "w-[76px] h-[76px] sm:w-[84px] sm:h-[84px] drop-shadow-[0_7px_5px_rgba(0,0,0,0.28)]"
    : "w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] drop-shadow-[0_6px_4px_rgba(0,0,0,0.25)]";

  switch (icon) {
    case "tree":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <polygon points="32,6 16,26 48,26" fill={color} fillOpacity="0.92" />
          <polygon points="32,18 12,40 52,40" fill={color} fillOpacity="0.92" />
          <polygon points="32,30 9,52 55,52" fill={color} fillOpacity="0.92" />
          <rect x="27" y="52" width="10" height="7" rx="1.5" fill={color} fillOpacity="0.75" />
          <circle cx="32" cy="5" r="3" fill="#FACC15" />
        </svg>
      );
    case "gift":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <rect x="12" y="24" width="40" height="30" rx="3" stroke={color} strokeWidth="3.5" fill={color} fillOpacity="0.16" />
          <rect x="9" y="18" width="46" height="8" rx="2" fill={color} fillOpacity="0.9" />
          <rect x="29" y="18" width="6" height="36" fill={color} fillOpacity="0.9" />
          <path d="M32 18 C25 8, 15 10, 20 18 Z" stroke={color} strokeWidth="3" fill="none" />
          <path d="M32 18 C39 8, 49 10, 44 18 Z" stroke={color} strokeWidth="3" fill="none" />
        </svg>
      );
    case "candy":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <path d="M21 54 V25 C21 9 37 4 47 10 C52 13 54 18 54 25 V30" stroke="#1A4332" strokeOpacity="0.24" strokeWidth="16" strokeLinecap="round" />
          <path d="M21 54 V25 C21 9 37 4 47 10 C52 13 54 18 54 25 V30" stroke="#F7F1E1" strokeWidth="12" strokeLinecap="round" />
          <path d="M16 46 L26 40 M16 34 L26 28 M27 11 L33 17 M38 6 L40 14 M49 11 L43 18 M53 22 L46 24" stroke="#C82828" strokeWidth="5" strokeLinecap="round" />
          <circle cx="23" cy="54" r="3" fill="#F7F1E1" />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <path
            d="M32 8 L38.5 23.5 L55 25 L42.5 36 L46.5 52.5 L32 43.5 L17.5 52.5 L21.5 36 L9 25 L25.5 23.5 Z"
            fill={color}
            fillOpacity="0.9"
          />
          <circle cx="32" cy="31" r="4.5" fill="#F7F1E1" fillOpacity="0.55" />
        </svg>
      );
    case "train":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <rect x="10" y="26" width="32" height="18" rx="3" fill={color} fillOpacity="0.9" />
          <rect x="34" y="16" width="16" height="28" rx="2.5" fill={color} fillOpacity="0.9" />
          <rect x="14" y="15" width="7" height="11" rx="1.5" fill={color} fillOpacity="0.85" />
          <circle cx="19" cy="48" r="5" stroke={color} strokeWidth="3.5" fill="#F7F1E1" fillOpacity="0.35" />
          <circle cx="33" cy="48" r="5" stroke={color} strokeWidth="3.5" fill="#F7F1E1" fillOpacity="0.35" />
          <circle cx="46" cy="48" r="5" stroke={color} strokeWidth="3.5" fill="#F7F1E1" fillOpacity="0.35" />
          <circle cx="16" cy="10" r="2.5" fill={color} fillOpacity="0.6" />
          <circle cx="22" cy="7" r="3" fill={color} fillOpacity="0.45" />
        </svg>
      );
    case "bell":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <path
            d="M32 12 C21 12, 16 21, 16 34 L11 45 L53 45 L48 34 C48 21, 43 12, 32 12 Z"
            fill={color}
            fillOpacity="0.92"
          />
          <circle cx="32" cy="49" r="5" fill={color} fillOpacity="0.8" />
          <circle cx="32" cy="9" r="3" stroke={color} strokeWidth="2.5" />
        </svg>
      );
    case "cookie":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <circle cx="32" cy="17" r="8" fill={color} fillOpacity="0.9" />
          <path d="M14 29 L50 29 L43 37 L46 53 L36 53 L32 43 L28 53 L18 53 L21 37 Z" fill={color} fillOpacity="0.9" />
          <circle cx="29" cy="16" r="1.4" fill="#F7F1E1" />
          <circle cx="35" cy="16" r="1.4" fill="#F7F1E1" />
          <circle cx="32" cy="34" r="2" fill="#F7F1E1" />
          <circle cx="32" cy="40" r="2" fill="#F7F1E1" />
        </svg>
      );
    case "candle":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <rect x="23" y="25" width="18" height="28" rx="3" fill={color} fillOpacity="0.9" />
          <path d="M32 9 C37 15, 37 21, 32 23 C27 21, 27 15, 32 9 Z" fill="#FACC15" />
          <rect x="17" y="51" width="30" height="5" rx="2.5" fill={color} fillOpacity="0.7" />
        </svg>
      );
    case "stocking":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <path
            d="M22 14 L42 14 L42 36 C42 46, 36 52, 24 52 C17 52, 13 47, 15 41 C17 37, 22 36, 22 33 Z"
            fill={color}
            fillOpacity="0.9"
          />
          <rect x="20" y="10" width="24" height="8" rx="3" stroke={color} strokeWidth="2.5" fill="#F7F1E1" fillOpacity="0.5" />
        </svg>
      );
    case "wreath":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <circle cx="32" cy="33" r="17" stroke={color} strokeWidth="9" strokeOpacity="0.9" />
          <circle cx="32" cy="16" r="3" fill="#FACC15" />
          <circle cx="21" cy="24" r="2.5" fill="#F7F1E1" />
          <circle cx="43" cy="26" r="2.5" fill="#F7F1E1" />
          <circle cx="25" cy="46" r="2.5" fill="#F7F1E1" />
          <circle cx="39" cy="45" r="2.5" fill="#F7F1E1" />
        </svg>
      );
    case "snowflake":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <path d="M32 8 V56 M11 20 L53 44 M53 20 L11 44" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M27 13 L32 18 L37 13 M27 51 L32 46 L37 51 M14 26 L19 25 L18 19 M46 45 L45 39 L50 38"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "ornament":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <rect x="27" y="11" width="10" height="6" rx="1.5" fill={color} />
          <circle cx="32" cy="36" r="17" fill={color} fillOpacity="0.9" />
          <path d="M16 33 Q32 41 48 33" stroke="#F7F1E1" strokeWidth="2.5" strokeOpacity="0.7" fill="none" />
          <circle cx="32" cy="9" r="3" stroke={color} strokeWidth="2" />
        </svg>
      );
    case "mug":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <rect x="16" y="24" width="26" height="27" rx="4" fill={color} fillOpacity="0.92" />
          <path d="M42 29 H47 C51 29, 51 43, 47 43 H42" stroke={color} strokeWidth="3.5" fill="none" />
          <path d="M24 18 Q26 13 24 10 M31 18 Q33 13 31 10" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "snowman":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <circle cx="32" cy="43" r="12" fill={color} fillOpacity="0.9" />
          <circle cx="32" cy="24" r="8.5" fill={color} fillOpacity="0.9" />
          <rect x="23" y="12" width="18" height="4" rx="1.5" fill={color} />
          <rect x="26" y="6" width="12" height="7" rx="1" fill={color} />
          <circle cx="32" cy="40" r="1.5" fill="#F7F1E1" />
          <circle cx="32" cy="46" r="1.5" fill="#F7F1E1" />
        </svg>
      );
    case "nutcracker":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <rect x="23" y="8" width="18" height="11" rx="2" fill={color} />
          <rect x="22" y="19" width="20" height="14" rx="3" stroke={color} strokeWidth="3" fill={color} fillOpacity="0.2" />
          <rect x="20" y="34" width="24" height="18" rx="2" fill={color} fillOpacity="0.9" />
          <line x1="20" y1="43" x2="44" y2="43" stroke="#F7F1E1" strokeWidth="2.5" />
        </svg>
      );
    case "mitten":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <path d="M22 44 V26 C22 17, 42 17, 42 26 V32 L47 29 C51 27, 54 32, 50 36 L42 44 Z" fill={color} fillOpacity="0.9" />
          <rect x="20" y="44" width="24" height="8" rx="3" stroke={color} strokeWidth="2.5" fill="#F7F1E1" fillOpacity="0.4" />
        </svg>
      );
    case "reindeer":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <ellipse cx="32" cy="39" rx="12" ry="13" fill={color} fillOpacity="0.9" />
          <path d="M24 27 L17 12 M17 17 L12 15 M21 20 L24 14" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <path d="M40 27 L47 12 M47 17 L52 15 M43 20 L40 14" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="43" r="4" fill="#EF4444" />
        </svg>
      );
    case "sleigh":
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <path d="M14 26 H44 C49 26, 51 37, 45 41 H18 C13 41, 11 33, 14 26 Z" fill={color} fillOpacity="0.9" />
          <path d="M10 48 H48 C53 48, 56 44, 54 40" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="22" y1="41" x2="22" y2="48" stroke={color} strokeWidth="3" />
          <line x1="40" y1="41" x2="40" y2="48" stroke={color} strokeWidth="3" />
        </svg>
      );
    case "grandgift":
    default:
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <rect x="11" y="25" width="42" height="30" rx="4" fill="#FACC15" fillOpacity="0.22" stroke="#FACC15" strokeWidth="3" />
          <rect x="8" y="18" width="48" height="9" rx="2.5" fill="#FACC15" />
          <rect x="29" y="18" width="6" height="37" fill="#FACC15" />
          <path d="M32 18 C23 6, 12 9, 18 18 Z" stroke="#FACC15" strokeWidth="3" fill="#FACC15" fillOpacity="0.3" />
          <path d="M32 18 C41 6, 52 9, 46 18 Z" stroke="#FACC15" strokeWidth="3" fill="#FACC15" fillOpacity="0.3" />
        </svg>
      );
  }
}
