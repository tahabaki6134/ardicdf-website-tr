"use client";

import { useState } from "react";
import { teklif, whatsapp } from "@/lib/cephe";
import { soveHesapla } from "@/lib/sove-metraji";

const fields = [
  ["en", "Açıklık eni (cm)"], ["yan", "Bir düz yanın boyu (cm)"],
  ["yukselme", "Yay yükselmesi (cm)"], ["adet", "Aynı tip pencere adedi"],
  ["denizlik", "Tek denizlik boyu (cm, isteğe bağlı)"]
] as const;
const fmt = (n: number) => n.toFixed(2).replace(".", ",");
const num = (s: string) => /^\d+(?:[.,]\d+)?$/.test(s.trim()) ? Number(s.replace(",", ".")) : NaN;

export function SoveHesabi({ initialOval }: { initialOval: boolean }) {
  const [oval, setOval] = useState(initialOval);
  const [v, set] = useState({ en: "150", yan: "180", yukselme: "50", adet: "4", denizlik: "" });
  const en = num(v.en), yan = num(v.yan), yukselme = oval ? num(v.yukselme) : 0;
  const adet = num(v.adet), denizlik = v.denizlik.trim() ? num(v.denizlik) : 0;
  const calc = oval && !yukselme ? null : soveHesapla({ en, yan, yukselme, adet, denizlik });
  const desc = oval ? "P02 yarım elips başlıklı" : "P01 düz başlıklı";
  const message = calc ? `Merhaba Ardıç, ${adet} adet ${desc} pencere sövesi için teklif rica ediyorum. Açıklık ${en} cm, bir dikme ${yan} cm. ${oval ? "Yay yükselmesi " + yukselme + " cm. " : ""}Ön metraj ${fmt(calc.sove)} m söve.${denizlik ? " Ayrıca " + adet + " adet " + denizlik + " cm denizlik (" + fmt(calc.alt) + " m)." : ""}` : "";
  const scale = calc ? Math.min(180/en, 180/(yan+yukselme)) : 1;
  const r = calc ? en*scale/2 : 0, h = calc ? yukselme*scale : 0, y = calc ? 212-yan*scale : 0;
  return <section className="mt-9 grid gap-7 border-y border-ink/20 py-8 lg:grid-cols-2 lg:gap-12">
    <div>
      <fieldset>
        <legend className="font-semibold">Başlık tipi</legend>
        <div className="mt-3 grid grid-cols-2 gap-2">{[false, true].map(o => <label key={String(o)} className={"flex min-h-12 cursor-pointer items-center gap-2 border px-3 py-3 text-sm font-semibold " + (oval === o ? "border-ink bg-ink text-white" : "border-ink/20")}>
          <input type="radio" name="tip" checked={oval === o} onChange={() => setOval(o)} />{o ? "P02 · Oval" : "P01 · Düz"}
        </label>)}</div>
      </fieldset>
      <div className="mt-6 grid items-end gap-5 sm:grid-cols-2">
        {fields.map(([key, label]) => key === "yukselme" && !oval ? null :
          <label key={key} className="block text-sm font-semibold">{label}
            <input inputMode={key === "adet" ? "numeric" : "decimal"} className="field mt-2" maxLength={10} value={v[key]}
              placeholder={key === "denizlik" ? "Hariç" : undefined} onChange={event => set({ ...v, [key]: event.target.value })} />
          </label>)}
      </div>
      <p className="mt-5 text-sm leading-6 text-ink/70">Ölçüleri aynı hat üzerinden santimetre olarak girin. {oval ? "Düz yanı denizlikten yayın başladığı kota kadar ölçün. Yükselme, o kottan tepeye olan düşey mesafedir." : "Dikme boyuna üst başlığı ikinci kez eklemeyin."}</p>
    </div>
    <div className="min-w-0 bg-white/80 p-5 md:p-7">
      {calc ? <>
        <svg className="mx-auto w-full max-w-[325px]" viewBox="0 0 360 252" role="img" aria-label={desc + " pencere şeması"}>
          <path d={`M${170-r} 212 V${y} ${oval ? "A" + r + " " + h + " 0 0 1 " + (170+r) + " " + y : "H" + (170+r)} V212`} fill="#f5f3ee" stroke="#302f2a" strokeWidth="5"/>
          <path d={`M${170-r} ${y} H${170+r} M170 ${y-h} V${y}`} stroke="#8c6a43" strokeDasharray="3 3" fill="none"/>
          <path d={`M${160-r} 214 H${180+r}`} stroke="#8c6a43" strokeWidth="4"/>
          <g fontSize="13" fill="#393830" textAnchor="middle">
            <text x="170" y="238">{en} cm</text>
            <text x="44" y={(y+212)/2}>{yan} cm</text>
            {oval && <text x="170" y={y-h-11}>↑ {yukselme} cm</text>}
          </g>
        </svg>
        <dl aria-live="polite" className="space-y-3">
          {[["Bir başlık", calc.baslik], ["Bir pencere", calc.pencere], ["Toplam söve", calc.sove], ...(denizlik ? [["Ayrıca denizlik", calc.alt] as const] : [])].map(([label, length]) =>
            <div key={label} className={"flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/10 pb-2 " + (label === "Toplam söve" ? "text-xl font-semibold" : "")}><dt>{label}</dt><dd>{fmt(Number(length))} m</dd></div>)}
        </dl>
        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <a href={whatsapp(message)} className="button-primary">Ölçüleri WhatsApp’ta aç ↗</a>
          <a href={teklif(oval ? "oval" : "duz")} className="button-secondary">Teklif formu →</a>
        </div>
        <p className="mt-4 text-xs leading-5 text-ink/65 print:hidden">WhatsApp ölçüleri taslak olarak açar. Göndermeden önce kontrol edebilirsiniz. Forma yalnızca söve tipi aktarılır.</p>
      </> : <p role="status" className="leading-7">Pozitif ölçü ve tam adet girin. Denizlik hariçse o alanı boş bırakın. Ondalıklar için virgül veya nokta kullanabilirsiniz.</p>}
    </div>
  </section>;
}
