export function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.2c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .5-.1.6l-.5.6c-.1.1-.2.3-.1.5.3.6 1 1.3 1.7 1.8.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.3.3.6-.1.6-.6 1.2-1.2 1.4-.6.2-1.4.2-2.6-.3-1.4-.6-2.9-2-3.6-3.4-.5-.9-.6-1.8-.3-2.5.1-.3.3-.6.5-.9z" />
    </svg>
  );
}

/**
 * Refined monoline botanical / culinary emblems styled like letterpress menu engravings
 * for complementary typographic menu cards.
 */
export function CulinaryEmblem({ motif, className = 'w-12 h-12' }) {
  switch (motif) {
    case 'paneer':
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
          <line x1="12" y1="52" x2="52" y2="12" />
          <rect x="20" y="34" width="10" height="10" rx="1.5" transform="rotate(-45 25 39)" />
          <rect x="28" y="26" width="10" height="10" rx="1.5" transform="rotate(-45 33 31)" />
          <rect x="36" y="18" width="10" height="10" rx="1.5" transform="rotate(-45 41 23)" />
          <circle cx="16" cy="48" r="2" />
          <path d="M18 16c3 1 5 3 6 6-3-1-5-3-6-6Z" />
          <path d="M48 44c-3-1-5 1-6 4 3 1 5-1 6-4Z" />
        </svg>
      );
    case 'fries':
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
          <path d="M22 30l-3-14h4l3 14" />
          <path d="M29 30V12h4v18" />
          <path d="M36 30l3-15h4l-3 15" />
          <path d="M42 30l4-10h3.5l-3.5 10" />
          <path d="M18 30h28l-4 22H22l-4-22Z" />
          <line x1="21" y1="38" x2="43" y2="38" strokeDasharray="2 2" />
        </svg>
      );
    case 'burger':
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
          <path d="M14 29c0-9.5 8-15 18-15s18 5.5 18 15H14Z" />
          <circle cx="24" cy="21" r="1" fill="currentColor" />
          <circle cx="32" cy="18" r="1" fill="currentColor" />
          <circle cx="40" cy="21" r="1" fill="currentColor" />
          <path d="M12 34c3-2 6 2 9 0s6 2 9 0 6 2 9 0 6 2 9 0" />
          <rect x="14" y="38" width="36" height="5" rx="2.5" />
          <path d="M16 46h32v2c0 3-2.5 5-5.5 5h-21C18.5 53 16 51 16 48v-2Z" />
        </svg>
      );
    case 'pizza':
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="21" />
          <circle cx="32" cy="32" r="16" strokeDasharray="3 2" />
          <line x1="32" y1="16" x2="32" y2="48" />
          <line x1="16" y1="32" x2="48" y2="32" />
          <circle cx="26" cy="26" r="2.2" />
          <circle cx="38" cy="26" r="2.2" />
          <circle cx="26" cy="38" r="2.2" />
          <circle cx="38" cy="38" r="2.2" />
        </svg>
      );
    case 'risotto':
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
          <path d="M13 33h38c0 11-8.5 18-19 18S13 44 13 33Z" />
          <line x1="22" y1="53" x2="42" y2="53" />
          <path d="M24 25c0-3 2-4 2-7" />
          <path d="M32 25c0-3.5 2-5 2-8.5" />
          <path d="M40 25c0-3 2-4 2-7" />
          <path d="M20 33c3-4 8-5 12-5s9 1 12 5" />
        </svg>
      );
    case 'chai':
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
          <path d="M18 27h24v11c0 7-5.4 12-12 12s-12-5-12-12V27Z" />
          <path d="M42 30h4a5 5 0 0 1 0 10h-4.5" />
          <line x1="14" y1="52" x2="46" y2="52" />
          <path d="M25 21c0-2.5 1.8-3.5 1.8-6" />
          <path d="M33 21c0-2.5 1.8-3.5 1.8-6" />
        </svg>
      );
    case 'flatbread':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
          <ellipse cx="32" cy="34" rx="20" ry="11" />
          <path d="M20 34c2-2 5-2 7 0" />
          <path d="M31 32c3-2 6-1 8 1" />
          <path d="M26 39c2-1 5-1 7 0" />
          <path d="M44 19c-4 1-7 4-9 8 4-1 7-4 9-8Z" />
        </svg>
      );
  }
}
