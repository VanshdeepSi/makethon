// The apply button. A regular link stays visible even when third-party embeds are unavailable.
export function DevfolioButton({
  slug,
  className = "btn btn-primary",
  children = "Apply on Devfolio",
}: {
  slug: string;
  className?: string;
  children?: React.ReactNode;
}) {
  if (!slug) return null;

  return (
    <a className={className} href={`https://${slug}.devfolio.co/overview`} target="_blank" rel="noopener noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}
