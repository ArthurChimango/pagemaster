export default function MasterFrame({
  children,
  tone = 'blue',
  size = 'md',
  className = '',
}) {
  return (
    <div
      className={`pm-master-frame pm-mf-${tone} pm-mf-${size} ${className}`.trim()}
    >
      <span className="pm-mf-corner pm-mf-tl" aria-hidden="true" />
      <span className="pm-mf-corner pm-mf-tr" aria-hidden="true" />
      <span className="pm-mf-corner pm-mf-bl" aria-hidden="true" />
      <span className="pm-mf-corner pm-mf-br" aria-hidden="true" />
      {children}
    </div>
  );
}
