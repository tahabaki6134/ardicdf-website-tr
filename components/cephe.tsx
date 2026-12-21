import Link from "next/link";
import Image from "next/image";
import { cephe, sartname, metraj, kolon, kalemler, teklif, whatsapp } from "@/lib/cephe";
import { siteUrl } from "@/lib/seo";

export function CepheNav({ path, name }: { path: string; name: string }) {
  const home = path === cephe;
  const pages = [{ href: "/", label: "Ana sayfa" }, { href: cephe, label: "Dış cephe dekoratif elemanları" }];
  if (!home) pages.push({ href: path, label: name });
  const url = siteUrl + path;
  const graph = [
    { "@type": "BreadcrumbList", itemListElement: pages.map((entry, i) => ({
      "@type": "ListItem", position: i + 1, name: entry.label, item: siteUrl + entry.href
    })) },
    ...(home ? [{
      "@type": "Service", "@id": url + "#service", name, url,
      serviceType: "Proje ölçüsünde dekoratif dış cephe imalatı", areaServed: "Türkiye",
      provider: { "@id": siteUrl + "/#organization" }, image: siteUrl + kolon,
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Cephe imalat kalemleri",
        itemListElement: kalemler.map(item => ({ "@type": "Offer", itemOffered: {
          "@type": "Service", name: item.title, url: url + "#" + item.anchor,
          provider: { "@id": siteUrl + "/#organization" }
        }})) }
    }] : [{
      "@type": path === sartname ? "TechArticle" : "WebPage", headline: name, name, url,
      author: { "@id": siteUrl + "/#organization" }, inLanguage: "tr-TR",
      about: { "@id": siteUrl + cephe + "#service" }
    }])
  ];
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />
    <nav aria-label="Sayfa yolu" className="mb-8 flex flex-wrap gap-2 text-sm text-ink/70 print:hidden">
      {pages.map((entry, i) => i === pages.length - 1
        ? <span key={entry.href} aria-current="page">{entry.label}</span>
        : <span key={entry.href}><Link href={entry.href} className="underline underline-offset-4">{entry.label}</Link> /</span>)}
    </nav>
  </>;
}

export function CepheFeature() {
  return <section className="mx-auto my-8 grid max-w-7xl items-center gap-6 border-y border-ink/20 px-5 py-8 md:grid-cols-[1fr_2fr] md:gap-12 md:px-8">
    <Link href={cephe} className="relative block aspect-[16/10] overflow-hidden bg-smoke/30">
      <Image src={kolon} fill sizes="(max-width:768px) 95vw, 390px" className="object-cover" alt="Taş efektli yivli kolonlar ve spiral başlıklar" />
    </Link>
    <div>
      <p className="eyebrow">Mimari detay · Ataşehir atölyesi</p>
      <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl"><Link href={cephe}>Dış cephe dekoratif elemanları</Link></h2>
      <p className="mt-3 max-w-2xl leading-7 text-ink/75">Selçuklu motifli taçkapıdan saçak altı rölyef bordürüne, oval söveden şaşırtmalı köşe taşına kadar cephe elemanlarını projenizin ölçülerine göre hazırlıyoruz.</p>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
        <Link className="text-link" href={cephe}>8 imalat kalemini inceleyin →</Link>
        <Link className="text-link" href={sartname}>Teknik şartname rehberi</Link>
        <Link className="text-link" href={metraj}>Söve metrajı hesaplayın</Link>
      </div>
    </div>
  </section>;
}

export function CepheContact() {
  return <section className="mt-12 border-t-2 border-bronze bg-white/60 p-6 md:p-10 print:hidden">
    <h2 className="font-display text-3xl leading-tight md:text-4xl">Cephe paftanız üzerinden teklif hazırlayalım</h2>
    <p className="mt-4 max-w-3xl leading-8">Bir görünüş, bir kesit ve uygulama iliyle başlayabiliriz. Varsa metrajı, teslim tarihini ve montaj talebinizi ekleyin. Numune, imalat, sevkiyat ve montajı ayrı kalemlerde değerlendirelim.</p>
    <div className="mt-6 flex flex-wrap gap-3">
      <a className="button-primary" href={teklif()}>Pafta veya fotoğraf gönder →</a>
      <a className="button-secondary" href={whatsapp("Merhaba Ardıç, dış cephe dekoratif elemanları için projemi ve ölçüleri paylaşmak istiyorum.")}>WhatsApp’tan yaz</a>
      <a className="button-secondary" href="tel:+905436268969">0543 626 89 69</a>
    </div>
  </section>;
}
