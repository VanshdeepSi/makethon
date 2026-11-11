// "MAKEATHON 9.0" set as two SVGs cropped to their measured ink bounds
// (Space Grotesk 700), the same geometry as the home page poster. Both share a
// viewBox height of 727 units, so equal CSS heights give equal cap heights.
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`} aria-hidden="true">
      <svg className="word-make" viewBox="66 -714 5363 727">
        <text x="0" y="0" letterSpacing="-45">
          MAKEATHON
        </text>
      </svg>
      <svg className="word-nine" viewBox="40 -714 1331 727">
        <text x="0" y="0" letterSpacing="-60">
          9.0
        </text>
      </svg>
    </span>
  );
}
