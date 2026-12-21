import Link from "next/link";
import { CepheContact, CepheNav } from "@/components/cephe";
import { cephe, cepheMeta, kalemler, sartname, teklif } from "@/lib/cephe";

const title = "Dış cephe dekoratif elemanları teknik şartnamesi";
export const metadata = cepheMeta(sartname, "Dış Cephe Dekoratif Elemanları Teknik Şartnamesi",
  "Andezit görünümlü cephede saçak altı bordürü, Selçuklu motifli taçkapı ve CNC kesim paneller için örnek teknik şartname ve numune kabul rehberi.");

export default function Sartname() {
  return <main className="page-shell cephe-page">
    <CepheNav path={sartname} name={title} />
    <article>
      <header className="max-w-4xl">
        <p className="eyebrow">Andezit görünümlü cephe · Teknik rehber</p>
        <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.1]">{title}</h1>
        <p className="mt-6 text-xl leading-8">Selçuklu motifli bir bordürün köşede nasıl döndüğü, bir taçkapının kademeleri arasında gölgenin nasıl oluştuğu ve taş dokusunun ek yerinde nasıl devam ettiği ilk numunede görülebilir.</p>
        <p className="mt-4 leading-7 text-ink/75">Ardıç atölyesinde üretim öncesi numuneleri cephe çizimlerinize göre hazırlıyoruz. Bu rehberde malzeme, işçilik ve yüzey kalitesini şartnamenizde nasıl tarif edebileceğinizi bulabilirsiniz.</p>
        <div className="mt-6 flex flex-wrap gap-3 print:hidden"><a className="button-primary" href={teklif()}>Şartnamenizi gönderin →</a><Link className="button-secondary" href={cephe}>Atölye örneklerini inceleyin</Link></div>
      </header>
      <section className="mt-12 grid gap-8 border-y border-ink/20 py-9 lg:grid-cols-2">
        <div><h2 className="font-display text-3xl">Malzemeyi ve görünüşü ayrı tarif edin</h2>
          <p className="mt-4 leading-8">“Andezit dokulu” bir renk ve doku tarifidir. Doğal andezit, kalıpta dokulandırılmış çimento esaslı kaplama ve taş efektli hafif bir profilin ağırlığı, kenar bitişi ve montajı farklıdır. Her kalemde gövdeyi, görünen yüzeyi, motifin işlenişini ve onaylanacak renk numunesini belirtin.</p>
        </div>
        <div><h2 className="font-display text-3xl">Örnek şartname maddesi</h2>
          <blockquote className="mt-4 border-l-2 border-bronze pl-5 leading-8">“Üretici, saçak altı rölyef bordürü için iki bitişik modül ve bir köşe dönüşünü tam ölçekte hazırlayacaktır. Motif devamı, birleşim çizgisi, renk, yüzey dokusu ve damlalık birlikte incelenecektir. Onaylanan numune kodlanarak seri imalatın kabulünde saklanacaktır.”</blockquote>
        </div>
      </section>
      <section className="mt-12">
        <h2 className="font-display text-4xl leading-tight">İmalat numunesi nasıl kontrol edilir?</h2>
        <p className="mt-4 max-w-3xl leading-8">Her imalat için renk, doku ve birleşim detaylarını numune üzerinde kontrol edin. Başlıklardan ilgili üretim sürecine ulaşabilirsiniz.</p>
        <div className="mt-7 grid gap-5">
          {kalemler.map((item, i) => <section key={item.id} id={item.anchor} className="grid items-start gap-4 border-t border-ink/15 pt-6 md:grid-cols-[2fr_3fr] md:gap-10">
            <div><p className="text-sm font-semibold text-bronze">0{i + 1} / {item.spec}</p>
              <h3 className="mt-2 font-display text-2xl leading-snug"><Link href={cephe + "#" + item.anchor} className="hover:underline">{item.title} ↗</Link></h3>
            </div>
            <p className="leading-7">{item.sample}</p>
          </section>)}
        </div>
      </section>
      <section className="mt-12 max-w-4xl border-t-2 border-bronze pt-8">
        <h2 className="font-display text-3xl">Mantolama ve dekorun birleşimi</h2>
        <p className="mt-4 leading-8">Bordürün doğrudan duvara oturduğu bir projede ısı yalıtımının nerede biteceğini işaretleyin. Taş yünü ile EPS’nin buluştuğu kesitte kaplama dönüşü, su tahliyesi ve yangın detayları gösterilmeli. Mantolama ekibi ile dekor ekibinin teslim sınırları fiyat teklifinde ayrı yazılmalı.</p>
        <p className="mt-4 leading-8">Cephede rüzgâr, taşıyıcı yüzey ve katman ağırlığı değiştikçe bağlantı da değişir. Dübel ve ankraj tipi, aralığı, gömme derinliği, karkas ve yangın performansı proje ekibinin onaylı hesabı ve uygulama kesitleriyle belirlenir. Bu rehber ön teklif içindir.</p>
        <h2 className="mt-10 font-display text-3xl">Üreticiden hangi belgeleri istemeli?</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7">
          <li>Onaylı motif çizimleri, imalat paftaları ve birleşimleri gösteren kesitler.</li>
          <li>Seçilen ürünün teknik föyü, dış ortam koşullarına uygunluk bilgileri ve onaylı yüzey numunesi. Erzurum gibi don riski bulunan yerlerde özellikle donma-çözülme verisini kontrol edin.</li>
          <li>Montaj provası fotoğrafları, kapanmadan önce bağlantı kayıtları, numaralı sevkiyat listesi ve saha teslim tutanağı.</li>
        </ol>
        <Link className="text-link mt-6 inline-block" href={cephe}>Cephe üretim yöntemleri ve atölye örnekleri →</Link>
      </section>
    </article>
    <CepheContact />
  </main>;
}
