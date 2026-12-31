/**
 * Cookieless analytics (Umami Cloud). Nothing loads until VITE_UMAMI_ID is set,
 * so local builds and previews never send data.
 */
const SITE_ID = (import.meta.env.VITE_UMAMI_ID ?? "").trim();
const SOURCE_KEY = "airfns-source";

type Umami = { track: (event: string, data?: Record<string, string | number>) => void };

export function startAnalytics(): void {
  rememberSource();
  if (!SITE_ID || document.getElementById("umami")) return;
  const script = document.createElement("script");
  script.id = "umami";
  script.defer = true;
  script.src = "https://cloud.umami.is/script.js";
  script.dataset.websiteId = SITE_ID;
  document.head.append(script);
}

export function track(event: string, data?: Record<string, string | number>): void {
  (window as Window & { umami?: Umami }).umami?.track(event, data);
}

/** Keeps ?utm_source= for the visit, so a lead can be traced to the post that brought it. */
function rememberSource(): void {
  const raw = new URLSearchParams(location.search).get("utm_source") ?? "";
  const source = raw.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30);
  if (!source) return;
  try {
    sessionStorage.setItem(SOURCE_KEY, source);
  } catch {
    /* storage blocked: the visit still works, only the source is lost */
  }
}

export function visitSource(): string {
  try {
    return sessionStorage.getItem(SOURCE_KEY) ?? "";
  } catch {
    return "";
  }
}
