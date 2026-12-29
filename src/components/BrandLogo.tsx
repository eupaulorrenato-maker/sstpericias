import React from 'react'

interface BrandLogoProps {
  variant?: 'dark-bg' | 'light-bg'
  showSubtitle?: boolean
  compact?: boolean
  iconOnly?: boolean
  className?: string
}

/**
 * Marca vetorial fiel à identidade visual Souza & Macedo
 * (meia engrenagem + meia asa de borboleta).
 * Quando o arquivo oficial em SVG/PNG transparente for fornecido,
 * basta substituir a renderização deste componente.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark-bg',
  showSubtitle = false,
  compact = false,
  iconOnly = false,
  className = '',
}) => {
  const mainColor = variant === 'dark-bg' ? '#FFFFFF' : '#082A4D'
  const goldColor = variant === 'dark-bg' ? '#E5A429' : '#C98A1C'
  const subtitleColor = variant === 'dark-bg' ? 'rgba(255,255,255,0.78)' : '#35506D'

  const iconSize = iconOnly ? 68 : compact ? 38 : 46

  const emblem = (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 68 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Left half-gear (Engenharia) */}
      <path
        d="M32 7h-3.6l-1.8 5.2a21.5 21.5 0 0 0-4.9 2l-4.7-2.4-5.1 5.1 2.4 4.7a21.5 21.5 0 0 0-2 4.9L7 28.4v7.2l5.3 1.8a21.5 21.5 0 0 0 2 4.9l-2.4 4.7 5.1 5.1 4.7-2.4a21.5 21.5 0 0 0 4.9 2l1.8 5.3H32V46.5a14.5 14.5 0 0 1 0-29V7z"
        fill={mainColor}
      />
      {/* Inner gold engineering arc */}
      <path
        d="M32 19.2a12.8 12.8 0 0 0 0 25.6v-4.4a8.4 8.4 0 0 1 0-16.8v-4.4z"
        fill={goldColor}
      />
      {/* Inner core semi-ring */}
      <path
        d="M32 25.5a6.5 6.5 0 0 0 0 13v-3.2a3.3 3.3 0 0 1 0-6.6v-3.2z"
        fill={mainColor}
      />

      {/* Right butterfly antenna & body stem */}
      <path
        d="M35.5 47.5c-.6-7.5-.7-16.8 0-24.2.5-5.2 2-9 4.2-11.2"
        stroke={goldColor}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="40.3" cy="11.5" r="2.1" fill={goldColor} />

      {/* Upper butterfly wing (Gold - Psicologia / transformação) */}
      <path
        d="M36 31.8C38.8 20.5 48.2 10.8 60.5 7.2c-1.8 10.2-5 19.6-11.6 24.1-3.8 2.6-8.4 2.5-12.9.5z"
        stroke={goldColor}
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M38.5 29.8c5.2-5.4 11.4-10.6 18.2-14.6M42.8 31.5c5.8-1.4 10.8-4.8 14.2-11.2"
        stroke={goldColor}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Lower butterfly wing (Navy/White) */}
      <path
        d="M36.5 34.4c7.8-.6 15.8 3.2 18.2 11.2-2.2 3.4-3.1 7.6-1.8 11.8-6.4-2.1-11.5-6.6-14.6-12.9-1.5-3-1.9-6.6-1.8-10.1z"
        stroke={mainColor}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M38.2 36.2c5.4 4.4 9.7 9.8 12.6 16.2"
        stroke={mainColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )

  if (iconOnly) {
    return <span className={`inline-flex items-center justify-center ${className}`}>{emblem}</span>
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {emblem}
      <span className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-[0.06em] uppercase ${
            compact ? 'text-[15px] sm:text-[16px]' : 'text-[17px] sm:text-[19px]'
          }`}
          style={{ color: mainColor }}
        >
          SOUZA{' '}
          <span className="font-semibold" style={{ color: goldColor }}>
            &amp;
          </span>{' '}
          MACEDO
        </span>
        <span
          className="mt-1 block h-[1.5px] w-full rounded-full"
          style={{ backgroundColor: goldColor, opacity: 0.9 }}
        />
        {showSubtitle && (
          <span
            className="mt-1 text-[10px] font-medium tracking-[0.09em] uppercase"
            style={{ color: subtitleColor }}
          >
            Engenharia e Psicologia
          </span>
        )}
      </span>
    </span>
  )
}
