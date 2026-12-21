const legacyPaths = {
  "/live": "/fabrication",
  "/references": "/works",
  "/cnc-strafor-isleme": "/imalat/cnc",
  "/strafor-heykel-uretimi": "/imalat/strafor-eps-xps",
  "/eps-xps-cnc-isleme": "/imalat/strafor-eps-xps",
  "/polyester-heykel-uretimi": "/services/fiberglass-sculpture",
  "/tematik-dekorasyon": "/industries/museums-themed-attractions",
  "/tema-park-dekor-uretimi": "/industries/museums-themed-attractions",
  "/avm-ve-ticari-mekan-dekorasyonu": "/industries/retail-brand-activations",
  "/yapay-kaya-uretimi": "/works/artificial-rock-organic-forms",
  "/rolyef-ve-mimari-dekor": "/industries/hospitality-architectural-decor",
  "/buyuk-olcekli-3d-baski": "/imalat/3d-baski",
  "/maket-ve-prototip-uretimi": "/industries/prototypes-display-models",
  "/sahne-fuar-ve-etkinlik-dekoru": "/industries/events-exhibitions",
  "/dis-cephe-dekoratif-elemanlari/:path*": "/industries/hospitality-architectural-decor"
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { NEXT_PUBLIC_ARDIC_DOMESTIC: "1" },
  async redirects() {
    const photo = "/projects/portfolio/commercial-brand-installations/commercial-brand-installations-09.jpeg";
    return [
      ...Object.entries(legacyPaths).map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: photo + "-8", destination: photo, permanent: true },
      { source: "/tr/:path*", destination: "/:path*", permanent: true },
      { source: "/:lang(en|de|fr|ar|ru)/:path*", destination: "https://www.ardicdf.com/:lang/:path*", permanent: false },
      { source: "/contact", destination: "https://www.ardicdf.com/tr/contact", permanent: false }
    ];
  },
  trailingSlash: false,
  async headers() {
    return [{ source: "/review.html", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  poweredByHeader: false,
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] }
};

export default nextConfig;
