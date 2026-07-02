export function fmtMoney(n: number): string {
  return "₹" + Number(n).toLocaleString("en-IN");
}

export function fmtDate(iso: string, opts?: Intl.DateTimeFormatOptions): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(
    "en-IN",
    opts ?? { weekday: "short", day: "numeric", month: "short" }
  );
}

export function fmtLongDate(iso: string): string {
  return fmtDate(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
