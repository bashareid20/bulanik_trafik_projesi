/**
 * Mamdani Bulanık Mantık Çıkarım Motoru
 * Kaynak: Vatchova & Boneva (2023), Mathematics 11(2), 373
 */

// Üçgen Üyelik Fonksiyonu: a = sol taban, b = tepe, c = sağ taban
function trimf(x, [a, b, c]) {
  if (x <= a || x >= c) {
    if (x === a && a === b) return 1;
    if (x === c && b === c) return 1;
    return 0;
  }
  if (x === b) return 1;
  if (x < b) return (x - a) / (b - a);
  return (c - x) / (c - b);
}

// Giriş Üyelik Fonksiyonları (0 - 1200 araç/saat)
// Örnek nokta (e1 = 1125): Orta = 0.125 (~0.13), Uzun = 0.875 (~0.88)
const INPUT_MF = {
  kisa: [0, 0, 600],
  orta: [0, 600, 1200],
  uzun: [600, 1200, 1200]
};

// Çıkış Üyelik Fonksiyonları (0 - 100 saniye yeşil ışık süresi)
const OUTPUT_MF = {
  cok_kisa: [0, 0, 25],
  kisa:     [0, 25, 50],
  orta:     [25, 50, 75],
  uzun:     [50, 75, 100],
  cok_uzun: [75, 100, 100]
};

const TERM_LABELS = {
  kisa: "Kısa",
  orta: "Orta",
  uzun: "Uzun",
  cok_kisa: "Çok Kısa",
  cok_uzun: "Çok Uzun"
};

// Makaledeki 9 Kural Tablosu: [Ana Cadde (e1), Ters Yol (e2), Çıkış Süresi (u1)]
const RULE_BASE = [
  { main: "kisa", side: "kisa", out: "orta" },
  { main: "kisa", side: "orta", out: "kisa" },
  { main: "kisa", side: "uzun", out: "cok_kisa" },
  { main: "orta", side: "kisa", out: "uzun" },
  { main: "orta", side: "orta", out: "orta" },
  { main: "orta", side: "uzun", out: "kisa" },
  { main: "uzun", side: "kisa", out: "cok_uzun" },
  { main: "uzun", side: "orta", out: "uzun" },
  { main: "uzun", side: "uzun", out: "orta" }
];

function evaluateMamdani(e1, e2) {
  // 1. Bulanıklaştırma (Fuzzification)
  const muMain = {
    kisa: trimf(e1, INPUT_MF.kisa),
    orta: trimf(e1, INPUT_MF.orta),
    uzun: trimf(e1, INPUT_MF.uzun)
  };

  const muSide = {
    kisa: trimf(e2, INPUT_MF.kisa),
    orta: trimf(e2, INPUT_MF.orta),
    uzun: trimf(e2, INPUT_MF.uzun)
  };

  // 2. Kural Değerlendirme (VE = Math.min)
  const activeRules = [];
  for (const rule of RULE_BASE) {
    const strength = Math.min(muMain[rule.main], muSide[rule.side]);
    if (strength > 0) {
      activeRules.push({
        ...rule,
        strength
      });
    }
  }

  // 3. Birleştirme (max) ve Ağırlık Merkezi (COA - Center of Area) Durulaştırma
  let numerator = 0;
  let denominator = 0;
  const curvePoints = [];

  for (let t = 0; t <= 100; t += 0.5) {
    let aggregatedMu = 0;
    for (const r of activeRules) {
      const clipped = Math.min(r.strength, trimf(t, OUTPUT_MF[r.out]));
      aggregatedMu = Math.max(aggregatedMu, clipped);
    }
    curvePoints.push({ t, mu: aggregatedMu });
    numerator += t * aggregatedMu;
    denominator += aggregatedMu;
  }

  const u1Fuzzy = denominator === 0 ? 50 : numerator / denominator;
  const u2Fuzzy = 100 - u1Fuzzy;

  // Klasik Orantılı Denetleyici: u1 = 100 * e1 / (e1 + e2)
  const totalVehicles = e1 + e2;
  const u1Classic = totalVehicles === 0 ? 50 : 100 * (e1 / totalVehicles);
  const u2Classic = 100 - u1Classic;

  return {
    muMain,
    muSide,
    activeRules,
    curvePoints,
    u1Fuzzy,
    u2Fuzzy,
    u1Classic,
    u2Classic
  };
}
