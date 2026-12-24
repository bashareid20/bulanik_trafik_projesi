const SLIDES = [
  {
    title: "1. Bulanık Mantıkla Trafik Işığı Kontrolü",
    html: `
      <p><strong>Çalışma Konusu:</strong> Mamdani Bulanık Denetleyicinin Gerçeklenmesi ve Klasik Denetleyiciyle Karşılaştırma</p>
      <ul>
        <li><strong>Makale:</strong> Vatchova &amp; Boneva (2023), <em>Mathematics</em> 11(2), 373</li>
        <li><strong>DOI:</strong> 10.3390/math11020373 (Scopus / WoS İndeksli)</li>
        <li><strong>Amaç:</strong> Yoğun iki kavşaklı bir trafik ağında sabit 100 saniyelik çevrim süresini ana cadde ve ters yol arasında en dengeli şekilde paylaştırmak.</li>
      </ul>
    `,
    note: "Merhaba hocam. Bugün 2023 yılında Mathematics dergisinde yayımlanan Vatchova ve Boneva'nın bulanık mantık tabanlı trafik ışığı kontrolü çalışmasını ve hazırladığım canlı gerçeklemeyi sunacağım."
  },
  {
    title: "2. Problem Tanımı ve Sistem Yapısı",
    html: `
      <ul>
        <li><strong>Ortam:</strong> Kapasitesi dolmuş (doygun / oversaturated), birbirine bağlı 2 kavşaklı yol ağı.</li>
        <li><strong>Sabit Çevrim Kuralı:</strong> <code>u₁ + u₂ = 100 saniye</code></li>
        <li><strong>Girişler:</strong> Ana caddedeki araç sayısı (<code>e₁</code>) ve ters yoldaki araç sayısı (<code>e₂</code>) [araç/saat].</li>
        <li><strong>Çıkış:</strong> Ana caddenin yeşil ışık süresi (<code>u₁</code>). Kalan süre (<code>u₂</code>) ters yola ayrılır.</li>
        <li><strong>Geri Besleme:</strong> Her 1 saatlik simülasyon sonunda yeni araç sayıları ölçülerek denetleyiciye geri gönderilir.</li>
      </ul>
    `,
    note: "Problemimiz şu: Toplam 100 saniyelik yeşil süreyi iki yol arasında nasıl paylaştıralım? Girişlerimiz saatlik araç sayıları e1 ve e2; çıkışımız ise ana caddenin yeşil süresi u1."
  },
  {
    title: "3. Klasik Denetleyici vs. Bulanık Denetleyici",
    html: `
      <ul>
        <li><strong>Klasik Orantılı Denetleyici:</strong> Araç sayılarıyla doğru orantılı paylaşım yapar: <code>u₁ = 100 · e₁ / (e₁ + e₂)</code>.</li>
        <li><strong>Bulanık (Mamdani) Denetleyici:</strong> Kesin formüller yerine trafik uzmanlarının tecrübelerine dayanan sözel terimler (Kısa, Orta, Uzun) ve 9 adet 'Eğer... İse...' kuralı kullanır.</li>
        <li><strong>Neden Bulanık Mantık?</strong> Sensör belirsizliklerine dayanıklıdır ve iki yol da aşırı yoğun olduğunda tek tarafı kilitlemeden denge kurar.</li>
      </ul>
    `,
    note: "Klasik denetleyici düz orantı kurarken, Mamdani denetleyici insan uzman gibi düşünerek dilsel kurallarla karar verir."
  },
  {
    title: "4. Makale Künyesi ve Bilimsel Katkı",
    html: `
      <ul>
        <li><strong>Dergi:</strong> Mathematics (MDPI), 2023</li>
        <li><strong>Tasarım Aracı:</strong> Mamdani FIS (Fuzzy Inference System)</li>
        <li><strong>Simülasyon Ortamı:</strong> Aimsun trafik simülasyonu (2 kavşaklı doygun ağ)</li>
        <li><strong>Temel Katkı:</strong> Karmaşık matematiksel yol modeli gerektirmeyen, sezgisel kurallı ve geri beslemeli bir denetleyici tasarlamak.</li>
      </ul>
    `,
    note: "Yazarlar sistemi Aimsun simülasyon ortamında iki doygun kavşak üzerinde test etmiş ve geri beslemeli bir yapı kurmuşlardır."
  },
  {
    title: "5. Denetleyici Mimarisi ve 9 Kural Tablosu",
    html: `
      <p><strong>Mimari:</strong> 2 Giriş → 9 Kural → 1 Çıkış (0–100 sn aralığında 5 çıkış terimi)</p>
      <table>
        <thead>
          <tr>
            <th>Ana Cadde (e₁) \ Ters Yol (e₂)</th>
            <th>Ters: Kısa</th>
            <th>Ters: Orta</th>
            <th>Ters: Uzun</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Ana: Kısa</strong></td><td>Orta</td><td>Kısa</td><td>Çok Kısa</td></tr>
          <tr><td><strong>Ana: Orta</strong></td><td>Uzun</td><td>Orta</td><td>Kısa</td></tr>
          <tr><td><strong>Ana: Uzun</strong></td><td>Çok Uzun</td><td>Uzun</td><td>Orta</td></tr>
        </tbody>
      </table>
    `,
    note: "Satırlar ana caddeyi, sütunlar ters yolu gösterir. Örneğin ikisi de Uzun olduğunda tek tarafı kilitlememek için çıkış Orta seçilir."
  },
  {
    title: "6. Mamdani Çıkarım Adımları",
    html: `
      <ul>
        <li><strong>1. Bulanıklaştırma:</strong> Sayısal araç verileri (0–1200 araç/sa) üçgen üyelik fonksiyonlarıyla [0, 1] aralığında üyelik derecelerine dönüştürülür.</li>
        <li><strong>2. Kural Değerlendirme:</strong> <code>VE = min</code>, <code>VEYA = max</code> operatörleriyle kuralın tetiklenme gücü hesaplanır.</li>
        <li><strong>3. Kırpma ve Birleştirme:</strong> Çıkış kümeleri <code>min</code> ile kırpılır, <code>max</code> ile tek bir birleşik alanda toplanır.</li>
        <li><strong>4. Berraklaştırma (COA):</strong> Ağırlık Merkezi (Center of Area) yöntemiyle net saniye değeri hesaplanır.</li>
      </ul>
    `,
    note: "Sistem dört adımda çalışır: Sayıyı etiketle, kurallarda küçük olanı seç, çıkış alanlarını birleştir ve ağırlık merkeziyle net saniyeyi bul."
  },
  {
    title: "7. Sayısal Örnek (e₁ = 1125, e₂ = 572)",
    html: `
      <ul>
        <li><strong>Bulanıklaştırma:</strong> Ana cadde (1125) → <em>Orta 0,13</em> ve <em>Uzun 0,88</em>. Ters yol (572) → <em>Orta 0,73</em> ve <em>Uzun 0,27</em>.</li>
        <li><strong>Aktif Kurallar (min):</strong> Uzun ∧ Orta → Uzun (0,73) | Uzun ∧ Uzun → Orta (0,27) | Orta ∧ Orta → Orta (0,13) | Orta ∧ Uzun → Kısa (0,13).</li>
        <li><strong>Birleştirme &amp; COA:</strong> Orta = max(0,27; 0,13) = 0,27 → Ağırlık merkezi <strong>u₁ ≈ 62 sn</strong> (u₂ ≈ 38 sn).</li>
        <li><strong>Klasik Karşılaştırma:</strong> <code>100 · 1125 / (1125 + 572) ≈ 66 sn</code>.</li>
      </ul>
    `,
    note: "1125 ve 572 araç değerlerinde klasik formül 66 saniye verirken, Mamdani denetleyici ağırlık merkezi hesabıyla yaklaşık 62 saniye üretir."
  },
  {
    title: "8. Deneysel Bulgular ve Sınırlılıklar",
    html: `
      <ul>
        <li><strong>Kavşak 1:</strong> İki denetleyici benzer performans gösterir.</li>
        <li><strong>Kavşak 2 (Doyum Hızı):</strong> Bulanık denetleyici <strong>3 iterasyonda</strong>, klasik denetleyici <strong>5 iterasyonda</strong> doyuma ulaşır.</li>
        <li><strong>Toplam Seyahat Süresi:</strong> Bulanık sistem <strong>1 iterasyonda</strong>, klasik sistem <strong>3 iterasyonda</strong> kararlı hale gelir.</li>
        <li><strong>Sınırlılıklar:</strong> Kurallar uzman sezgisine dayalıdır (otomatik optimize edilmemiş), yalnızca 2 doygun kavşak test edilmiş, yaya ve sarı faz modellenmemiştir.</li>
      </ul>
    `,
    note: "Özellikle ikinci kavşakta bulanık denetleyici 3 adımda dengeye ulaşarak klasik yönteme göre daha hızlı kararlılık sağlamıştır."
  },
  {
    title: "9. Canlı Uygulama Demosu",
    html: `
      <p>Üst menüden <strong>Canlı Simülasyon</strong> sekmesine geçerek:</p>
      <ul>
        <li>Ana cadde (<code>e₁</code>) ve ters yol (<code>e₂</code>) araç sayılarını kaydırıcılarla değiştirebilir,</li>
        <li>Hangi kuralların hangi güçle tetiklendiğini anlık izleyebilir,</li>
        <li>Ağırlık Merkezi (COA) eğrisinin nasıl kaydığını ve klasik yöntemle arasındaki saniye farkını canlı olarak gözlemleyebilirsiniz.</li>
      </ul>
    `,
    note: "Şimdi canlı simülasyon sekmesine geçip farklı trafik senaryolarında ağırlık merkezinin ve yeşil ışık sürelerinin nasıl değiştiğini göstereceğim."
  }
];

let currentSlideIndex = 0;

function renderSlide() {
  const slide = SLIDES[currentSlideIndex];
  document.getElementById("slide-content").innerHTML = `<h2>${slide.title}</h2>${slide.html}`;
  document.getElementById("speaker-note-text").textContent = slide.note;
  document.getElementById("slide-counter").textContent = `${currentSlideIndex + 1} / ${SLIDES.length}`;
}

function nextSlide() {
  if (currentSlideIndex < SLIDES.length - 1) {
    currentSlideIndex++;
    renderSlide();
  }
}

function prevSlide() {
  if (currentSlideIndex > 0) {
    currentSlideIndex--;
    renderSlide();
  }
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));

  document.getElementById(`view-${viewName}`).classList.add("active");
  document.getElementById(`tab-${viewName}`).classList.add("active");

  if (viewName === "demo") {
    updateSimulation();
  }
}

function setScenario(e1, e2) {
  document.getElementById("slider-e1").value = e1;
  document.getElementById("slider-e2").value = e2;
  updateSimulation();
}

function drawCOAChart(curvePoints, u1Fuzzy, u1Classic) {
  const canvas = document.getElementById("coa-canvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const padL = 42;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  ctx.clearRect(0, 0, w, h);

  // Eksenler
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padL, padT);
  ctx.lineTo(padL, padT + plotH);
  ctx.lineTo(padL + plotW, padT + plotH);
  ctx.stroke();

  // Arka plan 5 çıkış üçgeni (silik)
  ctx.strokeStyle = "#cbd5e1";
  ctx.setLineDash([4, 4]);
  for (const key of Object.keys(OUTPUT_MF)) {
    const [a, b, c] = OUTPUT_MF[key];
    ctx.beginPath();
    ctx.moveTo(padL + (a / 100) * plotW, padT + plotH);
    ctx.lineTo(padL + (b / 100) * plotW, padT);
    ctx.lineTo(padL + (c / 100) * plotW, padT + plotH);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Birleşik bulanık alan (taralı)
  ctx.fillStyle = "rgba(2, 132, 199, 0.28)";
  ctx.strokeStyle = "#0284c7";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padL, padT + plotH);
  for (const pt of curvePoints) {
    const x = padL + (pt.t / 100) * plotW;
    const y = padT + plotH - pt.mu * plotH;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(padL + plotW, padT + plotH);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bulanık COA çizgisi
  const xFuzzy = padL + (u1Fuzzy / 100) * plotW;
  ctx.strokeStyle = "#1e3a8a";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(xFuzzy, padT);
  ctx.lineTo(xFuzzy, padT + plotH);
  ctx.stroke();

  ctx.fillStyle = "#1e3a8a";
  ctx.font = "bold 12px sans-serif";
  ctx.fillText(`COA: ${u1Fuzzy.toFixed(1)} sn`, Math.min(xFuzzy + 6, w - 95), padT + 15);

  // Klasik sonuç çizgisi
  const xClassic = padL + (u1Classic / 100) * plotW;
  ctx.strokeStyle = "#b45309";
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 3]);
  ctx.beginPath();
  ctx.moveTo(xClassic, padT + 22);
  ctx.lineTo(xClassic, padT + plotH);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#b45309";
  ctx.fillText(`Klasik: ${u1Classic.toFixed(1)} sn`, Math.min(xClassic + 6, w - 105), padT + 35);

  // Alt etiketler
  ctx.fillStyle = "#475569";
  ctx.font = "11px sans-serif";
  for (let t = 0; t <= 100; t += 20) {
    const x = padL + (t / 100) * plotW;
    ctx.fillText(`${t}s`, x - 8, padT + plotH + 18);
  }
  ctx.fillText("1.0", 14, padT + 8);
  ctx.fillText("0.0", 14, padT + plotH);
}

function updateSimulation() {
  const e1 = Number(document.getElementById("slider-e1").value);
  const e2 = Number(document.getElementById("slider-e2").value);

  document.getElementById("val-e1").textContent = e1;
  document.getElementById("val-e2").textContent = e2;

  const res = evaluateMamdani(e1, e2);

  document.getElementById("res-fuzzy-u1").textContent = `${res.u1Fuzzy.toFixed(1)} sn`;
  document.getElementById("res-fuzzy-u2").textContent = `${res.u2Fuzzy.toFixed(1)} sn`;
  document.getElementById("res-classic-u1").textContent = `${res.u1Classic.toFixed(1)} sn`;
  document.getElementById("res-classic-u2").textContent = `${res.u2Classic.toFixed(1)} sn`;

  // Bulanıklaştırma listesi
  const fuzzList = document.getElementById("fuzzification-list");
  fuzzList.innerHTML = `
    <li><strong>Ana Cadde (${e1}):</strong> Kısa ${res.muMain.kisa.toFixed(2)} · Orta ${res.muMain.orta.toFixed(2)} · Uzun ${res.muMain.uzun.toFixed(2)}</li>
    <li><strong>Ters Yol (${e2}):</strong> Kısa ${res.muSide.kisa.toFixed(2)} · Orta ${res.muSide.orta.toFixed(2)} · Uzun ${res.muSide.uzun.toFixed(2)}</li>
  `;

  // Tetiklenen kurallar listesi
  const rulesList = document.getElementById("rules-list");
  if (res.activeRules.length === 0) {
    rulesList.innerHTML = "<li>Tetiklenen kural yok.</li>";
  } else {
    rulesList.innerHTML = res.activeRules
      .map(
        r =>
          `<li>Ana <strong>${TERM_LABELS[r.main]}</strong> ∧ Ters <strong>${TERM_LABELS[r.side]}</strong> → <strong>${TERM_LABELS[r.out]}</strong> (Güç: ${r.strength.toFixed(2)})</li>`
      )
      .join("");
  }

  drawCOAChart(res.curvePoints, res.u1Fuzzy, res.u1Classic);
}

document.addEventListener("keydown", e => {
  if (document.getElementById("view-slides").classList.contains("active")) {
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
  }
});

renderSlide();
updateSimulation();
