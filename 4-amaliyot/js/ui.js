// js/ui.js
document.addEventListener("DOMContentLoaded", () => {
  const TEMA_KEY = "kutubxona_tema";
  const SEVIMLI_KEY = "kutubxona_sevimlilar";

  // --- 1. Tungi rejim (localStorage) ---
  const temaBtn = document.getElementById("tema-almashtir");

  function temaniQollash(rejim) {
    const tungi = rejim === "tungi";
    document.body.classList.toggle("tungi-rejim", tungi);
    if (temaBtn) {
      temaBtn.textContent = tungi ? "Kunduzgi rejim" : "Tungi rejim";
      temaBtn.setAttribute("aria-pressed", String(tungi));
    }
  }

  const saqlanganTema = localStorage.getItem(TEMA_KEY) || "kunduzgi";
  temaniQollash(saqlanganTema);

  if (temaBtn) {
    temaBtn.addEventListener("click", () => {
      const yangiTema = document.body.classList.contains("tungi-rejim") ? "kunduzgi" : "tungi";
      localStorage.setItem(TEMA_KEY, yangiTema);
      temaniQollash(yangiTema);
    });
  }

  // --- 2. Mobil menyu (hamburger) ---
  const burgerBtn = document.getElementById("mobil-menyu-btn");
  const navMenyu = document.getElementById("asosiy-menyu");

  if (burgerBtn && navMenyu) {
    burgerBtn.addEventListener("click", () => {
      const ochiq = navMenyu.classList.toggle("ochiq");
      burgerBtn.setAttribute("aria-expanded", String(ochiq));
    });
  }

  // --- 3. Sevimlilar hisoblagichi (localStorage) ---
  const sevimliHisoblagichEl = document.getElementById("sevimlilar-hisoblagich");

  function sevimlilarniOl() {
    try {
      const parsed = JSON.parse(localStorage.getItem(SEVIMLI_KEY) || "[]");
      return Array.isArray(parsed) ? parsed.map(Number) : [];
    } catch {
      return [];
    }
  }

  function sevimlilarniSaqla(ids) {
    localStorage.setItem(SEVIMLI_KEY, JSON.stringify(ids));
    hisoblagichniYangila();
    document.dispatchEvent(new CustomEvent("sevimlilarYangilandi"));
  }

  function hisoblagichniYangila() {
    const ids = sevimlilarniOl();
    if (sevimliHisoblagichEl) {
      sevimliHisoblagichEl.textContent = String(ids.length);
    }
  }

  window.sevimliTekshir = function (id) {
    return sevimlilarniOl().includes(Number(id));
  };

  function sevimliniAlmashtir(id) {
    const numId = Number(id);
    const joriy = sevimlilarniOl();
    const mavjudIndex = joriy.indexOf(numId);
    if (mavjudIndex === -1) {
      joriy.push(numId);
    } else {
      joriy.splice(mavjudIndex, 1);
    }
    sevimlilarniSaqla(joriy);
  }

  hisoblagichniYangila();

  // --- 4. Modal oyna va Event Delegation ---
  const modalBackdrop = document.getElementById("kitob-modal");
  const modalYopishBtn = document.getElementById("modal-yopish");
  const modalSarlavha = document.getElementById("modal-sarlavha");
  const modalMuallif = document.getElementById("modal-muallif");
  const modalKategoriya = document.getElementById("modal-kategoriya");
  const modalYilSahifa = document.getElementById("modal-yil-sahifa");
  const modalNarx = document.getElementById("modal-narx");
  const modalHolat = document.getElementById("modal-holat");
  const modalTavsif = document.getElementById("modal-tavsif");
  const modalTeglar = document.getElementById("modal-teglar");
  const modalRasm = document.getElementById("modal-rasm");

  function modalniOch(kitob) {
    if (!modalBackdrop || !kitob) return;

    if (modalSarlavha) modalSarlavha.textContent = kitob.nomi;
    if (modalMuallif) modalMuallif.textContent = `Muallif: ${kitob.muallif}`;
    if (modalKategoriya) modalKategoriya.textContent = `Kategoriya: ${kitob.kategoriya}`;
    if (modalYilSahifa) {
      modalYilSahifa.textContent = `Yil: ${kitob.yil} · Hajmi: ${kitob.sahifalar} bet`;
    }
    if (modalNarx) modalNarx.textContent = `Narx: ${Number(kitob.narx).toLocaleString("uz-UZ")} so'm`;
    if (modalHolat) {
      modalHolat.textContent = kitob.mavjud ? "Holati: Kutubxonada mavjud" : "Holati: Hozirda band";
    }
    if (modalTavsif) modalTavsif.textContent = kitob.tavsif;

    if (modalRasm) {
      modalRasm.src = kitob.rasm;
      modalRasm.alt = `${kitob.nomi} muqovasi`;
    }

    if (modalTeglar) {
      modalTeglar.textContent = "";
      kitob.teglar.forEach(teg => {
        const span = document.createElement("span");
        span.className = "teg";
        span.textContent = `#${teg}`;
        modalTeglar.append(span);
      });
    }

    modalBackdrop.classList.add("ochiq");
    modalBackdrop.setAttribute("aria-hidden", "false");
    if (modalYopishBtn) modalYopishBtn.focus();
  }

  function modalniYop() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("ochiq");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  if (modalYopishBtn) {
    modalYopishBtn.addEventListener("click", modalniYop);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", event => {
      if (event.target === modalBackdrop) {
        modalniYop();
      }
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modalBackdrop && modalBackdrop.classList.contains("ochiq")) {
      modalniYop();
    }
  });

  // Bitta ota konteynerga event delegation
  const katalogKonteyner = document.getElementById("katalog-konteyner");
  if (katalogKonteyner) {
    katalogKonteyner.addEventListener("click", event => {
      const batafsilBtn = event.target.closest(".batafsil-btn");
      if (batafsilBtn) {
        const id = batafsilBtn.dataset.id;
        const topilgan = typeof kitobniTopById === "function" ? kitobniTopById(id) : null;
        if (topilgan) {
          modalniOch(topilgan);
        }
        return;
      }

      const sevimliBtn = event.target.closest(".sevimli-btn");
      if (sevimliBtn) {
        sevimliniAlmashtir(sevimliBtn.dataset.id);
      }
    });
  }

  // --- 5. Forma tekshiruvi (aloqa.html) ---
  const aloqaForma = document.getElementById("aloqa-forma");
  if (aloqaForma) {
    const ismInput = document.getElementById("ism");
    const emailInput = document.getElementById("email");
    const telefonInput = document.getElementById("telefon");
    const xabarInput = document.getElementById("xabar");
    const muvaffaqiyatEl = document.getElementById("forma-muvaffaqiyat");

    function xatoKorsat(inputEl, xabarMatni) {
      const xatoEl = document.getElementById(`${inputEl.id}-xato`);
      inputEl.classList.add("xato-maydon");
      if (xatoEl) {
        xatoEl.textContent = xabarMatni;
      }
    }

    function xatoniTozala(inputEl) {
      const xatoEl = document.getElementById(`${inputEl.id}-xato`);
      inputEl.classList.remove("xato-maydon");
      if (xatoEl) {
        xatoEl.textContent = "";
      }
    }

    function maydonniTekshir(inputEl) {
      const qiymat = inputEl.value.trim();

      if (inputEl.id === "ism") {
        if (!qiymat) {
          xatoKorsat(inputEl, "Ism-sharifni kiritish majburiy.");
          return false;
        }
        if (qiymat.length < 2) {
          xatoKorsat(inputEl, "Ism kamida 2 ta belgidan iborat bo'lishi kerak.");
          return false;
        }
        xatoniTozala(inputEl);
        return true;
      }

      if (inputEl.id === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!qiymat) {
          xatoKorsat(inputEl, "Email manzilni kiriting.");
          return false;
        }
        if (!emailRegex.test(qiymat)) {
          xatoKorsat(inputEl, "To'g'ri email formatini kiriting (masalan: ism@mail.uz).");
          return false;
        }
        xatoniTozala(inputEl);
        return true;
      }

      if (inputEl.id === "telefon") {
        const telRegex = /^\+998\d{9}$/;
        if (!qiymat) {
          xatoKorsat(inputEl, "Telefon raqamini kiriting.");
          return false;
        }
        if (!telRegex.test(qiymat)) {
          xatoKorsat(inputEl, "Telefon raqami +998XXXXXXXXX formatida bo'lishi kerak.");
          return false;
        }
        xatoniTozala(inputEl);
        return true;
      }

      if (inputEl.id === "xabar") {
        if (!qiymat) {
          xatoKorsat(inputEl, "Xabar yoki buyurtma matnini kiriting.");
          return false;
        }
        if (qiymat.length < 10) {
          xatoKorsat(inputEl, "Xabar matni kamida 10 ta belgidan iborat bo'lsin.");
          return false;
        }
        xatoniTozala(inputEl);
        return true;
      }

      return true;
    }

    [ismInput, emailInput, telefonInput, xabarInput].forEach(maydon => {
      if (!maydon) return;
      maydon.addEventListener("input", () => {
        if (muvaffaqiyatEl) muvaffaqiyatEl.textContent = "";
        maydonniTekshir(maydon);
      });
      maydon.addEventListener("blur", () => {
        maydonniTekshir(maydon);
      });
    });

    aloqaForma.addEventListener("submit", event => {
      event.preventDefault();
      if (muvaffaqiyatEl) muvaffaqiyatEl.textContent = "";

      const maydonlar = [ismInput, emailInput, telefonInput, xabarInput].filter(Boolean);
      const barchasiTogri = maydonlar
        .map(m => maydonniTekshir(m))
        .every(natija => natija === true);

      if (barchasiTogri) {
        aloqaForma.reset();
        maydonlar.forEach(xatoniTozala);
        if (muvaffaqiyatEl) {
          muvaffaqiyatEl.textContent =
            "Murojaatingiz muvaffaqiyatli yuborildi! Kutubxona xodimi tez orada bog'lanadi.";
        }
      }
    });
  }
});
