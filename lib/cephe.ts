import type { Metadata } from "next";
import { siteUrl } from "./seo";

export const cephe = "/dis-cephe-dekoratif-elemanlari";
export const sartname = cephe + "/teknik-sartname";
export const metraj = cephe + "/sove-metraj-hesaplama";
const gallery = "/projects/portfolio/historical-thematic-environments/";
export const kemer = "/projects/portfolio/commercial-brand-installations/historical-thematic-environments-25.jpeg";
export const motif = gallery + "ornamental-white-column-shaft-relief-01.png";
export const kolon = gallery + "historical-thematic-environments-04.jpeg";
export const teklif = (id = "cephe") => "https://www.ardicdf.com/tr/contact?facade=" + encodeURIComponent(id) + "#brief";
export const whatsapp = (text: string) => "https://wa.me/905436268969?text=" + encodeURIComponent(text);

export function cepheMeta(path: string, title: string, description: string): Metadata {
  const url = siteUrl + path;
  const name = title + " | ARDIÇ";
  const image = { url: siteUrl + kolon, alt: "Ardıç üretimi taş efektli kolonlar ve spiral başlıklar" };
  return {
    title: { absolute: name }, description, alternates: { canonical: url },
    openGraph: { url, title: name, description, locale: "tr_TR", siteName: "Ardıç Design & Fabrication", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: name, description, images: [image.url] }
  };
}

export const kalemler = [
  {
    id: "subasman", anchor: "andezit-dokulu-subasman", title: "Andezit dokulu subasman kaplaması",
    spec: "Su basman hattında basamaklar, girişler ve dış köşeler",
    body: "Zemin kotu boyunca kaplama yüksekliğini her basamakta ayrı ölçüyoruz. Mineral agregalı, çimento bağlayıcılı hazır kaplama taşını seçip şaşırtmalı derzleri ve köşe dönüşlerini kesim planına işliyoruz. Andezit grisi, numunede seçilen renk ve yüzey dokusunu tarif eder.",
    sample: "Üst bitiş, bir yatay derz ve köşe dönüşünü aynı numunede gösterin. Düşey dış kullanıma uygunluk, su emme ve donma-çözülme verilerini seçilen ürün için isteyin.",
    measure: "m² · Her kademenin net yüksekliği × uzunluğu. Açıklıkları düşün, dönüşleri bir kez ekleyin."
  },
  {
    id: "bordur", anchor: "selcuklu-motifli-sacak-alti-rolyef-borduru", title: "Selçuklu motifli saçak altı rölyef bordürü",
    spec: "B02 · Saçak hattı, kabartma ve köşe modülü",
    body: "Motifi önce iki köşe arasına yayıyoruz. Örneğin 600 mm yüksekliğinde, 200 mm çıkmalı bir bordürde iki metrelik modüller kullanıldığında son parçayı motifin tam bittiği yerden bölüyoruz. EPS gövdeyi akrilik harçla sertleştirip negatif kalıpta döktüğümüz polimer rölyefi yerleştiriyoruz. Uyumlu koruyucu polyester kat, kumlu doku ve tek renk boya ile deseni tamamlıyoruz.",
    sample: "İki komşu modül ile köşeyi yan ışıkta inceleyin. Ana motif köşede bütün kalmalı. Derz, kabartma kanalları ve alt damlalık numunede okunmalı.",
    measure: "m · Saçak altındaki bitmiş hat. Aynı köşeyi iki cephede saymayın. Özel dönüşleri ayrıca işaretleyin."
  },
  {
    id: "tackapi", anchor: "selcuklu-motifli-kademeli-tackapi", title: "Selçuklu motifli kademeli taçkapı",
    spec: "T01 · Giriş portali ve CNC oyma motif bandı",
    body: "Taç kapı imalatında çelik karkasın çevresinde kademeleri katmanlı EPS gövdeden oluşturuyoruz. Örnek bir kesitte yalnızca desen kuşağında 18 mm çimento bağlı ahşap yonga levha (Betopan) kullanıyoruz. CNC ile oyulan bandın kenarlarını temizleyip parçaları atölyede yan yana prova ediyoruz. Taşıma eklerini motifin ritmine göre belirliyoruz.",
    sample: "Motif bandını iki komşu kademeyle birlikte gerçek ölçekte görün. Renk geçişini, kapı kanadının hareketini, tabela boşluğunu, üst camı ve saçak payını kesitte kontrol edin.",
    measure: "takım · Net geçiş, dış en ve boy, kademe derinlikleri ve yan dönüşler. Karkas ile montaj kapsamını ayrıca yazın."
  },
  {
    id: "kose", anchor: "sasirtmali-kose-tasi", title: "Andezit dokulu şaşırtmalı köşe taşları",
    spec: "Uzun ve kısa kanatlı CNC kesim köşe elemanları",
    body: "Köşenin iki yüzünü birlikte ölçüp çimento bağlı ahşap yonga levhadan eş parçalar kesiyoruz. Bir sırada uzun başlayan kanat, üst sırada kısa döner. İki yüzdeki yatay derzler aynı kotta kalır. Sağ ve sol kanadı eşleştirerek kat ve sıra numarasıyla paketliyoruz.",
    sample: "Üst üste iki sırayı iki cepheden kontrol edin. Mantolama üzerinden duvara ankrajlı taşıyıcıları kapanmadan belgeleyin. Yapıştırıcının yanında yükü taşıyacak bağlantı, onaylı kesitte gösterilmeli.",
    measure: "m · Düşey köşe hattı. İki kanat ölçüsü ve sıra sayısı, parça listesinde ayrıca yer alır."
  },
  {
    id: "panel", anchor: "cift-levhali-kat-arasi-motif-paneli", title: "Çift levhalı kat arası motif paneli",
    spec: "M01 · Pencere aksında ajur kesim ve gölge derinliği",
    body: "Arka levhayı bütün bırakıyoruz. Ön levhayı motif boyunca tam keserek arka yüzde gölge oluşturuyoruz. Örnek katman düzeni 130 mm EPS, 10 mm düz arkalık ve 10 mm CNC kesimli ön levhadır. Burada levhanın taş dokusunu açık bırakıyoruz. Görünür yüze polyester veya kumlama uygulamıyoruz.",
    sample: "Bir motif tekrarını iki levha üst üste iken inceleyin. Kesim köşelerini, gölgeyi, pencere orta aksını ve denizlikle aradaki boşluğu birlikte kontrol edin.",
    measure: "adet · Net görünür en × boy, desen yönü, aks ve kat. Farklı ebatları ayrı tip olarak sayın."
  },
  {
    id: "duz", anchor: "duz-baslikli-pencere-sovesi", title: "Düz başlıklı pencere sövesi",
    spec: "P01 · İki yan dikme ve düz üst başlık",
    body: "Dikmelerin alt ucunu denizliğin bitmiş kotundan, üst başlığı ise iki birleşim noktası arasından ölçüyoruz. EPS profili kesip akrilik sertleştirme katı, uyumlu koruyucu kaplama, kumlu doku ve boya ile bitiriyoruz. Profilin pencere önüne ne kadar çıktığını yan kesitte gösteriyoruz.",
    sample: "Üst köşedeki iki profilin silme çizgileri kesintisiz dönmeli. Alt uç denizliğe oturduğunda doğramanın su çıkışlarını kontrol edin.",
    measure: "m · İki yan boy ve bir düz başlık. Denizlik, söve uzunluğuna katılmaz."
  },
  {
    id: "oval", anchor: "oval-yarim-elips-pencere-sovesi", title: "Oval başlıklı pencere sövesi",
    spec: "P02 · Yarım elips başlık ve tam boy şablon",
    body: "Oval söve için iki yay başlangıcının arasını ve bu hattan tepe noktasına kadar yüksekliği alıyoruz. Yarım elipsi bire bir şablonda çıkarıp düşey profillerle teğet geçişini deniyoruz. Aynı açıklıktaki iki pencerenin yükselmesi değiştiğinde başlık boyu ve kesim şablonu da değişir.",
    sample: "Yay başlangıçları aynı kotta olmalı. Tepe noktasını orta aksta ve dikmelerle geçişi tam boy şablonda kontrol edin. Düzensiz kemerlerde ölçülmüş eğriyi esas alın.",
    measure: "m · İki düz yan boy ve yarım elipsin gerçek yay uzunluğu. Başlıkta yatay açıklığı kullanmak metrajı eksiltir."
  },
  {
    id: "denizlik", anchor: "dekoratif-denizlik", title: "Mermerle bütünleşen dekoratif denizlik",
    spec: "Alt profil, yan dönüş ve damlalık birleşimi",
    body: "Mermer denizlik, iki söve ayağı ve alttaki motif panelini aynı yan kesitte çözüyoruz. Dekoratif alt profili, damlalık çıkışını açık bırakacak şekilde hazırlıyoruz. Mermerin kendi mesnet ve bağlantısı ayrıca projelendirilir. Alt dekoratif profil mermer yükünü taşımaz.",
    sample: "Köşe parçasını mermerle birlikte prova edin. Su denemesinde tahliyenin açık kaldığını, suyun söve ayağından panel arkasına geçmediğini kontrol edin.",
    measure: "adet ve m · Her açıklık için bir denizlik. Tek boy ile adedi çarpın. Derinliği, uç dönüşlerini ve mermer tedarikini ayrıca belirtin."
  }
];
