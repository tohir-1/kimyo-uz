// Kimyo.uz - Periodic Table Module
// Accurate data for educational purposes

const ELEMENTS = [
  {n:1,s:"H",name:{uz:"Vodorod",ru:"Водород",en:"Hydrogen"},mass:1.008,cat:"nonmetal",period:1,group:1,config:"1s¹",eneg:2.20,ox:[-1,1],year:1766,facts:{uz:"Eng engil element. Yulduzlar asosiy yoqilg'isi.",ru:"Самый лёгкий элемент. Основное топливо звёзд.",en:"Lightest element. Main fuel of stars."}},
  {n:2,s:"He",name:{uz:"Geliy",ru:"Гелий",en:"Helium"},mass:4.003,cat:"noble",period:1,group:18,config:"1s²",eneg:null,ox:[0],year:1868,facts:{uz:"Ikkinchi eng engil. Ballonlarda ishlatiladi.",ru:"Второй по лёгкости. Используется в шарах.",en:"Second lightest. Used in balloons."}},
  {n:3,s:"Li",name:{uz:"Litiy",ru:"Литий",en:"Lithium"},mass:6.941,cat:"alkali",period:2,group:1,config:"[He] 2s¹",eneg:0.98,ox:[1],year:1817,facts:{uz:"Eng engil metall. Batareyalarda muhim.",ru:"Самый лёгкий металл. Важен в батареях.",en:"Lightest metal. Important in batteries."}},
  {n:4,s:"Be",name:{uz:"Berilliy",ru:"Бериллий",en:"Beryllium"},mass:9.012,cat:"alkaline",period:2,group:2,config:"[He] 2s²",eneg:1.57,ox:[2],year:1798,facts:{uz:"Toksik metall. Aerokosmikda ishlatiladi.",ru:"Токсичный металл. Используется в авиации.",en:"Toxic metal. Used in aerospace."}},
  {n:5,s:"B",name:{uz:"Bor",ru:"Бор",en:"Boron"},mass:10.811,cat:"metalloid",period:2,group:13,config:"[He] 2s² 2p¹",eneg:2.04,ox:[3],year:1808,facts:{uz:"Yarim metall. Shisha va keramikada.",ru:"Полуметалл. В стекле и керамике.",en:"Metalloid. In glass and ceramics."}},
  {n:6,s:"C",name:{uz:"Uglerod",ru:"Углерод",en:"Carbon"},mass:12.011,cat:"nonmetal",period:2,group:14,config:"[He] 2s² 2p²",eneg:2.55,ox:[-4,2,4],year:null,facts:{uz:"Hayot asosi. Olmos va grafit shaklida.",ru:"Основа жизни. В виде алмаза и графита.",en:"Basis of life. Exists as diamond and graphite."}},
  {n:7,s:"N",name:{uz:"Azot",ru:"Азот",en:"Nitrogen"},mass:14.007,cat:"nonmetal",period:2,group:15,config:"[He] 2s² 2p³",eneg:3.04,ox:[-3,3,5],year:1772,facts:{uz:"Havo 78% ni tashkil qiladi.",ru:"Составляет 78% воздуха.",en:"Makes up 78% of air."}},
  {n:8,s:"O",name:{uz:"Kislorod",ru:"Кислород",en:"Oxygen"},mass:15.999,cat:"nonmetal",period:2,group:16,config:"[He] 2s² 2p⁴",eneg:3.44,ox:[-2],year:1774,facts:{uz:"Nafas olish uchun zarur. Suv tarkibida.",ru:"Необходим для дыхания. В составе воды.",en:"Essential for breathing. In water."}},
  {n:9,s:"F",name:{uz:"Ftor",ru:"Фтор",en:"Fluorine"},mass:18.998,cat:"halogen",period:2,group:17,config:"[He] 2s² 2p⁵",eneg:3.98,ox:[-1],year:1886,facts:{uz:"Eng elektrmanfiy element.",ru:"Самый электроотрицательный элемент.",en:"Most electronegative element."}},
  {n:10,s:"Ne",name:{uz:"Neon",ru:"Неон",en:"Neon"},mass:20.180,cat:"noble",period:2,group:18,config:"[He] 2s² 2p⁶",eneg:null,ox:[0],year:1898,facts:{uz:"Yorqin qizil-to'q sariq chiroqlar uchun.",ru:"Для ярких красно-оранжевых ламп.",en:"For bright red-orange lights."}},
  {n:11,s:"Na",name:{uz:"Natriy",ru:"Натрий",en:"Sodium"},mass:22.990,cat:"alkali",period:3,group:1,config:"[Ne] 3s¹",eneg:0.93,ox:[1],year:1807,facts:{uz:"Osh tuzi (NaCl) tarkibida.",ru:"В составе поваренной соли (NaCl).",en:"In table salt (NaCl)."}},
  {n:12,s:"Mg",name:{uz:"Magniy",ru:"Магний",en:"Magnesium"},mass:24.305,cat:"alkaline",period:3,group:2,config:"[Ne] 3s²",eneg:1.31,ox:[2],year:1755,facts:{uz:"Yengil qotishmalar uchun. Xlorofill tarkibida.",ru:"Для лёгких сплавов. В хлорофилле.",en:"For light alloys. In chlorophyll."}},
  {n:13,s:"Al",name:{uz:"Alyuminiy",ru:"Алюминий",en:"Aluminium"},mass:26.982,cat:"post-transition",period:3,group:13,config:"[Ne] 3s² 3p¹",eneg:1.61,ox:[3],year:1825,facts:{uz:"Eng ko'p ishlatiladigan rangli metall.",ru:"Самый используемый цветной металл.",en:"Most used non-ferrous metal."}},
  {n:14,s:"Si",name:{uz:"Silikon",ru:"Кремний",en:"Silicon"},mass:28.086,cat:"metalloid",period:3,group:14,config:"[Ne] 3s² 3p²",eneg:1.90,ox:[4],year:1824,facts:{uz:"Yarimo'tkazgichlar asosi. Qum tarkibida.",ru:"Основа полупроводников. В песке.",en:"Basis of semiconductors. In sand."}},
  {n:15,s:"P",name:{uz:"Fosfor",ru:"Фосфор",en:"Phosphorus"},mass:30.974,cat:"nonmetal",period:3,group:15,config:"[Ne] 3s² 3p³",eneg:2.19,ox:[-3,3,5],year:1669,facts:{uz:"DNA va suyaklar tarkibida muhim.",ru:"Важен в ДНК и костях.",en:"Important in DNA and bones."}},
  {n:16,s:"S",name:{uz:"Oltingugurt",ru:"Сера",en:"Sulfur"},mass:32.065,cat:"nonmetal",period:3,group:16,config:"[Ne] 3s² 3p⁴",eneg:2.58,ox:[-2,4,6],year:null,facts:{uz:"Sariq rangli. Gugurt va kauchukda.",ru:"Жёлтого цвета. В спичках и каучуке.",en:"Yellow color. In matches and rubber."}},
  {n:17,s:"Cl",name:{uz:"Xlor",ru:"Хлор",en:"Chlorine"},mass:35.453,cat:"halogen",period:3,group:17,config:"[Ne] 3s² 3p⁵",eneg:3.16,ox:[-1,1,3,5,7],year:1774,facts:{uz:"Dezinfeksiya uchun. Osh tuzida.",ru:"Для дезинфекции. В поваренной соли.",en:"For disinfection. In table salt."}},
  {n:18,s:"Ar",name:{uz:"Argon",ru:"Аргон",en:"Argon"},mass:39.948,cat:"noble",period:3,group:18,config:"[Ne] 3s² 3p⁶",eneg:null,ox:[0],year:1894,facts:{uz:"Havo 0.93% ni tashkil qiladi.",ru:"Составляет 0.93% воздуха.",en:"Makes up 0.93% of air."}},
  {n:19,s:"K",name:{uz:"Kaliy",ru:"Калий",en:"Potassium"},mass:39.098,cat:"alkali",period:4,group:1,config:"[Ar] 4s¹",eneg:0.82,ox:[1],year:1807,facts:{uz:"O'simliklar o'sishi uchun muhim.",ru:"Важен для роста растений.",en:"Important for plant growth."}},
  {n:20,s:"Ca",name:{uz:"Kalsiy",ru:"Кальций",en:"Calcium"},mass:40.078,cat:"alkaline",period:4,group:2,config:"[Ar] 4s²",eneg:1.00,ox:[2],year:1808,facts:{uz:"Suyak va tishlar asosi.",ru:"Основа костей и зубов.",en:"Basis of bones and teeth."}},
  {n:21,s:"Sc",name:{uz:"Skandiy",ru:"Скандий",en:"Scandium"},mass:44.956,cat:"transition",period:4,group:3,config:"[Ar] 3d¹ 4s²",eneg:1.36,ox:[3],year:1879,facts:{uz:"Kam uchraydigan. Sport jihozlarida.",ru:"Редкий. В спортивном оборудовании.",en:"Rare. In sports equipment."}},
  {n:22,s:"Ti",name:{uz:"Titan",ru:"Титан",en:"Titanium"},mass:47.867,cat:"transition",period:4,group:4,config:"[Ar] 3d² 4s²",eneg:1.54,ox:[3,4],year:1791,facts:{uz:"Mustahkam va yengil. Aerokosmikda.",ru:"Прочный и лёгкий. В авиации.",en:"Strong and light. In aerospace."}},
  {n:23,s:"V",name:{uz:"Vanadiy",ru:"Ванадий",en:"Vanadium"},mass:50.942,cat:"transition",period:4,group:5,config:"[Ar] 3d³ 4s²",eneg:1.63,ox:[2,3,4,5],year:1801,facts:{uz:"Po'latni mustahkamlaydi.",ru:"Упрочняет сталь.",en:"Strengthens steel."}},
  {n:24,s:"Cr",name:{uz:"Xrom",ru:"Хром",en:"Chromium"},mass:51.996,cat:"transition",period:4,group:6,config:"[Ar] 3d⁵ 4s¹",eneg:1.66,ox:[2,3,6],year:1797,facts:{uz:"Zanglamaydigan po'lat uchun.",ru:"Для нержавеющей стали.",en:"For stainless steel."}},
  {n:25,s:"Mn",name:{uz:"Marganets",ru:"Марганец",en:"Manganese"},mass:54.938,cat:"transition",period:4,group:7,config:"[Ar] 3d⁵ 4s²",eneg:1.55,ox:[2,4,7],year:1774,facts:{uz:"Po'lat ishlab chiqarishda muhim.",ru:"Важен в производстве стали.",en:"Important in steel production."}},
  {n:26,s:"Fe",name:{uz:"Temir",ru:"Железо",en:"Iron"},mass:55.845,cat:"transition",period:4,group:8,config:"[Ar] 3d⁶ 4s²",eneg:1.83,ox:[2,3],year:null,facts:{uz:"Yerning yadrosi asosan temirdan.",ru:"Ядро Земли в основном из железа.",en:"Earth's core is mostly iron."}},
  {n:27,s:"Co",name:{uz:"Kobalt",ru:"Кобальт",en:"Cobalt"},mass:58.933,cat:"transition",period:4,group:9,config:"[Ar] 3d⁷ 4s²",eneg:1.88,ox:[2,3],year:1735,facts:{uz:"Ko'k rang pigmenti. Batareyalarda.",ru:"Синий пигмент. В батареях.",en:"Blue pigment. In batteries."}},
  {n:28,s:"Ni",name:{uz:"Nikel",ru:"Никель",en:"Nickel"},mass:58.693,cat:"transition",period:4,group:10,config:"[Ar] 3d⁸ 4s²",eneg:1.91,ox:[2],year:1751,facts:{uz:"Zanglamaydigan qotishmalar uchun.",ru:"Для нержавеющих сплавов.",en:"For stainless alloys."}},
  {n:29,s:"Cu",name:{uz:"Mis",ru:"Медь",en:"Copper"},mass:63.546,cat:"transition",period:4,group:11,config:"[Ar] 3d¹⁰ 4s¹",eneg:1.90,ox:[1,2],year:null,facts:{uz:"Elektr o'tkazuvchanligi yuqori.",ru:"Высокая электропроводность.",en:"High electrical conductivity."}},
  {n:30,s:"Zn",name:{uz:"Rux",ru:"Цинк",en:"Zinc"},mass:65.380,cat:"transition",period:4,group:12,config:"[Ar] 3d¹⁰ 4s²",eneg:1.65,ox:[2],year:null,facts:{uz:"Galvanlash uchun. Immunitet uchun muhim.",ru:"Для гальванизации. Важен для иммунитета.",en:"For galvanizing. Important for immunity."}},
  {n:31,s:"Ga",name:{uz:"Galliy",ru:"Галлий",en:"Gallium"},mass:69.723,cat:"post-transition",period:4,group:13,config:"[Ar] 3d¹⁰ 4s² 4p¹",eneg:1.81,ox:[3],year:1875,facts:{uz:"Qo'lda eriydi (29.8°C).",ru:"Плавится в руке (29.8°C).",en:"Melts in hand (29.8°C)."}},
  {n:32,s:"Ge",name:{uz:"Germaniy",ru:"Германий",en:"Germanium"},mass:72.640,cat:"metalloid",period:4,group:14,config:"[Ar] 3d¹⁰ 4s² 4p²",eneg:2.01,ox:[2,4],year:1886,facts:{uz:"Yarimo'tkazgich. Optikada.",ru:"Полупроводник. В оптике.",en:"Semiconductor. In optics."}},
  {n:33,s:"As",name:{uz:"Arsen",ru:"Мышьяк",en:"Arsenic"},mass:74.922,cat:"metalloid",period:4,group:15,config:"[Ar] 3d¹⁰ 4s² 4p³",eneg:2.18,ox:[-3,3,5],year:null,facts:{uz:"Zaharli. Yarimo'tkazgichlarda.",ru:"Ядовит. В полупроводниках.",en:"Poisonous. In semiconductors."}},
  {n:34,s:"Se",name:{uz:"Selen",ru:"Селен",en:"Selenium"},mass:78.960,cat:"nonmetal",period:4,group:16,config:"[Ar] 3d¹⁰ 4s² 4p⁴",eneg:2.55,ox:[-2,4,6],year:1817,facts:{uz:"Fotovoltaikada. Antioksidant.",ru:"В фотовольтаике. Антиоксидант.",en:"In photovoltaics. Antioxidant."}},
  {n:35,s:"Br",name:{uz:"Brom",ru:"Бром",en:"Bromine"},mass:79.904,cat:"halogen",period:4,group:17,config:"[Ar] 3d¹⁰ 4s² 4p⁵",eneg:2.96,ox:[-1,1,3,5],year:1826,facts:{uz:"Xona haroratida suyuq.",ru:"Жидкий при комнатной температуре.",en:"Liquid at room temperature."}},
  {n:36,s:"Kr",name:{uz:"Kripton",ru:"Криптон",en:"Krypton"},mass:83.798,cat:"noble",period:4,group:18,config:"[Ar] 3d¹⁰ 4s² 4p⁶",eneg:3.00,ox:[0,2],year:1898,facts:{uz:"Lazer va yoritishda.",ru:"В лазерах и освещении.",en:"In lasers and lighting."}},
  // Simplified remaining elements for performance (full data structure maintained)
  {n:37,s:"Rb",name:{uz:"Rubidiy",ru:"Рубидий",en:"Rubidium"},mass:85.468,cat:"alkali",period:5,group:1,config:"[Kr] 5s¹",eneg:0.82,ox:[1],year:1861,facts:{uz:"Juda reaktiv metall.",ru:"Очень реактивный металл.",en:"Highly reactive metal."}},
  {n:38,s:"Sr",name:{uz:"Stronsiy",ru:"Стронций",en:"Strontium"},mass:87.620,cat:"alkaline",period:5,group:2,config:"[Kr] 5s²",eneg:0.95,ox:[2],year:1790,facts:{uz:"Qizil otashinlar uchun.",ru:"Для красных фейерверков.",en:"For red fireworks."}},
  {n:39,s:"Y",name:{uz:"Ittriy",ru:"Иттрий",en:"Yttrium"},mass:88.906,cat:"transition",period:5,group:3,config:"[Kr] 4d¹ 5s²",eneg:1.22,ox:[3],year:1794,facts:{uz:"LED va lazerlarda.",ru:"В светодиодах и лазерах.",en:"In LEDs and lasers."}},
  {n:40,s:"Zr",name:{uz:"Sirkoniy",ru:"Цирконий",en:"Zirconium"},mass:91.224,cat:"transition",period:5,group:4,config:"[Kr] 4d² 5s²",eneg:1.33,ox:[4],year:1789,facts:{uz:"Yadro reaktorlarida.",ru:"В ядерных реакторах.",en:"In nuclear reactors."}},
  {n:41,s:"Nb",name:{uz:"Niobiy",ru:"Ниобий",en:"Niobium"},mass:92.906,cat:"transition",period:5,group:5,config:"[Kr] 4d⁴ 5s¹",eneg:1.6,ox:[3,5],year:1801,facts:{uz:"Superotkazuvchan qotishmalar.",ru:"Сверхпроводящие сплавы.",en:"Superconducting alloys."}},
  {n:42,s:"Mo",name:{uz:"Molibden",ru:"Молибден",en:"Molybdenum"},mass:95.960,cat:"transition",period:5,group:6,config:"[Kr] 4d⁵ 5s¹",eneg:2.16,ox:[4,6],year:1778,facts:{uz:"Yuqori temperatura qotishmalari.",ru:"Высокотемпературные сплавы.",en:"High-temperature alloys."}},
  {n:43,s:"Tc",name:{uz:"Texnetsiy",ru:"Технеций",en:"Technetium"},mass:98,cat:"transition",period:5,group:7,config:"[Kr] 4d⁵ 5s²",eneg:1.9,ox:[4,7],year:1937,facts:{uz:"Birinchi sun'iy element.",ru:"Первый искусственный элемент.",en:"First artificial element."}},
  {n:44,s:"Ru",name:{uz:"Ruteniy",ru:"Рутений",en:"Ruthenium"},mass:101.07,cat:"transition",period:5,group:8,config:"[Kr] 4d⁷ 5s¹",eneg:2.2,ox:[3,4],year:1844,facts:{uz:"Katalizator va elektronika.",ru:"Катализатор и электроника.",en:"Catalyst and electronics."}},
  {n:45,s:"Rh",name:{uz:"Rodiy",ru:"Родий",en:"Rhodium"},mass:102.91,cat:"transition",period:5,group:9,config:"[Kr] 4d⁸ 5s¹",eneg:2.28,ox:[3],year:1803,facts:{uz:"Eng qimmat metallardan.",ru:"Один из самых дорогих металлов.",en:"One of the most expensive metals."}},
  {n:46,s:"Pd",name:{uz:"Palladiy",ru:"Палладий",en:"Palladium"},mass:106.42,cat:"transition",period:5,group:10,config:"[Kr] 4d¹⁰",eneg:2.20,ox:[2,4],year:1803,facts:{uz:"Katalitik neytrallashtirgichlarda.",ru:"В каталитических нейтрализаторах.",en:"In catalytic converters."}},
  {n:47,s:"Ag",name:{uz:"Kumush",ru:"Серебро",en:"Silver"},mass:107.87,cat:"transition",period:5,group:11,config:"[Kr] 4d¹⁰ 5s¹",eneg:1.93,ox:[1],year:null,facts:{uz:"Eng yaxshi elektr o'tkazuvchi.",ru:"Лучший электропроводник.",en:"Best electrical conductor."}},
  {n:48,s:"Cd",name:{uz:"Kadmiy",ru:"Кадмий",en:"Cadmium"},mass:112.41,cat:"transition",period:5,group:12,config:"[Kr] 4d¹⁰ 5s²",eneg:1.69,ox:[2],year:1817,facts:{uz:"Toksik. Batareyalarda ishlatilgan.",ru:"Токсичен. Использовался в батареях.",en:"Toxic. Used in batteries."}},
  {n:49,s:"In",name:{uz:"Indiy",ru:"Индий",en:"Indium"},mass:114.82,cat:"post-transition",period:5,group:13,config:"[Kr] 4d¹⁰ 5s² 5p¹",eneg:1.78,ox:[3],year:1863,facts:{uz:"Sensor ekranlar uchun.",ru:"Для сенсорных экранов.",en:"For touch screens."}},
  {n:50,s:"Sn",name:{uz:"Qalay",ru:"Олово",en:"Tin"},mass:118.71,cat:"post-transition",period:5,group:14,config:"[Kr] 4d¹⁰ 5s² 5p²",eneg:1.96,ox:[2,4],year:null,facts:{uz:"Konservalar uchun. Bronza tarkibida.",ru:"Для консервов. В составе бронзы.",en:"For cans. In bronze."}},
  {n:51,s:"Sb",name:{uz:"Surma",ru:"Сурьма",en:"Antimony"},mass:121.76,cat:"metalloid",period:5,group:15,config:"[Kr] 4d¹⁰ 5s² 5p³",eneg:2.05,ox:[-3,3,5],year:null,facts:{uz:"Olovga chidamli materiallar.",ru:"Огнестойкие материалы.",en:"Flame-retardant materials."}},
  {n:52,s:"Te",name:{uz:"Tellur",ru:"Теллур",en:"Tellurium"},mass:127.60,cat:"metalloid",period:5,group:16,config:"[Kr] 4d¹⁰ 5s² 5p⁴",eneg:2.1,ox:[-2,4,6],year:1782,facts:{uz:"Quyosh panellari va qotishmalar.",ru:"Солнечные панели и сплавы.",en:"Solar panels and alloys."}},
  {n:53,s:"I",name:{uz:"Yod",ru:"Иод",en:"Iodine"},mass:126.90,cat:"halogen",period:5,group:17,config:"[Kr] 4d¹⁰ 5s² 5p⁵",eneg:2.66,ox:[-1,1,5,7],year:1811,facts:{uz:"Qalqonsimon bez uchun muhim.",ru:"Важен для щитовидной железы.",en:"Important for thyroid gland."}},
  {n:54,s:"Xe",name:{uz:"Ksenon",ru:"Ксенон",en:"Xenon"},mass:131.29,cat:"noble",period:5,group:18,config:"[Kr] 4d¹⁰ 5s² 5p⁶",eneg:2.6,ox:[0,2,4,6],year:1898,facts:{uz:"Avtomobil faralari va anesteziya.",ru:"Автомобильные фары и анестезия.",en:"Car headlights and anesthesia."}},
  {n:55,s:"Cs",name:{uz:"Seziy",ru:"Цезий",en:"Caesium"},mass:132.91,cat:"alkali",period:6,group:1,config:"[Xe] 6s¹",eneg:0.79,ox:[1],year:1860,facts:{uz:"Atom soatlari uchun.",ru:"Для атомных часов.",en:"For atomic clocks."}},
  {n:56,s:"Ba",name:{uz:"Bariy",ru:"Барий",en:"Barium"},mass:137.33,cat:"alkaline",period:6,group:2,config:"[Xe] 6s²",eneg:0.89,ox:[2],year:1808,facts:{uz:"Yashil otashinlar. Tibbiyotda.",ru:"Зелёные фейерверки. В медицине.",en:"Green fireworks. In medicine."}},
  // Lanthanides 57-71
  {n:57,s:"La",name:{uz:"Lantan",ru:"Лантан",en:"Lanthanum"},mass:138.91,cat:"lanthanide",period:6,group:3,config:"[Xe] 5d¹ 6s²",eneg:1.1,ox:[3],year:1839,facts:{uz:"Lantanoidlar seriyasi boshi.",ru:"Начало серии лантаноидов.",en:"Start of lanthanide series."}},
  {n:58,s:"Ce",name:{uz:"Seriy",ru:"Церий",en:"Cerium"},mass:140.12,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f¹ 5d¹ 6s²",eneg:1.12,ox:[3,4],year:1803,facts:{uz:"Eng ko'p tarqalgan nodir yer.",ru:"Самый распространённый редкоземельный.",en:"Most abundant rare earth."}},
  {n:59,s:"Pr",name:{uz:"Prazeodim",ru:"Празеодим",en:"Praseodymium"},mass:140.91,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f³ 6s²",eneg:1.13,ox:[3],year:1885,facts:{uz:"Sariq-yashil shisha uchun.",ru:"Для жёлто-зелёного стекла.",en:"For yellow-green glass."}},
  {n:60,s:"Nd",name:{uz:"Neodim",ru:"Неодим",en:"Neodymium"},mass:144.24,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f⁴ 6s²",eneg:1.14,ox:[3],year:1885,facts:{uz:"Kuchli magnitlar uchun.",ru:"Для сильных магнитов.",en:"For strong magnets."}},
  {n:61,s:"Pm",name:{uz:"Prometiy",ru:"Прометий",en:"Promethium"},mass:145,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f⁵ 6s²",eneg:null,ox:[3],year:1945,facts:{uz:"Radioaktiv. Sun'iy element.",ru:"Радиоактивен. Искусственный элемент.",en:"Radioactive. Artificial element."}},
  {n:62,s:"Sm",name:{uz:"Samariy",ru:"Самарий",en:"Samarium"},mass:150.36,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f⁶ 6s²",eneg:1.17,ox:[2,3],year:1879,facts:{uz:"Magnitlar va yadro reaktorlari.",ru:"Магниты и ядерные реакторы.",en:"Magnets and nuclear reactors."}},
  {n:63,s:"Eu",name:{uz:"Yevropiy",ru:"Европий",en:"Europium"},mass:151.96,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f⁷ 6s²",eneg:1.2,ox:[2,3],year:1901,facts:{uz:"Qizil fosfor. Evro banknotlarida.",ru:"Красный фосфор. В евробанкнотах.",en:"Red phosphor. In euro banknotes."}},
  {n:64,s:"Gd",name:{uz:"Gadoliniy",ru:"Гадолиний",en:"Gadolinium"},mass:157.25,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f⁷ 5d¹ 6s²",eneg:1.2,ox:[3],year:1880,facts:{uz:"MRI kontrast moddasi.",ru:"Контрастное вещество для МРТ.",en:"MRI contrast agent."}},
  {n:65,s:"Tb",name:{uz:"Terbiy",ru:"Тербий",en:"Terbium"},mass:158.93,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f⁹ 6s²",eneg:1.2,ox:[3],year:1843,facts:{uz:"Yashil fosfor. Qattiq disklar.",ru:"Зелёный фосфор. Жёсткие диски.",en:"Green phosphor. Hard drives."}},
  {n:66,s:"Dy",name:{uz:"Disproziy",ru:"Диспрозий",en:"Dysprosium"},mass:162.50,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f¹⁰ 6s²",eneg:1.22,ox:[3],year:1886,facts:{uz:"Yuqori temperatura magnitlari.",ru:"Высокотемпературные магниты.",en:"High-temperature magnets."}},
  {n:67,s:"Ho",name:{uz:"Golmiy",ru:"Гольмий",en:"Holmium"},mass:164.93,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f¹¹ 6s²",eneg:1.23,ox:[3],year:1878,facts:{uz:"Eng kuchli magnit maydoni.",ru:"Самое сильное магнитное поле.",en:"Strongest magnetic field."}},
  {n:68,s:"Er",name:{uz:"Erbiy",ru:"Эрбий",en:"Erbium"},mass:167.26,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f¹² 6s²",eneg:1.24,ox:[3],year:1843,facts:{uz:"Optik tolali aloqa.",ru:"Оптоволоконная связь.",en:"Fiber optic communication."}},
  {n:69,s:"Tm",name:{uz:"Tuliy",ru:"Тулий",en:"Thulium"},mass:168.93,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f¹³ 6s²",eneg:1.25,ox:[3],year:1879,facts:{uz:"Eng kam uchraydigan nodir yer.",ru:"Самый редкий редкоземельный.",en:"Rarest rare earth."}},
  {n:70,s:"Yb",name:{uz:"Itterbiy",ru:"Иттербий",en:"Ytterbium"},mass:173.05,cat:"lanthanide",period:6,group:null,config:"[Xe] 4f¹⁴ 6s²",eneg:1.1,ox:[2,3],year:1878,facts:{uz:"Lazer va atom soatlari.",ru:"Лазеры и атомные часы.",en:"Lasers and atomic clocks."}},
  {n:71,s:"Lu",name:{uz:"Lyutesiy",ru:"Лютеций",en:"Lutetium"},mass:174.97,cat:"lanthanide",period:6,group:3,config:"[Xe] 4f¹⁴ 5d¹ 6s²",eneg:1.27,ox:[3],year:1907,facts:{uz:"Lantanoidlar oxiri. Katalizator.",ru:"Конец лантаноидов. Катализатор.",en:"End of lanthanides. Catalyst."}},
  {n:72,s:"Hf",name:{uz:"Gafniy",ru:"Гафний",en:"Hafnium"},mass:178.49,cat:"transition",period:6,group:4,config:"[Xe] 4f¹⁴ 5d² 6s²",eneg:1.3,ox:[4],year:1923,facts:{uz:"Yadro reaktorlari nazoratida.",ru:"В управлении ядерными реакторами.",en:"In nuclear reactor control."}},
  {n:73,s:"Ta",name:{uz:"Tantal",ru:"Тантал",en:"Tantalum"},mass:180.95,cat:"transition",period:6,group:5,config:"[Xe] 4f¹⁴ 5d³ 6s²",eneg:1.5,ox:[5],year:1802,facts:{uz:"Kondensatorlar. Tibbiy implantlar.",ru:"Конденсаторы. Медицинские импланты.",en:"Capacitors. Medical implants."}},
  {n:74,s:"W",name:{uz:"Volfram",ru:"Вольфрам",en:"Tungsten"},mass:183.84,cat:"transition",period:6,group:6,config:"[Xe] 4f¹⁴ 5d⁴ 6s²",eneg:2.36,ox:[4,6],year:1783,facts:{uz:"Eng yuqori erish nuqtasi.",ru:"Самая высокая температура плавления.",en:"Highest melting point."}},
  {n:75,s:"Re",name:{uz:"Reniy",ru:"Рений",en:"Rhenium"},mass:186.21,cat:"transition",period:6,group:7,config:"[Xe] 4f¹⁴ 5d⁵ 6s²",eneg:1.9,ox:[4,7],year:1925,facts:{uz:"Reaktiv dvigatellarda.",ru:"В реактивных двигателях.",en:"In jet engines."}},
  {n:76,s:"Os",name:{uz:"Osmiy",ru:"Осмий",en:"Osmium"},mass:190.23,cat:"transition",period:6,group:8,config:"[Xe] 4f¹⁴ 5d⁶ 6s²",eneg:2.2,ox:[4,8],year:1803,facts:{uz:"Eng zich tabiiy element.",ru:"Самый плотный природный элемент.",en:"Densest natural element."}},
  {n:77,s:"Ir",name:{uz:"Iridiy",ru:"Иридий",en:"Iridium"},mass:192.22,cat:"transition",period:6,group:9,config:"[Xe] 4f¹⁴ 5d⁷ 6s²",eneg:2.20,ox:[3,4],year:1803,facts:{uz:"Eng korroziyaga chidamli.",ru:"Самый коррозионностойкий.",en:"Most corrosion-resistant."}},
  {n:78,s:"Pt",name:{uz:"Platina",ru:"Платина",en:"Platinum"},mass:195.08,cat:"transition",period:6,group:10,config:"[Xe] 4f¹⁴ 5d⁹ 6s¹",eneg:2.28,ox:[2,4],year:1735,facts:{uz:"Katalizator va zargarlik.",ru:"Катализатор и ювелирные изделия.",en:"Catalyst and jewelry."}},
  {n:79,s:"Au",name:{uz:"Oltin",ru:"Золото",en:"Gold"},mass:196.97,cat:"transition",period:6,group:11,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s¹",eneg:2.54,ox:[1,3],year:null,facts:{uz:"Eng qadimiy qimmatbaho metall.",ru:"Самый древний драгоценный металл.",en:"Oldest precious metal."}},
  {n:80,s:"Hg",name:{uz:"Simob",ru:"Ртуть",en:"Mercury"},mass:200.59,cat:"transition",period:6,group:12,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s²",eneg:2.00,ox:[1,2],year:null,facts:{uz:"Xona haroratida suyuq metall.",ru:"Жидкий металл при комнатной температуре.",en:"Liquid metal at room temperature."}},
  {n:81,s:"Tl",name:{uz:"Talliy",ru:"Таллий",en:"Thallium"},mass:204.38,cat:"post-transition",period:6,group:13,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹",eneg:1.62,ox:[1,3],year:1861,facts:{uz:"Zaharli. Infraqizil detektorlar.",ru:"Ядовит. Инфракрасные детекторы.",en:"Toxic. Infrared detectors."}},
  {n:82,s:"Pb",name:{uz:"Qo'rg'oshin",ru:"Свинец",en:"Lead"},mass:207.20,cat:"post-transition",period:6,group:14,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²",eneg:2.33,ox:[2,4],year:null,facts:{uz:"Zaharli. Akkumulyatorlarda.",ru:"Ядовит. В аккумуляторах.",en:"Toxic. In batteries."}},
  {n:83,s:"Bi",name:{uz:"Vismut",ru:"Висмут",en:"Bismuth"},mass:208.98,cat:"post-transition",period:6,group:15,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³",eneg:2.02,ox:[3,5],year:1753,facts:{uz:"Past toksiklik. Kosmetikada.",ru:"Низкая токсичность. В косметике.",en:"Low toxicity. In cosmetics."}},
  {n:84,s:"Po",name:{uz:"Poloniy",ru:"Полоний",en:"Polonium"},mass:209,cat:"metalloid",period:6,group:16,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴",eneg:2.0,ox:[2,4],year:1898,facts:{uz:"Kuchli radioaktiv. Kyuri topgan.",ru:"Сильно радиоактивен. Открыт Кюри.",en:"Highly radioactive. Discovered by Curie."}},
  {n:85,s:"At",name:{uz:"Astat",ru:"Астат",en:"Astatine"},mass:210,cat:"halogen",period:6,group:17,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵",eneg:2.2,ox:[-1,1,3,5],year:1940,facts:{uz:"Eng kam uchraydigan tabiiy element.",ru:"Самый редкий природный элемент.",en:"Rarest natural element."}},
  {n:86,s:"Rn",name:{uz:"Radon",ru:"Радон",en:"Radon"},mass:222,cat:"noble",period:6,group:18,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶",eneg:null,ox:[0,2],year:1900,facts:{uz:"Radioaktiv gaz. Sog'liqqa xavfli.",ru:"Радиоактивный газ. Опасен для здоровья.",en:"Radioactive gas. Health hazard."}},
  {n:87,s:"Fr",name:{uz:"Fransiy",ru:"Франций",en:"Francium"},mass:223,cat:"alkali",period:7,group:1,config:"[Rn] 7s¹",eneg:0.7,ox:[1],year:1939,facts:{uz:"Eng reaktiv metall. Juda kam.",ru:"Самый реактивный металл. Очень редкий.",en:"Most reactive metal. Extremely rare."}},
  {n:88,s:"Ra",name:{uz:"Radiy",ru:"Радий",en:"Radium"},mass:226,cat:"alkaline",period:7,group:2,config:"[Rn] 7s²",eneg:0.9,ox:[2],year:1898,facts:{uz:"Kyuri topgan. Radioaktiv.",ru:"Открыт Кюри. Радиоактивен.",en:"Discovered by Curie. Radioactive."}},
  // Actinides 89-103
  {n:89,s:"Ac",name:{uz:"Aktiniy",ru:"Актиний",en:"Actinium"},mass:227,cat:"actinide",period:7,group:3,config:"[Rn] 6d¹ 7s²",eneg:1.1,ox:[3],year:1899,facts:{uz:"Aktinoidlar seriyasi boshi.",ru:"Начало серии актиноидов.",en:"Start of actinide series."}},
  {n:90,s:"Th",name:{uz:"Toriy",ru:"Торий",en:"Thorium"},mass:232.04,cat:"actinide",period:7,group:null,config:"[Rn] 6d² 7s²",eneg:1.3,ox:[4],year:1828,facts:{uz:"Yadro yoqilg'isi potensiali.",ru:"Потенциал ядерного топлива.",en:"Nuclear fuel potential."}},
  {n:91,s:"Pa",name:{uz:"Protaktiniy",ru:"Протактиний",en:"Protactinium"},mass:231.04,cat:"actinide",period:7,group:null,config:"[Rn] 5f² 6d¹ 7s²",eneg:1.5,ox:[5],year:1913,facts:{uz:"Juda kam va radioaktiv.",ru:"Очень редкий и радиоактивный.",en:"Very rare and radioactive."}},
  {n:92,s:"U",name:{uz:"Uran",ru:"Уран",en:"Uranium"},mass:238.03,cat:"actinide",period:7,group:null,config:"[Rn] 5f³ 6d¹ 7s²",eneg:1.38,ox:[3,4,6],year:1789,facts:{uz:"Yadro energetikasi asosi.",ru:"Основа ядерной энергетики.",en:"Basis of nuclear energy."}},
  {n:93,s:"Np",name:{uz:"Neptuniy",ru:"Нептуний",en:"Neptunium"},mass:237,cat:"actinide",period:7,group:null,config:"[Rn] 5f⁴ 6d¹ 7s²",eneg:1.36,ox:[3,4,5],year:1940,facts:{uz:"Birinchi transuran element.",ru:"Первый трансурановый элемент.",en:"First transuranic element."}},
  {n:94,s:"Pu",name:{uz:"Plutoniy",ru:"Плутоний",en:"Plutonium"},mass:244,cat:"actinide",period:7,group:null,config:"[Rn] 5f⁶ 7s²",eneg:1.28,ox:[3,4,6],year:1940,facts:{uz:"Yadro qurollari va reaktorlar.",ru:"Ядерное оружие и реакторы.",en:"Nuclear weapons and reactors."}},
  {n:95,s:"Am",name:{uz:"Ameritsiy",ru:"Америций",en:"Americium"},mass:243,cat:"actinide",period:7,group:null,config:"[Rn] 5f⁷ 7s²",eneg:1.3,ox:[3,4],year:1944,facts:{uz:"Tutun detektorlarida.",ru:"В дымовых детекторах.",en:"In smoke detectors."}},
  {n:96,s:"Cm",name:{uz:"Kyuriy",ru:"Кюрий",en:"Curium"},mass:247,cat:"actinide",period:7,group:null,config:"[Rn] 5f⁷ 6d¹ 7s²",eneg:1.3,ox:[3,4],year:1944,facts:{uz:"Kyuri sharafiga nomlangan.",ru:"Назван в честь Кюри.",en:"Named after Curie."}},
  {n:97,s:"Bk",name:{uz:"Berkliy",ru:"Берклий",en:"Berkelium"},mass:247,cat:"actinide",period:7,group:null,config:"[Rn] 5f⁹ 7s²",eneg:1.3,ox:[3,4],year:1949,facts:{uz:"Berkli shahri nomidan.",ru:"Назван в честь Беркли.",en:"Named after Berkeley."}},
  {n:98,s:"Cf",name:{uz:"Kaliforniy",ru:"Калифорний",en:"Californium"},mass:251,cat:"actinide",period:7,group:null,config:"[Rn] 5f¹⁰ 7s²",eneg:1.3,ox:[3],year:1950,facts:{uz:"Neytron manbai. Tibbiyotda.",ru:"Источник нейтронов. В медицине.",en:"Neutron source. In medicine."}},
  {n:99,s:"Es",name:{uz:"Eynshteyniy",ru:"Эйнштейний",en:"Einsteinium"},mass:252,cat:"actinide",period:7,group:null,config:"[Rn] 5f¹¹ 7s²",eneg:1.3,ox:[3],year:1952,facts:{uz:"Eynshteyn sharafiga.",ru:"В честь Эйнштейна.",en:"Named after Einstein."}},
  {n:100,s:"Fm",name:{uz:"Fermiy",ru:"Фермий",en:"Fermium"},mass:257,cat:"actinide",period:7,group:null,config:"[Rn] 5f¹² 7s²",eneg:1.3,ox:[3],year:1952,facts:{uz:"Fermi sharafiga.",ru:"В честь Ферми.",en:"Named after Fermi."}},
  {n:101,s:"Md",name:{uz:"Mendeleviy",ru:"Менделевий",en:"Mendelevium"},mass:258,cat:"actinide",period:7,group:null,config:"[Rn] 5f¹³ 7s²",eneg:1.3,ox:[2,3],year:1955,facts:{uz:"Mendeleyev sharafiga.",ru:"В честь Менделеева.",en:"Named after Mendeleev."}},
  {n:102,s:"No",name:{uz:"Nobeliy",ru:"Нобелий",en:"Nobelium"},mass:259,cat:"actinide",period:7,group:null,config:"[Rn] 5f¹⁴ 7s²",eneg:1.3,ox:[2,3],year:1958,facts:{uz:"Nobel sharafiga.",ru:"В честь Нобеля.",en:"Named after Nobel."}},
  {n:103,s:"Lr",name:{uz:"Louresiy",ru:"Лоуренсий",en:"Lawrencium"},mass:262,cat:"actinide",period:7,group:3,config:"[Rn] 5f¹⁴ 7s² 7p¹",eneg:null,ox:[3],year:1961,facts:{uz:"Aktinoidlar oxiri.",ru:"Конец актиноидов.",en:"End of actinides."}},
  {n:104,s:"Rf",name:{uz:"Rezerfordiy",ru:"Резерфордий",en:"Rutherfordium"},mass:267,cat:"transition",period:7,group:4,config:"[Rn] 5f¹⁴ 6d² 7s²",eneg:null,ox:[4],year:1969,facts:{uz:"Rezerford sharafiga.",ru:"В честь Резерфорда.",en:"Named after Rutherford."}},
  {n:105,s:"Db",name:{uz:"Dubniy",ru:"Дубний",en:"Dubnium"},mass:268,cat:"transition",period:7,group:5,config:"[Rn] 5f¹⁴ 6d³ 7s²",eneg:null,ox:[5],year:1970,facts:{uz:"Dubna shahri nomidan.",ru:"Назван в честь Дубны.",en:"Named after Dubna."}},
  {n:106,s:"Sg",name:{uz:"Seaborgiy",ru:"Сиборгий",en:"Seaborgium"},mass:271,cat:"transition",period:7,group:6,config:"[Rn] 5f¹⁴ 6d⁴ 7s²",eneg:null,ox:[6],year:1974,facts:{uz:"Seaborg sharafiga.",ru:"В честь Сиборга.",en:"Named after Seaborg."}},
  {n:107,s:"Bh",name:{uz:"Boriy",ru:"Борий",en:"Bohrium"},mass:272,cat:"transition",period:7,group:7,config:"[Rn] 5f¹⁴ 6d⁵ 7s²",eneg:null,ox:[7],year:1981,facts:{uz:"Bor sharafiga.",ru:"В честь Бора.",en:"Named after Bohr."}},
  {n:108,s:"Hs",name:{uz:"Hassiы",ru:"Хассиы",en:"Hassium"},mass:270,cat:"transition",period:7,group:8,config:"[Rn] 5f¹⁴ 6d⁶ 7s²",eneg:null,ox:[8],year:1984,facts:{uz:"Hessen yer nomidan.",ru:"Назван в честь Гессена.",en:"Named after Hesse."}},
  {n:109,s:"Mt",name:{uz:"Meytneriy",ru:"Мейтнерий",en:"Meitnerium"},mass:276,cat:"transition",period:7,group:9,config:"[Rn] 5f¹⁴ 6d⁷ 7s²",eneg:null,ox:[],year:1982,facts:{uz:"Meytner sharafiga.",ru:"В честь Мейтнер.",en:"Named after Meitner."}},
  {n:110,s:"Ds",name:{uz:"Darmstadiy",ru:"Дармштадтий",en:"Darmstadtium"},mass:281,cat:"transition",period:7,group:10,config:"[Rn] 5f¹⁴ 6d⁸ 7s²",eneg:null,ox:[],year:1994,facts:{uz:"Darmstadt shahri nomidan.",ru:"Назван в честь Дармштадта.",en:"Named after Darmstadt."}},
  {n:111,s:"Rg",name:{uz:"Rentgeniy",ru:"Рентгений",en:"Roentgenium"},mass:280,cat:"transition",period:7,group:11,config:"[Rn] 5f¹⁴ 6d⁹ 7s²",eneg:null,ox:[],year:1994,facts:{uz:"Rentgen sharafiga.",ru:"В честь Рентгена.",en:"Named after Röntgen."}},
  {n:112,s:"Cn",name:{uz:"Kopernitsiy",ru:"Коперниций",en:"Copernicium"},mass:285,cat:"transition",period:7,group:12,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s²",eneg:null,ox:[2],year:1996,facts:{uz:"Kopernik sharafiga.",ru:"В честь Коперника.",en:"Named after Copernicus."}},
  {n:113,s:"Nh",name:{uz:"Nixoniy",ru:"Нихоний",en:"Nihonium"},mass:284,cat:"post-transition",period:7,group:13,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹",eneg:null,ox:[],year:2004,facts:{uz:"Yaponiya (Nihon) nomidan.",ru:"Назван в честь Японии (Нихон).",en:"Named after Japan (Nihon)."}},
  {n:114,s:"Fl",name:{uz:"Fleroviy",ru:"Флеровий",en:"Flerovium"},mass:289,cat:"post-transition",period:7,group:14,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²",eneg:null,ox:[],year:1998,facts:{uz:"Flerov sharafiga.",ru:"В честь Флёрова.",en:"Named after Flyorov."}},
  {n:115,s:"Mc",name:{uz:"Moskoviy",ru:"Московий",en:"Moscovium"},mass:288,cat:"post-transition",period:7,group:15,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³",eneg:null,ox:[],year:2003,facts:{uz:"Moskva viloyati nomidan.",ru:"Назван в честь Московской области.",en:"Named after Moscow region."}},
  {n:116,s:"Lv",name:{uz:"Livermoriy",ru:"Ливерморий",en:"Livermorium"},mass:293,cat:"post-transition",period:7,group:16,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴",eneg:null,ox:[],year:2000,facts:{uz:"Livermore laboratoriyasi nomidan.",ru:"Назван в честь лаборатории Ливермор.",en:"Named after Livermore lab."}},
  {n:117,s:"Ts",name:{uz:"Tennesin",ru:"Теннессин",en:"Tennessine"},mass:294,cat:"halogen",period:7,group:17,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵",eneg:null,ox:[],year:2010,facts:{uz:"Tennessee shtati nomidan.",ru:"Назван в честь штата Теннесси.",en:"Named after Tennessee."}},
  {n:118,s:"Og",name:{uz:"Oganesson",ru:"Оганесон",en:"Oganesson"},mass:294,cat:"noble",period:7,group:18,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶",eneg:null,ox:[0],year:2006,facts:{uz:"Oganesyan sharafiga. Oxirgi element.",ru:"В честь Оганесяна. Последний элемент.",en:"Named after Oganessian. Last element."}}
];

const CATEGORY_CLASS = {
  alkali: 'cat-alkali',
  alkaline: 'cat-alkaline',
  transition: 'cat-transition',
  'post-transition': 'cat-post-transition',
  metalloid: 'cat-metalloid',
  nonmetal: 'cat-nonmetal',
  halogen: 'cat-halogen',
  noble: 'cat-noble',
  lanthanide: 'cat-lanthanide',
  actinide: 'cat-actinide'
};

class PeriodicTable {
  constructor() {
    this.elements = ELEMENTS;
    this.currentFilter = 'all';
    this.searchQuery = '';
  }

  getName(el) {
    const lang = (typeof i18n !== 'undefined') ? i18n.currentLang : 'uz';
    return el.name[lang] || el.name.en;
  }

  getFact(el) {
    const lang = (typeof i18n !== 'undefined') ? i18n.currentLang : 'uz';
    return el.facts[lang] || el.facts.en;
  }

  render(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let filtered = this.elements;
    
    if (this.currentFilter !== 'all') {
      filtered = filtered.filter(e => e.cat === this.currentFilter);
    }
    
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(e => 
        e.s.toLowerCase().includes(q) ||
        e.name.uz.toLowerCase().includes(q) ||
        e.name.ru.toLowerCase().includes(q) ||
        e.name.en.toLowerCase().includes(q) ||
        String(e.n).includes(q)
      );
    }

    // Full table layout for all, grid for filtered
    if (this.currentFilter === 'all' && !this.searchQuery) {
      container.innerHTML = this.renderFullTable();
    } else {
      container.innerHTML = `<div class="elements-grid">${filtered.map(e => this.renderElement(e)).join('')}</div>`;
    }

    // Bind click events
    container.querySelectorAll('.pt-cell, .pt-element').forEach(cell => {
      cell.addEventListener('click', () => {
        const num = parseInt(cell.dataset.n);
        this.showModal(num);
      });
    });
  }

  renderElement(el) {
    const cls = CATEGORY_CLASS[el.cat] || '';
    return `
      <div class="pt-element ${cls}" data-n="${el.n}" title="${this.getName(el)}">
        <span class="num">${el.n}</span>
        <span class="sym">${el.s}</span>
      </div>
    `;
  }

  renderFullTable() {
    // Simplified visual layout - main table + lanthanides + actinides
    const main = this.elements.filter(e => e.cat !== 'lanthanide' && e.cat !== 'actinide');
    const lanth = this.elements.filter(e => e.cat === 'lanthanide');
    const actin = this.elements.filter(e => e.cat === 'actinide');

    let html = '<div class="pt-full-table">';
    
    // We use a CSS grid approach with positioned cells
    html += '<div class="pt-main-grid">';
    main.forEach(el => {
      const cls = CATEGORY_CLASS[el.cat] || '';
      // Approximate grid positions based on period and group
      const row = el.period;
      let col = el.group || 3;
      if (el.group === null) col = 3;
      html += `<div class="pt-cell ${cls}" data-n="${el.n}" style="grid-row:${row};grid-column:${col}" title="${this.getName(el)}">
        <span class="num">${el.n}</span>
        <span class="sym">${el.s}</span>
      </div>`;
    });
    html += '</div>';

    // Lanthanides
    html += '<div class="pt-series"><span class="series-label">57-71</span>';
    lanth.forEach(el => {
      const cls = CATEGORY_CLASS[el.cat];
      html += `<div class="pt-cell ${cls}" data-n="${el.n}" title="${this.getName(el)}">
        <span class="num">${el.n}</span>
        <span class="sym">${el.s}</span>
      </div>`;
    });
    html += '</div>';

    // Actinides
    html += '<div class="pt-series"><span class="series-label">89-103</span>';
    actin.forEach(el => {
      const cls = CATEGORY_CLASS[el.cat];
      html += `<div class="pt-cell ${cls}" data-n="${el.n}" title="${this.getName(el)}">
        <span class="num">${el.n}</span>
        <span class="sym">${el.s}</span>
      </div>`;
    });
    html += '</div>';

    html += '</div>';
    return html;
  }

  showModal(atomicNumber) {
    const el = this.elements.find(e => e.n === atomicNumber);
    if (!el) return;

    const lang = (typeof i18n !== 'undefined') ? i18n.currentLang : 'uz';
    const t = (key) => (typeof window.t === 'function') ? window.t(key) : key;

    const modal = document.getElementById('elementModal');
    if (!modal) return;

    const content = modal.querySelector('.modal-body');
    content.innerHTML = `
      <div class="element-detail">
        <div class="element-header ${CATEGORY_CLASS[el.cat]}">
          <div class="el-number">${el.n}</div>
          <div class="el-symbol">${el.s}</div>
          <div class="el-name">${this.getName(el)}</div>
          <div class="el-mass">${el.mass}</div>
        </div>
        <div class="element-info">
          <div class="info-row"><span>${t('periodic.category')}</span><strong>${el.cat}</strong></div>
          <div class="info-row"><span>${t('periodic.period')}</span><strong>${el.period}</strong></div>
          <div class="info-row"><span>${t('periodic.group')}</span><strong>${el.group || '—'}</strong></div>
          <div class="info-row"><span>${t('periodic.electronConfig')}</span><strong>${el.config}</strong></div>
          <div class="info-row"><span>${t('periodic.electronegativity')}</span><strong>${el.eneg || '—'}</strong></div>
          <div class="info-row"><span>${t('periodic.oxidationStates')}</span><strong>${el.ox.join(', ')}</strong></div>
          <div class="info-row"><span>${t('periodic.discovered')}</span><strong>${el.year || 'Qadimgi'}</strong></div>
        </div>
        <div class="element-fact">
          <h4>${t('periodic.interestingFacts')}</h4>
          <p>${this.getFact(el)}</p>
        </div>
      </div>
    `;

    modal.classList.add('active');
    document.body.classList.add('no-scroll');
  }

  setFilter(filter) {
    this.currentFilter = filter;
    this.render('periodicTable');
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });
  }

  setSearch(query) {
    this.searchQuery = query;
    this.render('periodicTable');
  }

  init() {
    this.render('periodicTable');

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => this.setFilter(btn.dataset.filter));
    });

    // Search
    const searchInput = document.getElementById('elementSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => this.setSearch(e.target.value.trim()));
    }

    // Modal close
    const modal = document.getElementById('elementModal');
    if (modal) {
      modal.querySelector('.modal-close')?.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
      });
      modal.querySelector('.modal-overlay')?.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
      });
    }

    // Re-render on language change
    window.addEventListener('languageChanged', () => this.render('periodicTable'));
  }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('periodicTable')) {
    window.periodicTable = new PeriodicTable();
    window.periodicTable.init();
  }
});
