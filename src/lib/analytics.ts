// GA4 and Meta Pixel are loaded only when their IDs are configured:
// VITE_GA4_MEASUREMENT_ID and VITE_META_PIXEL_ID. No fake IDs.
type W = Window & {
  dataLayer?: unknown[];
  gtag?: (...a: unknown[]) => void;
  fbq?: (...a: unknown[]) => void;
};

export type ConversionEvent =
  "click_cardapio" | "click_whatsapp" | "click_instagram" | "click_localizacao" | "view_produtos";

let started = false;
export function initAnalytics() {
  if (started || typeof window === "undefined") return;
  started = true;
  const w = window as W;
  const ga = import.meta.env["VITE_GA4_MEASUREMENT_ID"] as string | undefined;
  const px = import.meta.env["VITE_META_PIXEL_ID"] as string | undefined;
  if (ga) {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`;
    document.head.appendChild(s);
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag("js", new Date());
    w.gtag("config", ga);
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

export function track(event: ConversionEvent, label?: string) {
  if (typeof window === "undefined") return;
  const w = window as W;
  w.gtag?.("event", event, label ? { event_label: label } : {});
  w.fbq?.("trackCustom", event, label ? { label } : {});
  if (event === "click_cardapio")
    w.fbq?.("track", "InitiateCheckout", label ? { content_name: label } : {});
  if (event === "click_whatsapp") w.fbq?.("track", "Contact");
}
