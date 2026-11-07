import { socials } from "@/config/event";

// Stroke icons drawn on a 24px grid, coloured by currentColor.
const icons: Record<(typeof socials)[number]["label"], React.ReactNode> = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
  Linktree: (
    <>
      <path d="M12 2v20" />
      <path d="M3.5 9h17" />
      <path d="M6 3l6 6 6-6" />
      <path d="M6 15l6-6 6 6" />
    </>
  ),
  LinkedIn: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
};

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`socials ${className}`}>
      {socials.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noreferrer" aria-label={`MLSC on ${s.label}`} title={s.label}>
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {icons[s.label]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
