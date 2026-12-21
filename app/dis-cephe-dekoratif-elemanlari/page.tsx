import Link from "next/link";
import Image from "next/image";
import { CepheContact, CepheNav } from "@/components/cephe";
import { kalemler, cephe, sartname, metraj, cepheMeta, kemer, motif, kolon, teklif, whatsapp } from "@/lib/cephe";

const title = "Dış cephe dekoratif elemanları imalatı";
export const metadata = cepheMeta(cephe, "Dış Cephe Dekoratif Elemanları İmalatı, İstanbul",
  "Ardıç, İstanbul’da Selçuklu motifli taçkapı, saçak altı rölyef bordürü, motif paneli, köşe taşı ve oval söve üretir. Paftanızı gönderin, kalem bazında teklif alın.");

export default function Cephe() {
  return <main className="page-shell cephe-page">
    <CepheNav path={cephe} name={title} />
    <section className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <div>
        <p className="eyebrow">Ardıç · İstanbul, Ataşehir</p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.06]">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8">Selçuklu motifli taçkapı, saçak altı bordürü, söve ve kat arası panelleri cephe çiziminize göre üretiyoruz. CNC kesim, kalıp, rölyef dökümü ve yüzey işlemlerini İstanbul’daki atölyemizde bir araya getiriyoruz.</p>
        <p className="mt-3 max-w-2xl leading-7 text-ink/75">Taş görünümlü bir cephede önce bir köşe, bir motif ve bir pencere birleşimini çalışıyoruz. Böylece numune aşamasında hem rengi hem de gölgeyi gerçek ölçekte görebilirsiniz.</p>
        <div className="mt-6 flex flex-wrap gap-3"><a className="button-primary" href={teklif()}>Cephe teklifi iste →</a><Link className="button-secondary" href={sartname}>Teknik şartname rehberi</Link></div>
      </div>
      <figure>
        <div className="relative aspect-[5/4] bg-smoke/25"><Image priority src={kemer} fill className="object-contain" sizes="(min-width:1024px) 540px, 95vw" alt="Ardıç’ın kabartma desenli dekoratif giriş kemeri, atölye üretimi" /></div>
        <figcaption className="mt-3 text-sm leading-6 text-ink/75">Atölyeden örnek · <a className="underline underline-offset-4" href="https://www.ardicdf.com/tr/works/decorative-entrance-arch">Dekoratif giriş kemeri üretimini görün ↗</a></figcaption>
      </figure>
    </section>
    <nav aria-label="İmalat kalemlerine git" className="my-12 grid gap-x-8 border-y border-ink/20 py-5 md:grid-cols-2">
      {kalemler.map((item, index) => <a key={item.id} href={"#" + item.anchor} className="flex items-center gap-3 py-3 font-semibold hover:text-bronze"><span className="text-sm text-bronze">0{index + 1}</span>{item.title} ↓</a>)}
    </nav>
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
      {kalemler.map((item, i) => <section key={item.id} id={item.anchor} className="flex min-w-0 flex-col border-t-2 border-bronze pt-5">
        <p className="text-sm font-semibold text-bronze">0{i+1} / {item.spec}</p>
        <h2 className="mt-3 font-display text-3xl leading-tight">{item.title}</h2>
        <p className="mb-5 mt-4 leading-8 text-ink/80">{item.body}</p>
        <div className="mt-auto">
          <p className="bg-white/70 p-4 text-sm leading-6"><strong>Metraj </strong>· {item.measure}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 print:hidden">
            <a className="text-link" href={teklif(item.id)} aria-label={item.title + " için teklif iste"}>Teklif iste</a>
            <a className="text-link" href={whatsapp("Merhaba Ardıç, " + item.title + " için fiyat almak istiyorum. Ölçü ve çizimi paylaşabilir miyim?")}>WhatsApp</a>
            <Link href={sartname + "#" + item.anchor} className="text-link">Numune kontrolü</Link>
            {["duz","oval"].includes(item.id) && <Link href={metraj + (item.id === "duz" ? "?tip=duz" : "")} className="text-link">Metraj hesapla →</Link>}
          </div>
        </div>
      </section>)}
    </div>
    <section className="mt-16 border-t border-ink/20 pt-10">
      <p className="eyebrow">Üretim arşivi</p>
      <h2 className="mt-3 font-display text-4xl">Rölyef detayından bitmiş yüzeye</h2>
      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        {[[motif, "Kolon gövdesinde kabartma deseni", "/works/historical-thematic-environments"], [kolon, "Taş efektli yivli kolonlar ve süslemeli başlıklar", "https://www.ardicdf.com/tr/works/classical-decorative-columns"]].map(([src, label, href]) =>
          <a key={src} href={href}><div className="relative aspect-[4/3] bg-smoke/30"><Image src={src} alt={label} fill className="object-contain" sizes="(min-width:640px) 46vw, 95vw" /></div><p className="mt-3 font-semibold">{label} ↗</p></a>)}
      </div>
      <p className="mt-6 leading-7">İlgili üretim süreçleri · <Link className="text-link" href="/cnc-strafor-isleme">CNC strafor işleme</Link> · <Link className="text-link" href="/rolyef-ve-mimari-dekor">Mimari rölyef</Link> · <Link className="text-link" href="/works/cnc-manufacturing-processes">Atölye fotoğrafları</Link></p>
    </section>
    <CepheContact />
  </main>;
}
