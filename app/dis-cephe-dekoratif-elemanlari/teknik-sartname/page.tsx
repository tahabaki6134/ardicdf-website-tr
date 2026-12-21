import Link from "next/link";
import { CepheContact, CepheNav } from "@/components/cephe";
import { cephe, cepheMeta, kalemler, metraj, sartname, teklif } from "@/lib/cephe";

const title = "Dış cephe dekoratif elemanları teknik şartnamesi";
export const metadata = cepheMeta(sartname, "Dış Cephe Dekoratif Elemanları Teknik Şartnamesi",
  "Andezit görünümlü cephede saçak altı bordürü, Selçuklu motifli taçkapı, CNC kesim panel ve söve için örnek teknik şartname, metraj ve numune kabul rehberi.");

export default function Sartname() {
  return <main className="page-shell cephe-page">
    <CepheNav path={sartname} name={title} />
    <article>
      <header className="max-w-4xl">
        <p className="eyebrow">Andezit görünümlü cephe · Teknik rehber</p>
        <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.1]">{title}</h1>
        <p className="mt-6 text-xl leading-8">Bir söve teklifinde iki firma da metre fiyatı verebilir. Biri oval başlığı açıklık genişliğiyle, diğeri yay boyuyla hesaplarsa toplamlar karşılaştırılamaz. Bu rehber, sekiz cephe imalatını aynı ölçü ve numune koşullarıyla fiyatlandırabilmeniz için hazırlandı.</p>
        <p className="mt-4 leading-7 text-ink/75">Ardıç olarak cephe görünüşünü ve kesitlerini inceleyip numune, atölye üretimi ve montaj kapsamını kalem kalem çıkarıyoruz. Aşağıdaki tip kodları örnektir. Kendi paftanızdaki kodları kullanabilirsiniz.</p>
        <div className="mt-6 flex flex-wrap gap-3 print:hidden"><a className="button-primary" href={teklif()}>Şartnamenizi gönderin →</a><Link className="button-secondary" href={metraj}>Pencere metrajını hesaplayın</Link></div>
      </header>
      <section className="mt-12 grid gap-8 border-y border-ink/20 py-9 lg:grid-cols-2">
        <div><h2 className="font-display text-3xl">Malzemeyi ve görünüşü ayrı tarif edin</h2>
          <p className="mt-4 leading-8">“Andezit dokulu” bir renk ve doku tarifidir. Doğal andezit, kalıpta dokulandırılmış çimento esaslı kaplama ve taş efektli hafif bir profilin ağırlığı, kenar bitişi ve montajı farklıdır. Her kalemde gövdeyi, görünen yüzeyi, renk numunesini ve ölçü birimini yazın.</p>
        </div>
        <div><h2 className="font-display text-3xl">Örnek şartname maddesi</h2>
          <blockquote className="mt-4 border-l-2 border-bronze pl-5 leading-8">“Üretici, saçak altı rölyef bordürü için iki bitişik modül ve bir köşe dönüşünü tam ölçekte hazırlayacaktır. Motif devamı, birleşim çizgisi, renk, yüzey dokusu ve damlalık birlikte incelenecektir. Onaylanan numune kodlanarak seri imalatın kabulünde saklanacaktır.”</blockquote>
        </div>
      </section>
      <section className="mt-12">
        <h2 className="font-display text-4xl leading-tight">Numune kabulü ve metraj kontrol listesi</h2>
        <p className="mt-4 max-w-3xl leading-8">Paftadaki her tip için örnek parça, ölçü birimi ve kontrol noktasını aşağıdaki gibi eşleştirin. Kalem adına tıklayarak atölyede nasıl üretildiğini inceleyebilirsiniz.</p>
        <div className="mt-7 grid gap-5">
          {kalemler.map((item, i) => <section key={item.id} id={item.anchor} className="grid items-start gap-4 border-t border-ink/15 pt-6 md:grid-cols-[2fr_3fr] md:gap-10">
            <div><p className="text-sm font-semibold text-bronze">0{i + 1} / {item.spec}</p>
              <h3 className="mt-2 font-display text-2xl leading-snug"><Link href={cephe + "#" + item.anchor} className="hover:underline">{item.title} ↗</Link></h3>
            </div>
            <div className="leading-7"><p>{item.sample}</p><p className="mt-3 text-sm leading-6 text-ink/70">{item.measure}</p></div>
          </section>)}
        </div>
      </section>
      <section className="mt-12 max-w-4xl border-t-2 border-bronze pt-8">
        <h2 className="font-display text-3xl">Mantolama ve dekorun birleşimi</h2>
        <p className="mt-4 leading-8">Söve, denizlik ve bordürün doğrudan duvara oturduğu bir projede ısı yalıtımının nerede biteceğini işaretleyin. Taş yünü ile EPS’nin buluştuğu kesitte kaplama dönüşü, su tahliyesi ve yangın detayları gösterilmeli. Mantolama ekibi ile dekor ekibinin teslim sınırları fiyat teklifinde ayrı yazılmalı.</p>
        <p className="mt-4 leading-8">Cephede rüzgâr, taşıyıcı yüzey ve katman ağırlığı değiştikçe bağlantı da değişir. Dübel ve ankraj tipi, aralığı, gömme derinliği, karkas ve yangın performansı proje ekibinin onaylı hesabı ve uygulama kesitleriyle belirlenir. Bu rehber ön teklif içindir.</p>
        <h2 className="mt-10 font-display text-3xl">Üreticiden hangi belgeleri istemeli?</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7">
          <li>Görünüşe bağlı tip listesi, aks ve kat numaralı metraj, birleşimleri gösteren kesitler.</li>
          <li>Seçilen ürünün teknik föyü, dış ortam koşullarına uygunluk bilgileri ve onaylı yüzey numunesi. Erzurum gibi don riski bulunan yerlerde özellikle donma-çözülme verisini kontrol edin.</li>
          <li>Montaj provası fotoğrafları, kapanmadan önce bağlantı kayıtları, numaralı sevkiyat listesi ve saha teslim tutanağı.</li>
        </ol>
        <p className="mt-7 leading-8"><strong>Örnek kayıt</strong> · Batı cephesi / ikinci kat / 4. aks / P02. Aynı satırda şablon numarası, ölçülen yay boyu, son yüzey numunesi, kontrol tarihi ve varsa düzeltme talebini saklayın.</p>
        <Link className="text-link mt-6 inline-block" href={cephe}>Cephe üretim yöntemleri ve atölye örnekleri →</Link>
      </section>
    </article>
    <CepheContact />
  </main>;
}
