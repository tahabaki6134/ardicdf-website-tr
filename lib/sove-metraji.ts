// Length along the opening line. Input in centimetres, output in metres.
export type SoveOlcu = { en: number; yan: number; yukselme: number; adet: number; denizlik: number };
export function soveHesapla({ en, yan, yukselme, adet, denizlik }: SoveOlcu) {
  if (![en, yan, yukselme, denizlik].every(x => Number.isFinite(x) && x >= 0 && x <= 10000) ||
      en === 0 || yan === 0 || !Number.isInteger(adet) || adet < 1 || adet > 100000) return null;
  let baslik = en / 100;
  if (yukselme > 0) {
    // Composite Simpson integration over a quadrant, reflected about the centre.
    const a = en / 2, b = yukselme, steps = 512, h = Math.PI / (2 * steps);
    let sum = 0;
    for (let i = 0; i <= steps; i++) {
      const t = i * h;
      const weight = i === 0 || i === steps ? 1 : i % 2 ? 4 : 2;
      sum += weight * Math.hypot(a * Math.sin(t), b * Math.cos(t));
    }
    baslik = 2 * h * sum / 300;
  }
  const pencere = 2 * yan / 100 + baslik;
  return { baslik, pencere, sove: pencere * adet, alt: denizlik * adet / 100 };
}
