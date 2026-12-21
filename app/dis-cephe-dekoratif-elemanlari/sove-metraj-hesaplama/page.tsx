import Link from "next/link";
import { CepheNav } from "@/components/cephe";
import { SoveHesabi } from "@/components/sove-hesabi";
import { cephe, cepheMeta, metraj, sartname } from "@/lib/cephe";

const title = "Pencere sövesi metraj hesaplama";
export const metadata = cepheMeta(metraj, "Söve Metraj Hesaplama · Düz ve Oval Pencere",
  "Pencere açıklığı, yan boyu ve yay yükselmesiyle düz veya yarım elips başlıklı söveyi metre olarak hesaplayın. Denizlik metrajını ayrıca görün.");

export default function Metraj({ searchParams }: { searchParams: { tip?: string } }) {
  return <main className="page-shell cephe-page">
    <CepheNav path={metraj} name={title} />
    <p className="eyebrow">P01 ve P02 · Ön metraj</p>
    <h1 className="mt-4 font-display text-4xl leading-tight md:text-6xl">{title}</h1>
    <p className="mt-5 max-w-3xl text-lg leading-8">Düz ve yarım elips başlıkların boyunu, iki dikmeyi ve toplam söve uzunluğunu hesaplayın. Başlangıçtaki ölçüler örnektir. Denizlik sonucu ayrı gösterilir.</p>
    <SoveHesabi initialOval={searchParams.tip !== "duz"} />
    <section className="mt-10 max-w-3xl space-y-4 leading-8">
      <h2 className="font-display text-3xl">Oval söve metrajı nasıl hesaplanır?</h2>
      <p>Bir pencerede iki düz yanın toplamına başlık boyu eklenir. Düz başlıkta bu değer açıklık enidir. Yarım elips için yatay yarı eksen açıklığın yarısı, düşey yarı eksen yay yükselmesidir. Hesaplayıcı eğriyi sayısal olarak ölçer ve sonucu adetle çarptıktan sonra yuvarlar.</p>
      <p>Örneğin eni 150 cm ve her yanı 180 cm olan dört düz pencerede toplam söve 4 × (1,80 + 1,80 + 1,50) = 20,40 metredir. Başlığı 50 cm yükselen bir yarım elipse çevirdiğinizde toplam 22,33 metreye çıkar. Denizlik her iki durumda da ayrıca ölçülür.</p>
      <p>Bu hesap açıklık hattı içindir. Dış kontur, profil genişliği, gönye kesimleri, fire ve montaj payları dahil değildir. Dairesel basık kemer veya serbest eğri için tam ölçülü şablon ve çizimdeki yay boyu kullanılmalıdır.</p>
      <div className="flex flex-wrap gap-5 print:hidden">
        <Link href={cephe + "#oval-yarim-elips-pencere-sovesi"} className="text-link">Oval söve imalatı →</Link>
        <Link href={sartname} className="text-link">Teknik şartname ve kabul kontrolü →</Link>
      </div>
    </section>
  </main>;
}
