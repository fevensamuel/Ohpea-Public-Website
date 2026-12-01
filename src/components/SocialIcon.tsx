import React from 'react';

/** Small inline platform marks; kept dependency-free so the public site can show logos only. */
export function SocialIcon({ platform, className = 'h-4 w-4' }: { platform: string; className?: string }) {
  const p = String(platform || '').toLowerCase();
  const common = { viewBox: '0 0 24 24', className, fill: 'currentColor', 'aria-hidden': true as const };
  if (p === 'facebook') return <svg {...common}><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.2H7.7V13h2.7v8h3.1z"/></svg>;
  if (p === 'instagram') return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>;
  if (p === 'linkedin') return <svg {...common}><path d="M5.2 8.5H2.3V21h2.9V8.5zM3.8 3a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM21.7 13.8c0-3.8-2-5.6-4.7-5.6-2.2 0-3.2 1.2-3.7 2V8.5h-2.9V21h2.9v-6.2c0-1.6.3-3.2 2.3-3.2s2.1 1.9 2.1 3.3V21h3v-7.2z"/></svg>;
  if (p === 'youtube') return <svg {...common}><path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9zM9.7 15.5v-7l6 3.5-6 3.5z"/></svg>;
  if (p === 'telegram') return <svg {...common}><path d="M21.8 4.2 18.5 20c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6 13.6l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.4 3c.9-.3 1.7.2 1.4 1.2z"/></svg>;
  if (p === 'whatsapp') return <svg {...common}><path d="M12 2a9.7 9.7 0 0 0-8.4 14.5L2.3 22l5.7-1.5A10 10 0 1 0 12 2zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-3.4.9.9-3.3-.2-.4A8 8 0 1 1 12 19.8zm4.4-6c-.2-.1-1.3-.7-1.5-.7s-.4-.1-.5.1-.6.7-.8.9-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7 7 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.4l.4-.5.2-.4c.1-.2 0-.3 0-.5l-.7-1.6c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3s-.9.9-.9 2.1 1 2.4 1.1 2.6 1.9 2.9 4.6 4c.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.3-.5 1.5-1 .2-.5.2-.9.2-1s-.2-.2-.4-.3z"/></svg>;
  if (p === 'tiktok') return <svg {...common}><path d="M15.5 2h3c.2 2 1.3 3.6 3.5 4.3v3.1a9 9 0 0 1-3.5-1.1v7.1a6.4 6.4 0 1 1-6.4-6.4c.4 0 .8 0 1.2.1v3.3a3.2 3.2 0 1 0 2.2 3V2z"/></svg>;
  if (p === 'x' || p === 'twitter') return <svg {...common}><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-5-7.1L5.7 22H2.5l7.3-8.4L1.8 2h6.5l4.5 6.5L18.9 2zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20z"/></svg>;
  return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>;
}
