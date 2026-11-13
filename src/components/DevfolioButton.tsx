// A regular link stays visible even when third-party embeds are unavailable.
export function DevfolioButton({ slug }: { slug: string }) {
  if (!slug) return null;

  return (
    <a
      className="btn btn-secondary"
      href={`https://${slug}.devfolio.co/overview`}
      target="_blank"
      rel="noopener noreferrer"
    >
      View on Devfolio <span aria-hidden="true">↗</span>
    </a>
  );
}
