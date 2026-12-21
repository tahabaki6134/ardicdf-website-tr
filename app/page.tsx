import { ManufacturingHome } from "@/components/manufacturing-pages";
import { manufacturingMetadata } from "@/lib/manufacturing-meta";
import { manufacturingLanguage as lang } from "@/lib/manufacturing-site";

export const metadata = manufacturingMetadata(
  lang === "tr" ? "Sahne Dekoru ve Dış Cephe İmalatı, İstanbul" : "Bespoke Fabrication · Furniture, Facades & Custom Objects",
  lang === "tr" ? "İstanbul Ataşehir’de CNC strafor işleme, sahne dekoru, cephe sövesi, rölyef ve büyük ölçekli 3D baskı. Çiziminizi gönderin, üretim ve montaj teklifi alın." : "Epoxy casting, composites, 3D printing and woodworking in Istanbul. Fitted and freestanding furniture and facade elements, from design to installation.",
  { en: "/", tr: "/" }, lang
);
export default function HomePage() { return <ManufacturingHome lang={lang} />; }
