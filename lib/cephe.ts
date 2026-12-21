import type { Metadata } from "next";
import { siteUrl } from "./seo";

export const cephe = "/dis-cephe-dekoratif-elemanlari";
export const sartname = cephe + "/teknik-sartname";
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
    body: "Mineral agregalı, çimento bağlayıcılı hazır kaplama taşını seçip şaşırtmalı derzleri ve köşe dönüşlerini kesim planına işliyoruz. Andezit grisi, numunede seçilen renk ve yüzey dokusunu tarif eder.",
    sample: "Üst bitiş, bir yatay derz ve köşe dönüşünü aynı numunede gösterin. Düşey dış kullanıma uygunluk, su emme ve donma-çözülme verilerini seçilen ürün için isteyin."
  },
  {
    id: "bordur", anchor: "selcuklu-motifli-sacak-alti-rolyef-borduru", title: "Selçuklu motifli saçak altı rölyef bordürü",
    spec: "Saçak hattı, kabartma ve köşe modülü",
    body: "Köşede desenin bütünlüğünü korumak için modül eklerini motifin bittiği yere getiriyoruz. EPS gövdeyi akrilik harçla sertleştirip negatif kalıpta döktüğümüz polimer rölyefi yerleştiriyoruz. Uyumlu koruyucu polyester kat, kumlu doku ve tek renk boya ile deseni tamamlıyoruz.",
    sample: "İki komşu modül ile köşeyi yan ışıkta inceleyin. Ana motif köşede bütün kalmalı. Derz, kabartma kanalları ve alt damlalık numunede okunmalı."
  },
  {
    id: "tackapi", anchor: "selcuklu-motifli-kademeli-tackapi", title: "Selçuklu motifli kademeli taçkapı",
    spec: "Giriş portali ve CNC oyma motif bandı",
    body: "Taç kapı imalatında çelik karkasın çevresinde kademeleri katmanlı EPS gövdeden oluşturuyoruz. Desen kuşağında çimento bağlı ahşap yonga levhayı (Betopan) CNC ile oyuyoruz. Bandın kenarlarını temizleyip parçaları atölyede yan yana prova ediyoruz. Taşıma eklerini motifin ritmine göre belirliyoruz.",
    sample: "Motif bandını iki komşu kademeyle birlikte gerçek ölçekte görün. Renk geçişini, kapı kanadının hareketini, tabela boşluğunu, üst camı ve saçak payını kesitte kontrol edin."
  },
  {
    id: "kose", anchor: "sasirtmali-kose-tasi", title: "Andezit dokulu şaşırtmalı köşe taşları",
    spec: "Uzun ve kısa kanatlı CNC kesim köşe elemanları",
    body: "Köşenin iki yüzünü birlikte ölçüp çimento bağlı ahşap yonga levhadan eş parçalar kesiyoruz. Bir sırada uzun başlayan kanat, üst sırada kısa döner. İki yüzdeki yatay derzler aynı kotta kalır. Sağ ve sol kanadı eşleştirerek kat ve sıra numarasıyla paketliyoruz.",
    sample: "Üst üste iki sırayı iki cepheden kontrol edin. Mantolama üzerinden duvara ankrajlı taşıyıcıları kapanmadan belgeleyin. Yapıştırıcının yanında yükü taşıyacak bağlantı, onaylı kesitte gösterilmeli."
  },
  {
    id: "panel", anchor: "cift-levhali-kat-arasi-motif-paneli", title: "Çift levhalı kat arası motif paneli",
    spec: "Ajur kesim ve gölge derinliği",
    body: "Arka levhayı bütün bırakıyoruz. Ön levhayı motif boyunca tam keserek arka yüzde gölge oluşturuyoruz. Bu yüzeyde levhanın kendi taş dokusunu koruyoruz.",
    sample: "Bir motif tekrarını iki levha üst üste iken inceleyin. Kesim köşelerini, gölgeyi ve iki levhanın birbiriyle hizasını kontrol edin."
  }
];
