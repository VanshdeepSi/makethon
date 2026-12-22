export function PointerPair() {
  return (
    <>
      <svg
        aria-hidden="true"
        className="hand"
        viewBox="0 0 25 19"
        fill="currentColor"
      >
        <path d="M0 6H3V5H5V4H7V3H9V2H11V1H12V0H15V1H16V4H23V5H25V9H24V10H19V13H18V16H17V18H16V19H7V18H4V17H1V16H0Z" />
        <path
          fill="white"
          d="M1 7H3V6H5V5H7V4H9V3H11V2H12V1H14V4H12V5H23V8H13V9H17V11H12V12H16V14H11V15H15V17H7V16H4V15H1Z"
        />
      </svg>
      <Cursor className="cursor-art" />
    </>
  );
}

export function Cursor({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 15 21"
      fill="currentColor"
    >
      <path d="M0 0H2V1H3V2H4V3H5V4H6V5H7V6H8V7H9V8H10V9H11V10H12V11H13V12H14V13H15V15H10V16H11V18H12V20H11V21H8V20H7V18H6V16H5V15H4V16H3V17H2V18H0Z" />
      <path
        fill="white"
        d="M1 2H2V3H3V4H4V5H5V6H6V7H7V8H8V9H9V10H10V11H11V12H12V13H8V15H9V17H10V19H8V17H7V15H6V13H4V14H3V15H2V16H1Z"
      />
    </svg>
  );
}

export function CodeIcon() {
  return (
    <svg className="code-window" viewBox="0 0 44 32" fill="currentColor">
      <path d="M0 0H42V2H44V32H2V30H0Z" />
      <path fill="white" d="M1 1H41V29H1Z" />
      <path fill="var(--gold)" d="M1 1H41V9H1Z" />
      <path d="M3 4H6V7H3ZM8 4H11V7H8ZM13 4H16V7H13Z" />
      <path
        fill="var(--blue)"
        d="M7 18H9V16H11V14H14V16H12V18H10V20H12V22H14V24H11V22H9V20H7ZM17 22H18V20H19V18H21V16H22V14H25V16H24V18H23V20H21V22H20V24H17ZM28 14H31V16H33V18H35V20H33V22H31V24H28V22H30V20H32V18H30V16H28Z"
      />
    </svg>
  );
}

export function DesktopArt() {
  return (
    <div className="desktop-art" aria-hidden="true">
      <CodeIcon />
      <img className="smile" src="/smile.svg" alt="" width="100" height="100" />
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}

export function Banners() {
  return (
    <div className="banners" aria-hidden="true">
      {["BUILD ✦ BREAK ✦ SHIP ✦ ", "MAKEATHON 9.0 ✦ "].map((text) => (
        <div key={text}>
          <span>{text.repeat(16)}</span>
        </div>
      ))}
    </div>
  );
}
