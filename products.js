// ТОВАРЫ DILYA BAKERY. Меняйте только этот файл.
// sample:true = образец (цена условная). Когда впишете реальную цену и фото, поставьте sample:false.
// image: имя файла фото в папке images/, например "images/tort1.jpg" (пока пусто = заглушка).
var TG_USER = "dillldora";
var CONTACTS = { instagram: "https://instagram.com/", phone: "+998 XX XXX XX XX", address: "Ташкент (адрес уточняется)", hours: "Ежедневно 09:00-20:00 (уточняется)" };
var CATEGORIES = {
  cakes: { ru: "Торты", uz: "Tortlar" },
  pastries: { ru: "Пирожные", uz: "Pirojniylar" },
  mousse: { ru: "Муссовые десерты", uz: "Mussli desertlar" },
  tartlets: { ru: "Тарталетки", uz: "Tartaletkalar" },
  samsa: { ru: "Самса", uz: "Samsa" },
  semi: { ru: "Полуфабрикаты", uz: "Yarim tayyor mahsulotlar" },
  other: { ru: "Другое", uz: "Boshqa mahsulotlar" }
};
var PRODUCTS = [
  { id: 1, nameRu: "Медовый торт", nameUz: "Asalli tort", descriptionRu: "Нежные медовые коржи и сметанный крем.", descriptionUz: "Mayin asalli qatlamlar va smetanali krem.", category: "cakes", price: 180000, image: "", featured: true, available: true, sample: true },
  { id: 2, nameRu: "Шоколадный торт", nameUz: "Shokoladli tort", descriptionRu: "Насыщенный шоколадный вкус и ганаш.", descriptionUz: "Boy shokolad ta'mi va ganash.", category: "cakes", price: 200000, image: "", featured: true, available: true, sample: true },
  { id: 3, nameRu: "Эклер", nameUz: "Ekler", descriptionRu: "Заварное тесто с ванильным кремом.", descriptionUz: "Vanilli kremli xamir.", category: "pastries", price: 15000, image: "", featured: false, available: true, sample: true },
  { id: 4, nameRu: "Мусс «Малина»", nameUz: "Malinali mussli desert", descriptionRu: "Воздушный мусс с малиновым центром.", descriptionUz: "Malina markazli havodor mussli desert.", category: "mousse", price: 30000, image: "", featured: true, available: true, sample: true },
  { id: 5, nameRu: "Тарталетка с ягодами", nameUz: "Rezavorli tartaletka", descriptionRu: "Песочная корзинка, крем и свежие ягоды.", descriptionUz: "Qumli savatcha, krem va yangi rezavorlar.", category: "tartlets", price: 20000, image: "", featured: false, available: true, sample: true },
  { id: 6, nameRu: "Самса с мясом", nameUz: "Go'shtli samsa", descriptionRu: "Слоёное тесто, сочная начинка. Халяль.", descriptionUz: "Qatlama xamir, sersuv go'sht. Halol.", category: "samsa", price: 12000, image: "", featured: true, available: true, sample: true },
  { id: 7, nameRu: "Манты (полуфабрикат)", nameUz: "Manti (yarim tayyor)", descriptionRu: "Домашние манты, готовы к варке. Халяль.", descriptionUz: "Uyda tayyorlangan manti. Halol.", category: "semi", price: 60000, image: "", featured: false, available: true, sample: true },
  { id: 8, nameRu: "Печенье ассорти", nameUz: "Assorti pechenye", descriptionRu: "Набор домашнего печенья к чаю.", descriptionUz: "Choy uchun uy pechenyesi to'plami.", category: "other", price: 45000, image: "", featured: false, available: true, sample: true }
];
