const kitoblar = [
  {
    id: 1,
    nomi: "O'tkan kunlar",
    muallif: "Abdulla Qodiriy",
    kategoriya: "klassika",
    narx: 45000,
    mavjud: true,
    rasm: "rasmlar/1.jpg",
    teglar: ["roman", "tarixiy", "klassika"],
    sahifalar: 320,
    yil: 1926,
    tavsif: "O'zbek romanchiligining ilk yirik asari bo'lib, XIX asr o'rtalaridagi tarixiy voqealar fonida chin muhabbat va sadoqat tasvirlanadi."
  },
  {
    id: 2,
    nomi: "Algoritmlar va ma'lumotlar tuzilmalari",
    muallif: "Thomas H. Cormen va hammualliflar",
    kategoriya: "dasturlash",
    narx: 165000,
    mavjud: true,
    rasm: "rasmlar/2.jpg",
    teglar: ["algoritm", "kompyuter", "darslik"],
    sahifalar: 1312,
    yil: 2022,
    tavsif: "Saralash, graf algoritmlari, dinamik dasturlash va murakkablik tahlilini chuqur o'rgatuvchi fundamental qo'llanma."
  },
  {
    id: 3,
    nomi: "Toza kod (Clean Code)",
    muallif: "Robert C. Martin",
    kategoriya: "dasturlash",
    narx: 135000,
    mavjud: false,
    rasm: "rasmlar/3.jpg",
    teglar: ["kod", "arxitektura", "amaliyot"],
    sahifalar: 464,
    yil: 2008,
    tavsif: "O'qilishi oson, xatolarga chidamli va kengaytiriladigan dasturiy ta'minot yozish tamoyillari bayon etilgan."
  },
  {
    id: 4,
    nomi: "Hayrat ul-abror",
    muallif: "Alisher Navoiy",
    kategoriya: "adabiyot",
    narx: 52000,
    mavjud: true,
    rasm: "rasmlar/4.jpg",
    teglar: ["doston", "hikmat", "navoiy"],
    sahifalar: 288,
    yil: 1483,
    tavsif: "«Xamsa»ning birinchi dostoni bo'lib, axloqiy-falsafiy maqolatlar va ibratli hikoyatlarni o'z ichiga oladi."
  },
  {
    id: 5,
    nomi: "Ehtimollar nazariyasi va statistika",
    muallif: "Sheldon M. Ross",
    kategoriya: "fan",
    narx: 118000,
    mavjud: true,
    rasm: "rasmlar/5.jpg",
    teglar: ["matematika", "statistika", "ehtimollik"],
    sahifalar: 616,
    yil: 2020,
    tavsif: "Tasodifiy hodisalar, taqsimotlar va statistik xulosalar chiqarishni misollar bilan tushuntiruvchi kitob."
  },
  {
    id: 6,
    nomi: "Kecha va kunduz",
    muallif: "Cho'lpon",
    kategoriya: "klassika",
    narx: 42000,
    mavjud: true,
    rasm: "rasmlar/6.jpg",
    teglar: ["roman", "jadid", "klassika"],
    sahifalar: 272,
    yil: 1936,
    tavsif: "XX asr boshidagi ijtimoiy o'zgarishlar va inson ruhiyatidagi ziddiyatlarni yorituvchi mashhur roman."
  },
  {
    id: 7,
    nomi: "Python bilan mashinali o'rganish",
    muallif: "Aurélien Géron",
    kategoriya: "dasturlash",
    narx: 180000,
    mavjud: false,
    rasm: "rasmlar/7.jpg",
    teglar: ["python", "ml", "neyrotarmoq"],
    sahifalar: 856,
    yil: 2022,
    tavsif: "Scikit-Learn, Keras va chuqur o'rganish modellarini amaliy loyihalar asosida qurish bo'yicha qo'llanma."
  },
  {
    id: 8,
    nomi: "Koinot sirlari va astrofizika",
    muallif: "Neil deGrasse Tyson",
    kategoriya: "fan",
    narx: 78000,
    mavjud: true,
    rasm: "rasmlar/8.jpg",
    teglar: ["kosmos", "fizika", "ilmiy-ommabop"],
    sahifalar: 224,
    yil: 2017,
    tavsif: "Katta portlashdan qora tuynuklargacha bo'lgan jarayonlar sodda va qiziqarli tilda bayon qilingan."
  },
  {
    id: 9,
    nomi: "Alkimyogar",
    muallif: "Paulo Coelho",
    kategoriya: "adabiyot",
    narx: 49000,
    mavjud: true,
    rasm: "rasmlar/9.jpg",
    teglar: ["sarguzasht", "falsafa", "mashhur"],
    sahifalar: 208,
    yil: 1988,
    tavsif: "O'z orzusi va taqdiri sari yo'lga chiqqan cho'pon yigitning ramziy sayohati haqidagi asar."
  },
  {
    id: 10,
    nomi: "Differensial tenglamalar kursi",
    muallif: "V. I. Arnold",
    kategoriya: "fan",
    narx: 95000,
    mavjud: true,
    rasm: "rasmlar/10.jpg",
    teglar: ["matematika", "tenglamalar", "oliy-ta'lim"],
    sahifalar: 400,
    yil: 2014,
    tavsif: "Oddiy differensial tenglamalar va dinamik sistemalar nazariyasiga bag'ishlangan klassik kurs."
  }
];

// 1. reduce: umumiy narx va o'rtacha narx
const jamiNarx = kitoblar.reduce((sum, kitob) => sum + kitob.narx, 0);
const ortachaNarx = Math.round(jamiNarx / kitoblar.length);

// 2. reduce: eng qimmat kitob obyektini topish
const engQimmatKitob = kitoblar.reduce(
  (engQimmat, hozirgi) => (hozirgi.narx > engQimmat.narx ? hozirgi : engQimmat),
  kitoblar[0]
);

// 3. filter: faqat mavjud kitoblar
const mavjudKitoblar = kitoblar.filter(kitob => kitob.mavjud === true);

// 4. map: qisqa katalog kartalari uchun ma'lumot shakllantirish
const qisqaRoyxat = kitoblar.map(kitob => ({
  id: kitob.id,
  sarlavha: `${kitob.nomi} (${kitob.yil})`,
  narxFormat: `${kitob.narx.toLocaleString("uz-UZ")} so'm`
}));

// 5. sort: narx bo'yicha o'sish tartibida nusxa olish (asl massiv buzilmaydi)
const narxBoyichaOsish = [...kitoblar].sort((a, b) => a.narx - b.narx);

// 6. find: id bo'yicha bitta kitobni qidirish yordamchi funksiyasi
function kitobniTopById(id) {
  return kitoblar.find(kitob => kitob.id === Number(id)) || null;
}

const katalogStatistika = {
  jamiSoni: kitoblar.length,
  mavjudSoni: mavjudKitoblar.length,
  ortachaNarx,
  engQimmatNomi: engQimmatKitob ? engQimmatKitob.nomi : "-",
  engQimmatNarx: engQimmatKitob ? engQimmatKitob.narx : 0,
  engArzonNomi: narxBoyichaOsish[0] ? narxBoyichaOsish[0].nomi : "-",
  qisqaRoyxatSoni: qisqaRoyxat.length
};
