import React from 'react';

interface ArivamLogoProps {
  variant?: 'navbar' | 'footer' | 'brandkit-dark' | 'brandkit-light';
  showIndicBadge?: boolean;
}

export const ARIVAM_STANDALONE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="none">
  <rect x="2" y="2" width="60" height="60" rx="14" fill="#0E1A2B"/>
  <circle cx="14" cy="14" r="2.2" fill="#14B8A6" opacity="0.7"/>
  <circle cx="50" cy="14" r="2.2" fill="#14B8A6" opacity="0.7"/>
  <circle cx="14" cy="50" r="2.2" fill="#14B8A6" opacity="0.7"/>
  <circle cx="50" cy="50" r="2.2" fill="#14B8A6" opacity="0.7"/>
  <path d="M32 14L48 48H39L32 33L25 48H16L32 14Z" stroke="#FF6B2B" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M23 39.5C28 35.5 36 35.5 41 39.5" stroke="#14B8A6" stroke-width="3" stroke-linecap="round"/>
  <path d="M32 7.5C34.2 10.8 34.2 13.8 32 15.8C29.8 13.8 29.8 10.8 32 7.5Z" fill="#F3DF6D"/>
  <text x="76" y="42" fill="#0E1A2B" font-family="DM Sans, Arial, sans-serif" font-weight="800" font-size="30" letter-spacing="1.5">ARIVAM</text>
</svg>`;

export const ArivamLogo: React.FC<ArivamLogoProps> = ({
  variant = 'navbar',
  showIndicBadge = false,
}) => {
  const isLightGround = variant === 'brandkit-light';
  const wordColor = isLightGround ? '#0E1A2B' : '#F6F2E6';
  const iconFill = isLightGround ? '#0E1A2B' : '#182B44';
  const markHeight = variant === 'brandkit-dark' || variant === 'brandkit-light' ? 40 : 28;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: variant === 'brandkit-dark' || variant === 'brandkit-light' ? 12 : 9,
      }}
    >
      <svg
        height={markHeight}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={iconFill}
          stroke="rgba(255, 107, 43, 0.35)"
          strokeWidth="1.5"
        />
        <circle cx="13" cy="13" r="2.2" fill="#14B8A6" opacity="0.7" />
        <circle cx="51" cy="13" r="2.2" fill="#14B8A6" opacity="0.7" />
        <circle cx="13" cy="51" r="2.2" fill="#14B8A6" opacity="0.7" />
        <circle cx="51" cy="51" r="2.2" fill="#14B8A6" opacity="0.7" />
        <path
          d="M32 14L49 48H39.5L32 32.5L24.5 48H15L32 14Z"
          stroke="#FF6B2B"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M22.5 39.5C27.5 35.5 36.5 35.5 41.5 39.5"
          stroke="#14B8A6"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path d="M32 7C34.4 10.6 34.4 13.8 32 16C29.6 13.8 29.6 10.6 32 7Z" fill="#F3DF6D" />
      </svg>

      <span
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          lineHeight: 1,
        }}
      >
        <span
          style={{
            color: wordColor,
            fontWeight: 800,
            fontSize:
              variant === 'brandkit-dark' || variant === 'brandkit-light'
                ? '1.65rem'
                : '1.15rem',
            letterSpacing: '0.06em',
          }}
        >
          ARIVAM
        </span>
        {showIndicBadge && (
          <span
            style={{
              marginTop: 3,
              fontSize: '0.72rem',
              fontWeight: 600,
              color: isLightGround ? '#C93B14' : '#F3DF6D',
              letterSpacing: '0.02em',
            }}
          >
            அறிவம் • அறிவு + -अम्
          </span>
        )}
      </span>
    </span>
  );
};

export const KolamHeroBackdrop: React.FC = () => (
  <svg
    className="wg-kolam-backdrop"
    viewBox="0 0 1200 640"
    fill="none"
    aria-hidden="true"
  >
    {/* Subtle concentric Pulli-Kolam orbital geometry */}
    <g stroke="#14B8A6" strokeOpacity="0.14" strokeWidth="1.2">
      <circle cx="600" cy="310" r="190" strokeDasharray="5 7" />
      <circle cx="600" cy="310" r="295" />
      <circle cx="600" cy="310" r="410" strokeDasharray="3 9" />
    </g>

    {/* Interwoven Kolam diamond lattice */}
    <g stroke="#FF6B2B" strokeOpacity="0.16" strokeWidth="1.25">
      <path d="M600 45L865 310L600 575L335 310Z" />
      <path d="M600 95L815 310L600 525L385 310Z" />
      <rect x="412" y="122" width="376" height="376" rx="28" />
    </g>

    {/* Pulli dots at cardinal & ordinal nodes */}
    <g fill="#F3DF6D" fillOpacity="0.35">
      <circle cx="600" cy="45" r="4" />
      <circle cx="865" cy="310" r="4" />
      <circle cx="600" cy="575" r="4" />
      <circle cx="335" cy="310" r="4" />
      <circle cx="412" cy="122" r="3.5" />
      <circle cx="788" cy="122" r="3.5" />
      <circle cx="412" cy="498" r="3.5" />
      <circle cx="788" cy="498" r="3.5" />
    </g>

    {/* Left & right constellation flourishes */}
    <g stroke="#F6F2E6" strokeOpacity="0.09" strokeWidth="1.2">
      <circle cx="170" cy="210" r="48" />
      <path d="M170 150V270M110 210H230" />
      <circle cx="1030" cy="210" r="48" />
      <path d="M1030 150V270M970 210H1090" />
    </g>
  </svg>
);

export const IndianSchoolBadge: React.FC<{
  name: string;
  shortCode: string;
  accent: string;
}> = ({ name, shortCode, accent }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      textAlign: 'center',
      width: '100%',
    }}
  >
    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 3L34 9.5V19.5C34 27.8 28 34.4 20 37C12 34.4 6 27.8 6 19.5V9.5L20 3Z"
        fill={accent}
        fillOpacity="0.14"
        stroke={accent}
        strokeWidth="2"
      />
      <text
        x="20"
        y="23.5"
        textAnchor="middle"
        fill={accent}
        fontFamily="DM Sans, Arial, sans-serif"
        fontSize="11.5"
        fontWeight="800"
      >
        {shortCode}
      </text>
    </svg>
    <span
      style={{
        fontSize: '0.72rem',
        fontWeight: 700,
        lineHeight: 1.18,
        color: '#0E1A2B',
      }}
    >
      {name}
    </span>
  </div>
);
