document.addEventListener("DOMContentLoaded", () => {
  const statistikaKonteyner = document.getElementById("statistika-bloki");
  const qidiruvInput = document.getElementById("qidiruv-input");
  const kategoriyaSelect = document.getElementById("kategoriya-filtr");
  const faqatMavjudCheckbox = document.getElementById("faqat-mavjud");
  const saralashSelect = document.getElementById("saralash-usul");
  const tozalashBtn = document.getElementById("filtr-tozalash");
  const natijaSoniEl = document.getElementById("natija-soni");
  const katalogKonteyner = document.getElementById("katalog-konteyner");

  function narxniFormatla(son) {
    return `${Number(son).toLocaleString("uz-UZ")} so'm`;
  }

  function statistikaChiqar() {
    if (!statistikaKonteyner || typeof katalogStatistika === "undefined") return;

    statistikaKonteyner.textContent = "";

    const kartalarData = [
      { label: "Jami kitoblar", qiymat: `${katalogStatistika.jamiSoni} ta` },
      { label: "O'rtacha narx", qiymat: narxniFormatla(katalogStatistika.ortachaNarx) },
      {
        label: "Eng qimmat kitob",
        qiymat: `${katalogStatistika.engQimmatNomi} (${narxniFormatla(katalogStatistika.engQimmatNarx)})`
      },
      { label: "O'quv zalida mavjud", qiymat: `${katalogStatistika.mavjudSoni} ta` }
    ];

    kartalarData.forEach(item => {
      const box = document.createElement("div");
      box.className = "stat-karta";

      const title = document.createElement("span");
      title.className = "stat-label";
      title.textContent = item.label;

      const value = document.createElement("strong");
      value.className = "stat-qiymat";
      value.textContent = item.qiymat;

      box.append(title, value);
      statistikaKonteyner.append(box);
    });
  }

  function kartaYarat(kitob) {
    const article = document.createElement("article");
    article.className = "kitob-karta";
    article.dataset.id = String(kitob.id);

    const rasmWrapper = document.createElement("div");
    rasmWrapper.className = "karta-rasm-quti";

    const img = document.createElement("img");
    img.src = kitob.rasm;
    img.alt = `${kitob.nomi} muqovasi`;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200">
          <rect width="320" height="200" fill="#e2e8f0"/>
          <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="16">Kitob muqovasi</text>
        </svg>`
      );
    }, { once: true });

    const holatBadge = document.createElement("span");
    holatBadge.className = kitob.mavjud ? "holat-badge mavjud" : "holat-badge band";
    holatBadge.textContent = kitob.mavjud ? "Mavjud" : "Band";

    rasmWrapper.append(img, holatBadge);

    const body = document.createElement("div");
    body.className = "karta-mazmun";

    const kategoriyaSpan = document.createElement("span");
    kategoriyaSpan.className = "karta-kategoriya";
    kategoriyaSpan.textContent = `${kitob.kategoriya} · ${kitob.yil}`;

    const sarlavha = document.createElement("h3");
    sarlavha.className = "karta-sarlavha";
    sarlavha.textContent = kitob.nomi;

    const muallif = document.createElement("p");
    muallif.className = "karta-muallif";
    muallif.textContent = `Muallif: ${kitob.muallif}`;

    const narx = document.createElement("p");
    narx.className = "karta-narx";
    narx.textContent = narxniFormatla(kitob.narx);

    const teglarQuti = document.createElement("div");
    teglarQuti.className = "teglar-quti";
    kitob.teglar.forEach(teg => {
      const tegEl = document.createElement("span");
      tegEl.className = "teg";
      tegEl.textContent = `#${teg}`;
      teglarQuti.append(tegEl);
    });

    const amallar = document.createElement("div");
    amallar.className = "karta-amallar";

    const batafsilBtn = document.createElement("button");
    batafsilBtn.type = "button";
    batafsilBtn.className = "btn btn-asosiy batafsil-btn";
    batafsilBtn.dataset.id = String(kitob.id);
    batafsilBtn.textContent = "Batafsil";

    const saqlangan = typeof window.sevimliTekshir === "function" && window.sevimliTekshir(kitob.id);
    const sevimliBtn = document.createElement("button");
    sevimliBtn.type = "button";
    sevimliBtn.className = saqlangan ? "btn btn-ikkinchi sevimli-btn aktiv" : "btn btn-ikkinchi sevimli-btn";
    sevimliBtn.dataset.id = String(kitob.id);
    sevimliBtn.textContent = saqlangan ? "Saqlangan ✓" : "Sevimliga";

    amallar.append(batafsilBtn, sevimliBtn);
    body.append(kategoriyaSpan, sarlavha, muallif, narx, teglarQuti, amallar);
    article.append(rasmWrapper, body);

    return article;
  }

  function chiqar(royxat) {
    if (!katalogKonteyner) return;

    katalogKonteyner.textContent = "";

    if (natijaSoniEl) {
      natijaSoniEl.textContent = `Ko'rsatilmoqda: ${royxat.length} ta kitob`;
    }

    if (royxat.length === 0) {
      const boshXabar = document.createElement("div");
      boshXabar.className = "bosh-natija";

      const matn = document.createElement("p");
      matn.textContent = "Hech narsa topilmadi";

      const izoh = document.createElement("span");
      izoh.textContent = "Qidiruv so'zi yoki filtr parametrlarini o'zgartirib ko'ring.";

      boshXabar.append(matn, izoh);
      katalogKonteyner.append(boshXabar);
      return;
    }

    const fragment = document.createDocumentFragment();
    royxat.forEach(kitob => {
      fragment.append(kartaYarat(kitob));
    });
    katalogKonteyner.append(fragment);
  }

  function saralashQil(royxat, usul) {
    const nusxa = [...royxat];
    switch (usul) {
      case "narx-osish":
        return nusxa.sort((a, b) => a.narx - b.narx);
      case "narx-kamayish":
        return nusxa.sort((a, b) => b.narx - a.narx);
      case "nom-az":
        return nusxa.sort((a, b) => a.nomi.localeCompare(b.nomi, "uz"));
      case "nom-za":
        return nusxa.sort((a, b) => b.nomi.localeCompare(a.nomi, "uz"));
      default:
        return nusxa;
    }
  }

  function yangila() {
    if (!katalogKonteyner || typeof kitoblar === "undefined") return;

    const sorov = (qidiruvInput ? qidiruvInput.value : "").trim().toLowerCase();
    const tanlanganKategoriya = kategoriyaSelect ? kategoriyaSelect.value : "barchasi";
    const faqatMavjud = faqatMavjudCheckbox ? faqatMavjudCheckbox.checked : false;
    const saralashUsuli = saralashSelect ? saralashSelect.value : "standart";

    const filtrlangan = kitoblar.filter(kitob => {
      const nomiMos = kitob.nomi.toLowerCase().includes(sorov);
      const muallifMos = kitob.muallif.toLowerCase().includes(sorov);
      const tegMos = kitob.teglar.some(teg => teg.toLowerCase().includes(sorov));
      const qidiruvMos = !sorov || nomiMos || muallifMos || tegMos;

      const kategoriyaMos =
        tanlanganKategoriya === "barchasi" || kitob.kategoriya === tanlanganKategoriya;

      const mavjudlikMos = !faqatMavjud || kitob.mavjud === true;

      return qidiruvMos && kategoriyaMos && mavjudlikMos;
    });

    const yakuniyRoyxat = saralashQil(filtrlangan, saralashUsuli);
    chiqar(yakuniyRoyxat);
  }

  if (qidiruvInput) {
    qidiruvInput.addEventListener("input", yangila);
  }
  if (kategoriyaSelect) {
    kategoriyaSelect.addEventListener("change", yangila);
  }
  if (faqatMavjudCheckbox) {
    faqatMavjudCheckbox.addEventListener("change", yangila);
  }
  if (saralashSelect) {
    saralashSelect.addEventListener("change", yangila);
  }
  if (tozalashBtn) {
    tozalashBtn.addEventListener("click", () => {
      if (qidiruvInput) qidiruvInput.value = "";
      if (kategoriyaSelect) kategoriyaSelect.value = "barchasi";
      if (faqatMavjudCheckbox) faqatMavjudCheckbox.checked = false;
      if (saralashSelect) saralashSelect.value = "standart";
      yangila();
    });
  }

  document.addEventListener("sevimlilarYangilandi", yangila);

  statistikaChiqar();
  yangila();
});
