export default function BrandLogo({
  variant = 'horizontal',
  tone = 'positive',
  size = 'md',
  className = '',
}) {
  const isNegative = tone === 'negative';
  const markColor = isNegative ? '#FFFFFF' : '#155EEF';
  const wordColor = isNegative ? '#FFFFFF' : '#0A1425';

  const markHeight = size === 'sm' ? 24 : size === 'lg' ? 38 : 28;
  const markWidth = Math.round(markHeight * 1.48);

  const monogramSvg = (
    <svg
      width={markWidth}
      height={markHeight}
      viewBox="0 0 64 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pm-brand-monogram"
    >
      {/* Geometric modular P + M interlocking monogram (Page Master Brandbook v1.0) */}
      <path
        d="M2 4H21C27.6 4 32 8.2 32 14.4C32 20.6 27.6 24.8 21 24.8H11.5V40H2V4ZM11.5 11.4V17.4H19.6C21.6 17.4 22.8 16.3 22.8 14.4C22.8 12.5 21.6 11.4 19.6 11.4H11.5Z"
        fill={markColor}
      />
      <path
        d="M34 4H43.4L49.5 17.2L55.6 4H62V40H53.2V19.8L49.5 27.8L45.8 19.8V40H37V19.4L34 14.4V4Z"
        fill={markColor}
      />
      <rect x="2" y="34" width="16" height="6" fill={markColor} opacity="0.28" />
    </svg>
  );

  if (variant === 'mark') {
    return (
      <span className={`pm-logo pm-logo-mark ${className}`.trim()}>
        {monogramSvg}
      </span>
    );
  }

  if (variant === 'stacked') {
    return (
      <span className={`pm-logo pm-logo-stacked ${className}`.trim()}>
        {monogramSvg}
        <span className="pm-logo-wordmark" style={{ color: wordColor }}>
          <span>Page</span>
          <span>Master</span>
        </span>
      </span>
    );
  }

  return (
    <span className={`pm-logo pm-logo-horizontal ${className}`.trim()}>
      {monogramSvg}
      <span className="pm-logo-wordmark" style={{ color: wordColor }}>
        Page Master
      </span>
    </span>
  );
}
