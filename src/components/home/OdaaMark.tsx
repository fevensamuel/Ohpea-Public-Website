const mask = 'url(/brand/ophea-emblem-mono.png) center / contain no-repeat';

/** Single-colour OPHEA emblem used as a watermark. Takes the current text colour. */
export function OdaaMark({ className = '' }: { variant?: 'header' | 'watermark'; className?: string }) {
  return <span aria-hidden="true" className={`block bg-current ${className}`} style={{ mask, WebkitMask: mask }} />;
}
