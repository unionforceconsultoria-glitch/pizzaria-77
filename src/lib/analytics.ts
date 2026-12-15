// Official Google Ads tag (AW-17672133950) is loaded in src/routes/__root.tsx.
// Optional GA4, Meta Pixel, and Google Ads conversion labels load only when configured via env vars.
export const GOOGLE_ADS_ID = "AW-17672133950";

type W = Window & {
  dataLayer?: unknown[];
  gtag?: (...a: unknown[]) => void;
  fbq?: (...a: unknown[]) => void;
};

export type ConversionEvent =
  "click_cardapio" | "click_whatsapp" | "click_instagram" | "click_localizacao" | "view_produtos";

let started = false;

function ensureGtag(w: W) {
  w.dataLayer = w.dataLayer || [];
  if (!w.gtag) {
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
  }
}

export function initAnalytics() {
  if (started || typeof window === "undefined") return;
  started = true;
  const w = window as W;
  ensureGtag(w);

  const ga = import.meta.env["VITE_GA4_MEASUREMENT_ID"] as string | undefined;
  const px = import.meta.env["VITE_META_PIXEL_ID"] as string | undefined;

  if (ga) {
    w.gtag?.("config", ga);
  }

  if (px) {
    // Official Meta Pixel bootstrap: queue calls until fbevents.js loads.
    const n = function (...args: unknown[]) {
      const self = n as unknown as { callMethod?: (...a: unknown[]) => void; queue: unknown[] };
      if (self.callMethod) self.callMethod(...args);
      else self.queue.push(args);
    } as unknown as Record<string, unknown> & ((...a: unknown[]) => void);
    n["queue"] = [];
    n["push"] = n;
    n["loaded"] = true;
    n["version"] = "2.0";
    w.fbq = n;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
    n("init", px);
    n("track", "PageView");
  }
}

let lastTrackedPath: string | null = null;
export function trackPageView(path: string) {
  if (typeof window === "undefined") return;
  if (lastTrackedPath === null) {
    // Initial page view is already recorded by the <head> gtag('config', GOOGLE_ADS_ID).
    lastTrackedPath = path;
    return;
  }
  if (lastTrackedPath === path) return;
  lastTrackedPath = path;
  const w = window as W;
  w.gtag?.("config", GOOGLE_ADS_ID, { page_path: path });
  const ga = import.meta.env["VITE_GA4_MEASUREMENT_ID"] as string | undefined;
  if (ga) w.gtag?.("config", ga, { page_path: path });
  w.fbq?.("track", "PageView");
}

function resolveSendTo(raw: string | undefined): string | undefined {
  const val = raw?.trim();
  if (!val) return undefined;
  return val.startsWith("AW-") ? val : `${GOOGLE_ADS_ID}/${val}`;
}

export function track(event: ConversionEvent, label?: string) {
  if (typeof window === "undefined") return;
  const w = window as W;
  const payload = {
    ...(label ? { event_label: label } : {}),
    transport_type: "beacon",
  };
  w.gtag?.("event", event, payload);

  if (event === "click_cardapio") {
    const sendTo = resolveSendTo(
      import.meta.env["VITE_GOOGLE_ADS_CARDAPIO_LABEL"] as string | undefined,
    );
    if (sendTo) {
      w.gtag?.("event", "conversion", { send_to: sendTo, transport_type: "beacon" });
    }
    w.fbq?.("track", "InitiateCheckout", label ? { content_name: label } : {});
  }

  if (event === "click_whatsapp") {
    const sendTo = resolveSendTo(
      import.meta.env["VITE_GOOGLE_ADS_WHATSAPP_LABEL"] as string | undefined,
    );
    if (sendTo) {
      w.gtag?.("event", "conversion", { send_to: sendTo, transport_type: "beacon" });
    }
    w.fbq?.("track", "Contact");
  }

  w.fbq?.("trackCustom", event, label ? { label } : {});
}
