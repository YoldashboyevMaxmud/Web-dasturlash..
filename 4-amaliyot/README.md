# Ziyo Kutubxonasi — Katalog loyihasi (`amaliy-04`)

## Loyiha mavzusi
Elektron va bosma kutubxona katalogi: kitoblar ro'yxatini ko'rish, qidirish, filtrlash, saralash, batafsil ko'rish (modal oyna), sevimlilar ro'yxatini saqlash, tungi rejimni yoqish va murojaat formasini tekshirish.

## Qo'shilgan imkoniyatlar
- **Dinamik katalog (`kitoblar.html`, `js/katalog.js`):** Kitob kartalari `document.createElement` orqali yaratiladi, natijalar soni ko'rsatiladi, topilmasa `«Hech narsa topilmadi»` xabari chiqadi.
- **Qidiruv, filtr va saralash (`js/katalog.js`):** Nomi, muallifi yoki tegi bo'yicha qidiruv, kategoriya va mavjudlik filtri hamda narx/nom bo'yicha saralash birgalikda ishlaydi.
- **Modal va event delegation (`js/ui.js`):** `«Batafsil»` va `«Sevimliga»` tugmalari bitta ota konteyner (`#katalog-konteyner`) orqali boshqariladi; modal `×`, fon yoki `Escape` bilan yopiladi.
- **Forma validatsiyasi (`aloqa.html`, `js/ui.js`):** Bo'sh maydonlar, email formati, `+998XXXXXXXXX` telefon raqami va kamida 10 belgili xabar tekshiriladi.
- **Interaktiv qulayliklar (`js/ui.js`):** Tungi rejim va sevimlilar ro'yxati `localStorage` da saqlanadi, mobil menyu ishlaydi.

## Ishlatilgan massiv metodlari qayerda?
- **`reduce` (`js/data.js`):** Jami va o'rtacha narxni (`jamiNarx`, `ortachaNarx`) hamda eng qimmat kitobni (`engQimmatKitob`) hisoblashda.
- **`filter` (`js/data.js` va `js/katalog.js`):** Mavjud kitoblarni ajratishda hamda qidiruv, kategoriya va mavjudlik bo'yicha filtrlashda.
- **`map` (`js/data.js`):** Qisqa ko'rinish uchun yangi massiv (`qisqaRoyxat`) hosil qilishda.
- **`sort` (`js/data.js` va `js/katalog.js`):** Narx va nom bo'yicha tartiblashda (`narxBoyichaOsish` va `saralashQil`).
- **`find` (`js/data.js`):** `id` bo'yicha bitta kitob obyektini topishda (`kitobniTopById`).
