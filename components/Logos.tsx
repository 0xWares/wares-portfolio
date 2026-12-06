// Inline brand marks (simplified redraws). To use the official files instead,
// drop them in /public/logos and swap each component for <img src="/logos/x.svg" />.
type S = { className?: string };
export const HubSpotLogo = ({ className }: S) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <g fill="#FF7A59" stroke="#FF7A59">
      <circle cx="15" cy="14" r="4.2" fill="none" strokeWidth="2.4" />
      <path d="M15 9.8V6.6M11.6 11.4 7.6 8.4" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="15" cy="4.6" r="1.9" stroke="none" /><circle cx="6" cy="7.2" r="1.9" stroke="none" /><circle cx="20.6" cy="14" r="1.7" stroke="none" />
    </g>
  </svg>
);
export const GoogleAnalyticsLogo = ({ className }: S) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <rect x="15" y="3" width="5" height="18" rx="2.5" fill="#F9AB00" /><rect x="9.5" y="10" width="5" height="11" rx="2.5" fill="#E37400" /><circle cx="5" cy="18.5" r="2.5" fill="#E37400" />
  </svg>
);
export const NextLogo = ({ className }: S) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <circle cx="12" cy="12" r="10" fill="#000" /><path d="M8.6 7.6v8.8M8.6 7.6l7 8.8M15.4 7.6v4.6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
  </svg>
);
export const LinkedInLogo = ({ className }: S) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <rect width="24" height="24" rx="4" fill="#0A66C2" />
    <g fill="#fff"><rect x="5.2" y="9.6" width="2.6" height="8.4" /><circle cx="6.5" cy="6.6" r="1.5" /><path d="M10.4 9.6h2.5v1.2c.4-.8 1.4-1.4 2.7-1.4 2.5 0 3.1 1.6 3.1 3.7V18h-2.6v-4.3c0-1-.2-1.9-1.4-1.9s-1.8.8-1.8 2V18h-2.5z" /></g>
  </svg>
);
export const GmailLogo = ({ className }: S) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <rect x="2.5" y="5" width="19" height="14" rx="2.2" fill="none" stroke="#EA4335" strokeWidth="1.8" /><path d="m3.5 6.6 8.5 6.4 8.5-6.4" fill="none" stroke="#EA4335" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const PhoneIcon = ({ className }: S) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);
export const StarIcon = ({ className }: S) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden><path fill="currentColor" d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.6 6.1 20.8l1.3-6.7L2.5 9.5l6.6-.8z" /></svg>
);
