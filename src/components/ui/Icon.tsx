import type { ServiceId } from "@/lib/types";

export type IconName =
  | "scissors"
  | "comb"
  | "razor"
  | "home"
  | "phone"
  | "message"
  | "card"
  | "calendar"
  | "clock"
  | "hourglass"
  | "check"
  | "checkCircle"
  | "x"
  | "mapPin"
  | "navigation"
  | "grid"
  | "clipboard"
  | "umbrella"
  | "plus"
  | "trash"
  | "refresh"
  | "menu"
  | "more"
  | "chevronLeft"
  | "chevronRight"
  | "arrowRight"
  | "wallet"
  | "sparkle";

export const SERVICE_ICON: Record<ServiceId, IconName> = {
  men: "scissors",
  women: "comb",
  beard: "razor",
};

export function Icon({
  name,
  size = 20,
  className,
  strokeWidth = 1.8,
}: {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  // filled dots need their own treatment
  if (name === "more") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
        <circle cx="12" cy="5" r="1.6" />
        <circle cx="12" cy="12" r="1.6" />
        <circle cx="12" cy="19" r="1.6" />
      </svg>
    );
  }
  if (name === "sparkle") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
        <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      {PATHS[name]}
    </svg>
  );
}

const PATHS: Record<Exclude<IconName, "more" | "sparkle">, React.ReactNode> = {
  scissors: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M8.1 8.1 20 20M8.1 15.9 20 4M9 12l3 0" />
    </>
  ),
  comb: <path d="M4 7h16M4 7v3.5M8 7v7M12 7v7M16 7v7M20 7v3.5" />,
  razor: (
    <>
      <rect x="9" y="2.5" width="6" height="6.5" rx="1.5" />
      <path d="M10.5 9v9.5a1.5 1.5 0 0 0 3 0V9" />
    </>
  ),
  home: (
    <>
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9v11h14V9" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.8.4 1.6.7 2.3a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.8-1.8a2 2 0 0 1 2.1-.4c.7.3 1.5.5 2.3.7A2 2 0 0 1 22 16.9z" />
  ),
  message: (
    <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8A8.5 8.5 0 0 1 12.5 20a8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 4a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.4z" />
  ),
  card: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2.5" />
      <path d="M2 10h20M6 15h4" />
    </>
  ),
  wallet: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h12v4" />
      <path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H5" />
      <path d="M16 13h.01" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4.5" width="18" height="17" rx="2.5" />
      <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 1.8" />
    </>
  ),
  hourglass: (
    <>
      <path d="M6 3h12M6 21h12" />
      <path d="M7 3c0 4 4 6 5 9-1 3-5 5-5 9M17 3c0 4-4 6-5 9 1 3 5 5 5 9" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.3 2.3L16 9" />
    </>
  ),
  x: <path d="M18 6 6 18M6 6l12 12" />,
  mapPin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  navigation: <path d="M3 11 22 2l-9 19-2-8-8-2z" />,
  grid: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
    </>
  ),
  clipboard: (
    <>
      <rect x="4" y="5" width="16" height="16" rx="2.5" />
      <path d="M9 3h6v3H9zM8 11h8M8 15h8M8 18h5" />
    </>
  ),
  umbrella: (
    <>
      <path d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5H2.5A9.5 9.5 0 0 1 12 2.5z" />
      <path d="M12 12v7a2.5 2.5 0 0 0 5 0" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  trash: (
    <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14M10 11v6M14 11v6" />
  ),
  refresh: (
    <>
      <path d="M21 12a9 9 0 1 1-2.6-6.3" />
      <path d="M21 4v5h-5" />
    </>
  ),
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  chevronLeft: <path d="M15 18l-6-6 6-6" />,
  chevronRight: <path d="M9 18l6-6-6-6" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
};
