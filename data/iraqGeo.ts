export interface SubDistrict {
  id: number;
  name_ar: string;
  name_en: string;
}

export interface District {
  id: number;
  name_ar: string;
  name_en: string;
  subdistricts: SubDistrict[];
}

export interface Governorate {
  id: number;
  name_ar: string;
  name_en: string;
  districts: District[];
}

export const iraqGeo: Governorate[] = [
  {
    id: 1,
    name_ar: "بغداد",
    name_en: "Baghdad",
    districts: [
      {
        id: 101,
        name_ar: "الرصافة",
        name_en: "Al-Rusafa",
        subdistricts: [
          { id: 1011, name_ar: "الكرادة الشرقية", name_en: "Karrada Sharqiya" },
          { id: 1012, name_ar: "بغداد الجديدة", name_en: "New Baghdad" },
          { id: 1013, name_ar: "فلسطين", name_en: "Falastin" }
        ]
      },
      {
        id: 102,
        name_ar: "الكرخ",
        name_en: "Al-Karkh",
        subdistricts: [
          { id: 1021, name_ar: "المنصور", name_en: "Al-Mansour" },
          { id: 1022, name_ar: "المأمون", name_en: "Al-Maamoon" }
        ]
      },
      {
        id: 103,
        name_ar: "الأعظمية",
        name_en: "Adhamiya",
        subdistricts: [
          { id: 1031, name_ar: "الزهور", name_en: "Al-Zuhoor" },
          { id: 1032, name_ar: "الراشدية", name_en: "Al-Rashidiya" },
          { id: 1033, name_ar: "الفحامة", name_en: "Al-Fahama" }
        ]
      },
      {
        id: 104,
        name_ar: "الكاظمية",
        name_en: "Kadhimiya",
        subdistricts: [
          { id: 1041, name_ar: "ذات السلاسل", name_en: "That Al-Salasil" },
          { id: 1042, name_ar: "التاجِي", name_en: "Al-Taji" }
        ]
      },
      {
        id: 105,
        name_ar: "مدينة الصدر (الأولى والثانية)",
        name_en: "Sadr City",
        subdistricts: [
          { id: 1051, name_ar: "الصديق الأكبر", name_en: "Al-Siddiq Al-Akbar" },
          { id: 1052, name_ar: "الفرات", name_en: "Al-Furat" },
          { id: 1053, name_ar: "أبناء الرافدين", name_en: "Abnaa Al-Rafidain" },
          { id: 1054, name_ar: "المنورة", name_en: "Al-Munawara" }
        ]
      },
      {
        id: 106,
        name_ar: "المحمودية",
        name_en: "Mahmoudiya",
        subdistricts: [
          { id: 1061, name_ar: "اللطيفية", name_en: "Latifiya" },
          { id: 1062, name_ar: "الرشيد", name_en: "Al-Rasheed" },
          { id: 1063, name_ar: "اليوسفية", name_en: "Yusufiya" }
        ]
      },
      {
        id: 107,
        name_ar: "أبي غريب",
        name_en: "Abu Ghraib",
        subdistricts: [
          { id: 1071, name_ar: "النصر والسلام", name_en: "Nasr Wal Salam" },
          { id: 1072, name_ar: "بوابة السلام", name_en: "Bawabat Al-Salam" }
        ]
      },
      {
        id: 108,
        name_ar: "الطارمية",
        name_en: "Tarmiya",
        subdistricts: [
          { id: 1081, name_ar: "المشاهدة", name_en: "Mushahada" },
          { id: 1082, name_ar: "العبايجي", name_en: "Abayji" }
        ]
      },
      {
        id: 109,
        name_ar: "المدائن",
        name_en: "Mada'in",
        subdistricts: [
          { id: 1091, name_ar: "الجسر", name_en: "Al-Jisr" },
          { id: 1092, name_ar: "الوحدة", name_en: "Al-Wahda" }
        ]
      }
    ]
  },
  {
    id: 2,
    name_ar: "الأنبار",
    name_en: "Al-Anbar",
    districts: [
      {
        id: 201,
        name_ar: "الرمادي",
        name_en: "Ramadi",
        subdistricts: [
          { id: 2011, name_ar: "مركز الرمادي", name_en: "Ramadi Center" },
          { id: 2012, name_ar: "الوفاء", name_en: "Al-Wafaa" }
        ]
      },
      {
        id: 202,
        name_ar: "الفلوجة",
        name_en: "Fallujah",
        subdistricts: [
          { id: 2021, name_ar: "مركز الفلوجة", name_en: "Fallujah Center" },
          { id: 2022, name_ar: "الصقلاوية", name_en: "Saqlawiyah" },
          { id: 2023, name_ar: "الكرمة", name_en: "Garma" }
        ]
      },
      {
        id: 203,
        name_ar: "هيت",
        name_en: "Heet",
        subdistricts: [
          { id: 2031, name_ar: "مركز هيت", name_en: "Heet Center" },
          { id: 2032, name_ar: "البغدادي", name_en: "Al-Baghdadi" },
          { id: 2033, name_ar: "كبيسة", name_en: "Kubaisa" },
          { id: 2034, name_ar: "الفرات", name_en: "Al-Furat" }
        ]
      },
      {
        id: 204,
        name_ar: "حديثة",
        name_en: "Haditha",
        subdistricts: [
          { id: 2041, name_ar: "مركز حديثة", name_en: "Haditha Center" },
          { id: 2042, name_ar: "الحقلانية", name_en: "Haqlaniya" },
          { id: 2043, name_ar: "بروانة", name_en: "Barwana" }
        ]
      },
      {
        id: 205,
        name_ar: "القائم",
        name_en: "Al-Qaim",
        subdistricts: [
          { id: 2051, name_ar: "مركز القائم", name_en: "Al-Qaim Center" },
          { id: 2052, name_ar: "العبور", name_en: "Al-Ubaidi" }, // Adjusted based on list
          { id: 2053, name_ar: "العبيدي", name_en: "Al-Karabilah" }
        ]
      },
      {
        id: 206,
        name_ar: "عنه",
        name_en: "Ana",
        subdistricts: [{ id: 2061, name_ar: "مركز عنه", name_en: "Ana Center" }]
      },
      {
        id: 207,
        name_ar: "راوة",
        name_en: "Rawa",
        subdistricts: [{ id: 2071, name_ar: "مركز راوة", name_en: "Rawa Center" }]
      },
      {
        id: 208,
        name_ar: "الرطبة",
        name_en: "Rutba",
        subdistricts: [
          { id: 2081, name_ar: "مركز الرطبة", name_en: "Rutba Center" },
          { id: 2082, name_ar: "الوليد", name_en: "Al-Waleed" },
          { id: 2083, name_ar: "النخيب", name_en: "Nukhayb" }
        ]
      },
      {
        id: 209,
        name_ar: "العامرية",
        name_en: "Amiriyah",
        subdistricts: [{ id: 2091, name_ar: "عامرية الصمود", name_en: "Amiriyat Al-Samoud" }]
      },
      {
        id: 210,
        name_ar: "الحبانية",
        name_en: "Habbaniya",
        subdistricts: [{ id: 2101, name_ar: "الخالدية", name_en: "Khalidiya" }]
      }
    ]
  },
  {
    id: 3,
    name_ar: "البصرة",
    name_en: "Basra",
    districts: [
      {
        id: 301,
        name_ar: "البصرة (المركز)",
        name_en: "Basra Center",
        subdistricts: [
          { id: 3011, name_ar: "مركز البصرة", name_en: "Basra City" },
          { id: 3012, name_ar: "الهارثة", name_en: "Hartha" }
        ]
      },
      {
        id: 302,
        name_ar: "الزبير",
        name_en: "Al-Zubair",
        subdistricts: [
          { id: 3021, name_ar: "مركز الزبير", name_en: "Zubair Center" },
          { id: 3022, name_ar: "سفوان", name_en: "Safwan" },
          { id: 3023, name_ar: "أم قصر", name_en: "Umm Qasr" }
        ]
      },
      {
        id: 303,
        name_ar: "القرنة",
        name_en: "Al-Qurna",
        subdistricts: [
          { id: 3031, name_ar: "مركز القرنة", name_en: "Qurna Center" },
          { id: 3032, name_ar: "الدير", name_en: "Al-Dayr" },
          { id: 3033, name_ar: "الثغر", name_en: "Al-Thagher" }
        ]
      },
      {
        id: 304,
        name_ar: "شط العرب",
        name_en: "Shatt Al-Arab",
        subdistricts: [
          { id: 3041, name_ar: "مركز شط العرب", name_en: "Shatt Al-Arab Center" },
          { id: 3042, name_ar: "النشوة", name_en: "Al-Nashwa" }
        ]
      },
      {
        id: 305,
        name_ar: "أبي الخصيب",
        name_en: "Abu Al-Khaseeb",
        subdistricts: [
          { id: 3051, name_ar: "مركز أبي الخصيب", name_en: "Abu Al-Khaseeb Center" },
          { id: 3052, name_ar: "السيبة", name_en: "Seeba" }
        ]
      },
      {
        id: 306,
        name_ar: "الفاو",
        name_en: "Al-Faw",
        subdistricts: [{ id: 3061, name_ar: "مركز الفاو", name_en: "Faw Center" }]
      },
      {
        id: 307,
        name_ar: "المدينة",
        name_en: "Al-Madina",
        subdistricts: [
          { id: 3071, name_ar: "مركز المدينة", name_en: "Madina Center" },
          { id: 3072, name_ar: "عز الدين سليم", name_en: "Izzi Din Salim" },
          { id: 3073, name_ar: "الإمام الصادق", name_en: "Imam Sadiq" }
        ]
      }
    ]
  },
  {
    id: 4,
    name_ar: "نينوى",
    name_en: "Nineveh",
    districts: [
      {
        id: 401,
        name_ar: "الموصل",
        name_en: "Mosul",
        subdistricts: [
          { id: 4011, name_ar: "مركز الموصل", name_en: "Mosul Center" },
          { id: 4012, name_ar: "بعشيقة", name_en: "Bashiqa" },
          { id: 4013, name_ar: "الشورة", name_en: "Shura" },
          { id: 4014, name_ar: "حمام العليل", name_en: "Hammam Al-Alil" },
          { id: 4015, name_ar: "القيارة", name_en: "Qayyarah" },
          { id: 4016, name_ar: "المحلبية", name_en: "Mahlabiya" },
          { id: 4017, name_ar: "الحميدات", name_en: "Humaidat" }
        ]
      },
      {
        id: 402,
        name_ar: "تلعفر",
        name_en: "Tel Afar",
        subdistricts: [
          { id: 4021, name_ar: "مركز تلعفر", name_en: "Tel Afar Center" },
          { id: 4022, name_ar: "زمار", name_en: "Zummar" },
          { id: 4023, name_ar: "ربيعة", name_en: "Rabia" },
          { id: 4024, name_ar: "العياضية", name_en: "Ayadiya" }
        ]
      },
      {
        id: 403,
        name_ar: "الحمدانية",
        name_en: "Hamdaniya",
        subdistricts: [
          { id: 4031, name_ar: "قره قوش", name_en: "Qaraqosh" },
          { id: 4032, name_ar: "النمرود", name_en: "Nimrud" },
          { id: 4033, name_ar: "برطلة", name_en: "Bartella" }
        ]
      },
      {
        id: 404,
        name_ar: "سنجار",
        name_en: "Sinjar",
        subdistricts: [
          { id: 4041, name_ar: "مركز سنجار", name_en: "Sinjar Center" },
          { id: 4042, name_ar: "الشمال (سنوني)", name_en: "Al-Shamal" },
          { id: 4043, name_ar: "القيروان", name_en: "Qairawan" }
        ]
      },
      {
        id: 405,
        name_ar: "تلكيف",
        name_en: "Tel Kaif",
        subdistricts: [
          { id: 4051, name_ar: "مركز تلكيف", name_en: "Tel Kaif Center" },
          { id: 4052, name_ar: "وانة", name_en: "Wana" },
          { id: 4053, name_ar: "ألقوش", name_en: "Alqosh" }
        ]
      },
      {
        id: 406,
        name_ar: "الشيخان",
        name_en: "Sheikhan",
        subdistricts: [
          { id: 4061, name_ar: "مركز الشيخان", name_en: "Sheikhan Center" },
          { id: 4062, name_ar: "زيلكان", name_en: "Zilkan" }
        ]
      },
      {
        id: 407,
        name_ar: "الحضر",
        name_en: "Hatra",
        subdistricts: [
          { id: 4071, name_ar: "مركز الحضر", name_en: "Hatra Center" },
          { id: 4072, name_ar: "تل عبطة", name_en: "Tel Abta" }
        ]
      },
      {
        id: 408,
        name_ar: "البعاج",
        name_en: "Ba'aj",
        subdistricts: [
          { id: 4081, name_ar: "مركز البعاج", name_en: "Baaj Center" },
          { id: 4082, name_ar: "القحطانية", name_en: "Qahtaniya" }
        ]
      },
      {
        id: 409,
        name_ar: "مخمور",
        name_en: "Makhmur",
        subdistricts: [
          { id: 4091, name_ar: "مركز مخمور", name_en: "Makhmur Center" },
          { id: 4092, name_ar: "الكوير", name_en: "Gwer" },
          { id: 4093, name_ar: "قراج", name_en: "Qaraj" }
        ]
      }
    ]
  },
  {
    id: 5,
    name_ar: "بابل",
    name_en: "Babylon",
    districts: [
      {
        id: 501,
        name_ar: "الحلة",
        name_en: "Hilla",
        subdistricts: [
          { id: 5011, name_ar: "مركز الحلة", name_en: "Hilla Center" },
          { id: 5012, name_ar: "الكفل", name_en: "Kifl" },
          { id: 5013, name_ar: "أبي غرق", name_en: "Abi Gharaq" }
        ]
      },
      {
        id: 502,
        name_ar: "المحاويل",
        name_en: "Mahawil",
        subdistricts: [
          { id: 5021, name_ar: "مركز المحاويل", name_en: "Mahawil Center" },
          { id: 5022, name_ar: "المشروع", name_en: "Mashrou" },
          { id: 5023, name_ar: "الإمام", name_en: "Imam" },
          { id: 5024, name_ar: "النيل", name_en: "Neel" }
        ]
      },
      {
        id: 503,
        name_ar: "المسيب",
        name_en: "Musayib",
        subdistricts: [
          { id: 5031, name_ar: "مركز المسيب", name_en: "Musayib Center" },
          { id: 5032, name_ar: "سدة الهندية", name_en: "Saddat Al-Hindiya" },
          { id: 5033, name_ar: "جرف النصر", name_en: "Jurf Al-Nasr" },
          { id: 5034, name_ar: "الإسكندرية", name_en: "Iskandariya" }
        ]
      },
      {
        id: 504,
        name_ar: "الهاشمية",
        name_en: "Hashimiya",
        subdistricts: [
          { id: 5041, name_ar: "مركز الهاشمية", name_en: "Hashimiya Center" },
          { id: 5042, name_ar: "القاسم", name_en: "Al-Qasim" },
          { id: 5043, name_ar: "الطليعة", name_en: "Al-Tali'a" }
        ]
      },
      {
        id: 505,
        name_ar: "الحمزة الغربي",
        name_en: "Hamza Al-Gharbi",
        subdistricts: [
          { id: 5051, name_ar: "المدحتية", name_en: "Midhatiya" },
          { id: 5052, name_ar: "الشوملي", name_en: "Shomali" },
          { id: 5053, name_ar: "الخميسية", name_en: "Khamisiya" }
        ]
      }
    ]
  },
  {
    id: 6,
    name_ar: "النجف",
    name_en: "Najaf",
    districts: [
      {
        id: 601,
        name_ar: "النجف",
        name_en: "Najaf",
        subdistricts: [
          { id: 6011, name_ar: "مركز النجف", name_en: "Najaf Center" },
          { id: 6012, name_ar: "الحيدرية", name_en: "Haidariya" },
          { id: 6013, name_ar: "الشبكة", name_en: "Shabaka" }
        ]
      },
      {
        id: 602,
        name_ar: "الكوفة",
        name_en: "Kufa",
        subdistricts: [
          { id: 6021, name_ar: "مركز الكوفة", name_en: "Kufa Center" },
          { id: 6022, name_ar: "العباسية", name_en: "Abbasiya" },
          { id: 6023, name_ar: "الحرية", name_en: "Hurriya" }
        ]
      },
      {
        id: 603,
        name_ar: "المناذرة",
        name_en: "Manadhira",
        subdistricts: [
          { id: 6031, name_ar: "مركز المناذرة", name_en: "Manadhira Center" },
          { id: 6032, name_ar: "الحيرة", name_en: "Hira" }
        ]
      },
      {
        id: 604,
        name_ar: "المشخاب",
        name_en: "Mishkhab",
        subdistricts: [
          { id: 6041, name_ar: "مركز المشخاب", name_en: "Mishkhab Center" },
          { id: 6042, name_ar: "القادسية", name_en: "Qadisiya" }
        ]
      }
    ]
  },
  {
    id: 7,
    name_ar: "كربلاء",
    name_en: "Karbala",
    districts: [
      {
        id: 701,
        name_ar: "كربلاء",
        name_en: "Karbala",
        subdistricts: [
          { id: 7011, name_ar: "مركز كربلاء", name_en: "Karbala Center" },
          { id: 7012, name_ar: "الحسينية", name_en: "Husseiniya" },
          { id: 7013, name_ar: "الحر", name_en: "Hurr" }
        ]
      },
      {
        id: 702,
        name_ar: "الهندية",
        name_en: "Hindiya",
        subdistricts: [
          { id: 7021, name_ar: "مركز الهندية", name_en: "Hindiya Center" },
          { id: 7022, name_ar: "الجدول الغربي", name_en: "Jadwal Gharbi" },
          { id: 7023, name_ar: "الخيرات", name_en: "Khairat" }
        ]
      },
      {
        id: 703,
        name_ar: "عين التمر",
        name_en: "Ain Al-Tamur",
        subdistricts: [{ id: 7031, name_ar: "مركز عين التمر", name_en: "Ain Al-Tamur Center" }]
      }
    ]
  },
  {
    id: 8,
    name_ar: "واسط",
    name_en: "Wasit",
    districts: [
      {
        id: 801,
        name_ar: "الكوت",
        name_en: "Kut",
        subdistricts: [
          { id: 8011, name_ar: "مركز الكوت", name_en: "Kut Center" },
          { id: 8012, name_ar: "واسط", name_en: "Wasit" },
          { id: 8013, name_ar: "شيخ سعد", name_en: "Sheikh Saad" }
        ]
      },
      {
        id: 802,
        name_ar: "النعمانية",
        name_en: "Nu'maniya",
        subdistricts: [
           { id: 8021, name_ar: "مركز النعمانية", name_en: "Nu'maniya Center" },
           { id: 8022, name_ar: "الأحرار", name_en: "Ahrar" }
        ]
      },
      {
        id: 803,
        name_ar: "الحي",
        name_en: "Al-Hai",
        subdistricts: [
          { id: 8031, name_ar: "مركز الحي", name_en: "Hai Center" },
          { id: 8032, name_ar: "البشائر", name_en: "Bashaer" },
          { id: 8033, name_ar: "الموفقية", name_en: "Muwafaqiya" }
        ]
      },
      {
        id: 804,
        name_ar: "الصويرة",
        name_en: "Suwaira",
        subdistricts: [
          { id: 8041, name_ar: "مركز الصويرة", name_en: "Suwaira Center" },
          { id: 8042, name_ar: "الشحيمية", name_en: "Shahimiya" },
          { id: 8043, name_ar: "الزبيدية", name_en: "Zubaidiya" }
        ]
      },
      {
        id: 805,
        name_ar: "بدرة",
        name_en: "Badra",
        subdistricts: [
          { id: 8051, name_ar: "مركز بدرة", name_en: "Badra Center" },
          { id: 8052, name_ar: "جصان", name_en: "Jassan" },
          { id: 8053, name_ar: "زرباطية", name_en: "Zurbatiya" }
        ]
      },
      {
        id: 806,
        name_ar: "العزيزية",
        name_en: "Aziziya",
        subdistricts: [
           { id: 8061, name_ar: "مركز العزيزية", name_en: "Aziziya Center" },
           { id: 8062, name_ar: "الحفرية (تاج الدين)", name_en: "Taj Al-Din" },
           { id: 8063, name_ar: "الدبوني", name_en: "Dabbouni" }
        ]
      }
    ]
  },
  {
    id: 9,
    name_ar: "ديالى",
    name_en: "Diyala",
    districts: [
      {
        id: 901,
        name_ar: "بعقوبة",
        name_en: "Baquba",
        subdistricts: [
          { id: 9011, name_ar: "مركز بعقوبة", name_en: "Baquba Center" },
          { id: 9012, name_ar: "بهرز", name_en: "Buhriz" },
          { id: 9013, name_ar: "بني سعد", name_en: "Bani Saad" },
          { id: 9014, name_ar: "العبارة", name_en: "Al-Abbara" },
          { id: 9015, name_ar: "كنعان", name_en: "Kanaan" }
        ]
      },
      {
        id: 902,
        name_ar: "المقدادية",
        name_en: "Muqdadiya",
        subdistricts: [
          { id: 9021, name_ar: "مركز المقدادية", name_en: "Muqdadiya Center" },
          { id: 9022, name_ar: "أبي صيدا", name_en: "Abi Saida" },
          { id: 9023, name_ar: "الوجيهية", name_en: "Wajihiya" }
        ]
      },
      {
        id: 903,
        name_ar: "الخالص",
        name_en: "Khalis",
        subdistricts: [
          { id: 9031, name_ar: "مركز الخالص", name_en: "Khalis Center" },
          { id: 9032, name_ar: "المنصورية", name_en: "Mansouriya" },
          { id: 9033, name_ar: "هبهب", name_en: "Hibhib" },
          { id: 9034, name_ar: "جديدة الشط", name_en: "Jididat Al-Shatt" },
          { id: 9035, name_ar: "سد العظيم", name_en: "Udhaim" }
        ]
      },
      {
        id: 904,
        name_ar: "خانقين",
        name_en: "Khanaqin",
        subdistricts: [
          { id: 9041, name_ar: "مركز خانقين", name_en: "Khanaqin Center" },
          { id: 9042, name_ar: "جلولاء", name_en: "Jalawla" },
          { id: 9043, name_ar: "السعدية", name_en: "Saadiya" }
        ]
      },
      {
        id: 905,
        name_ar: "بلدروز",
        name_en: "Balad Ruz",
        subdistricts: [
          { id: 9051, name_ar: "مركز بلدروز", name_en: "Balad Ruz Center" },
          { id: 9052, name_ar: "مندلي", name_en: "Mandali" },
          { id: 9053, name_ar: "قزانية", name_en: "Qazaniya" }
        ]
      },
       {
        id: 906,
        name_ar: "كفري",
        name_en: "Kifri",
        subdistricts: [
          { id: 9061, name_ar: "قرة تبة", name_en: "Qara Tappa" },
          { id: 9062, name_ar: "جبارة", name_en: "Jabara" }
        ]
      }
    ]
  },
  {
    id: 10,
    name_ar: "صلاح الدين",
    name_en: "Saladin",
    districts: [
      {
        id: 1001,
        name_ar: "تكريت",
        name_en: "Tikrit",
        subdistricts: [
            { id: 10011, name_ar: "مركز تكريت", name_en: "Tikrit Center" },
            { id: 10012, name_ar: "العلم", name_en: "Al-Alam" }
        ]
      },
      {
        id: 1002,
        name_ar: "سامراء",
        name_en: "Samarra",
        subdistricts: [
          { id: 10021, name_ar: "مركز سامراء", name_en: "Samarra Center" },
          { id: 10022, name_ar: "المعتصم", name_en: "Mu'tasim" }
        ]
      },
      {
        id: 1003,
        name_ar: "بيجي",
        name_en: "Baiji",
        subdistricts: [
          { id: 10031, name_ar: "مركز بيجي", name_en: "Baiji Center" },
          { id: 10032, name_ar: "الصينية", name_en: "Siniya" }
        ]
      },
      {
        id: 1004,
        name_ar: "طوز خورماتو",
        name_en: "Tuz Khurmatu",
        subdistricts: [
          { id: 10041, name_ar: "مركز الطوز", name_en: "Tuz Center" },
          { id: 10042, name_ar: "آمرلي", name_en: "Amerli" },
          { id: 10043, name_ar: "سليمان بيك", name_en: "Suleiman Beg" }
        ]
      },
      {
        id: 1005,
        name_ar: "بلد",
        name_en: "Balad",
        subdistricts: [
          { id: 10051, name_ar: "مركز بلد", name_en: "Balad Center" },
          { id: 10052, name_ar: "الضلوعية", name_en: "Dhuluiya" },
          { id: 10053, name_ar: "يثرب", name_en: "Yathrib" },
          { id: 10054, name_ar: "الإسحاقي", name_en: "Ishaqi" }
        ]
      },
      {
        id: 1006,
        name_ar: "الشرقاط",
        name_en: "Shirqat",
        subdistricts: [
          { id: 10061, name_ar: "مركز الشرقاط", name_en: "Shirqat Center" },
          { id: 10062, name_ar: "آشور", name_en: "Ashur" },
          { id: 10063, name_ar: "تلول الباج", name_en: "Talul Al-Baj" }
        ]
      },
      {
        id: 1007,
        name_ar: "الدجيل",
        name_en: "Dujail",
        subdistricts: [
            { id: 10071, name_ar: "مركز الدجيل", name_en: "Dujail Center" }
        ]
      },
      {
        id: 1008,
        name_ar: "الدور",
        name_en: "Al-Daur",
        subdistricts: [
            { id: 10081, name_ar: "مركز الدور", name_en: "Al-Daur Center" }
        ]
      }
    ]
  },
  {
    id: 11,
    name_ar: "كركوك",
    name_en: "Kirkuk",
    districts: [
      {
        id: 1101,
        name_ar: "كركوك",
        name_en: "Kirkuk",
        subdistricts: [
          { id: 11011, name_ar: "مركز كركوك", name_en: "Kirkuk Center" },
          { id: 11012, name_ar: "ألتون كوبري", name_en: "Altun Kupri" },
          { id: 11013, name_ar: "ليلان", name_en: "Laylan" },
          { id: 11014, name_ar: "تازة خورماتو", name_en: "Taza Khurmatu" },
          { id: 11015, name_ar: "قرة هنجير", name_en: "Qara Hanjir" }
        ]
      },
      {
        id: 1102,
        name_ar: "الحويجة",
        name_en: "Hawija",
        subdistricts: [
          { id: 11021, name_ar: "مركز الحويجة", name_en: "Hawija Center" },
          { id: 11022, name_ar: "الرياض", name_en: "Riyadh" },
          { id: 11023, name_ar: "العباسي", name_en: "Abbasi" },
          { id: 11024, name_ar: "الزاب", name_en: "Zab" }
        ]
      },
      {
        id: 1103,
        name_ar: "داقوق",
        name_en: "Daquq",
        subdistricts: [
            { id: 11031, name_ar: "مركز داقوق", name_en: "Daquq Center" },
            { id: 11032, name_ar: "الرشاد", name_en: "Rashad" }
        ]
      },
      {
        id: 1104,
        name_ar: "دبس",
        name_en: "Dibis",
        subdistricts: [
            { id: 11041, name_ar: "مركز دبس", name_en: "Dibis Center" },
            { id: 11042, name_ar: "سركران", name_en: "Sargaran" }
        ]
      }
    ]
  },
  {
    id: 12,
    name_ar: "ذي قار",
    name_en: "Dhi Qar",
    districts: [
      {
        id: 1201,
        name_ar: "الناصرية",
        name_en: "Nasiriyah",
        subdistricts: [
          { id: 12011, name_ar: "مركز الناصرية", name_en: "Nasiriyah Center" },
          { id: 12012, name_ar: "البطحاء", name_en: "Batha" },
          { id: 12013, name_ar: "سيد دخيل", name_en: "Sayyid Dakhil" },
          { id: 12014, name_ar: "أور", name_en: "Ur" },
           { id: 12015, name_ar: "الإصلاح", name_en: "Islah" }
        ]
      },
      {
        id: 1202,
        name_ar: "الشطرة",
        name_en: "Shatra",
        subdistricts: [
          { id: 12021, name_ar: "مركز الشطرة", name_en: "Shatra Center" },
          { id: 12022, name_ar: "الغراف", name_en: "Gharraf" },
          { id: 12023, name_ar: "الدواية", name_en: "Dawaiya" }
        ]
      },
      {
        id: 1203,
        name_ar: "الرفاعي",
        name_en: "Rifa'i",
        subdistricts: [
          { id: 12031, name_ar: "مركز الرفاعي", name_en: "Rifa'i Center" },
          { id: 12032, name_ar: "قلعة سكر", name_en: "Qalat Sukkar" },
          { id: 12033, name_ar: "النصر", name_en: "Nasr" },
          { id: 12034, name_ar: "الفجر", name_en: "Fajr" }
        ]
      },
      {
        id: 1204,
        name_ar: "سوق الشيوخ",
        name_en: "Suq Al-Shoyokh",
        subdistricts: [
          { id: 12041, name_ar: "مركز السوق", name_en: "Suq Center" },
          { id: 12042, name_ar: "العكيكة", name_en: "Akaika" },
          { id: 12043, name_ar: "كرمة بني سعيد", name_en: "Karma" },
          { id: 12044, name_ar: "الفضلية", name_en: "Fadhliya" },
          { id: 12045, name_ar: "الطار", name_en: "Tar" }
        ]
      },
      {
        id: 1205,
        name_ar: "الجبايش",
        name_en: "Chibayish",
        subdistricts: [
          { id: 12051, name_ar: "مركز الجبايش", name_en: "Chibayish Center" },
          { id: 12052, name_ar: "الحمار", name_en: "Hammar" },
          { id: 12053, name_ar: "الفهود", name_en: "Fuhoud" }
        ]
      }
    ]
  },
  {
    id: 13,
    name_ar: "ميسان",
    name_en: "Maysan",
    districts: [
      {
        id: 1301,
        name_ar: "العمارة",
        name_en: "Amara",
        subdistricts: [
          { id: 13011, name_ar: "مركز العمارة", name_en: "Amara Center" },
          { id: 13012, name_ar: "كميت", name_en: "Kumay" }
        ]
      },
      {
        id: 1302,
        name_ar: "المجر الكبير",
        name_en: "Majar Al-Kabir",
        subdistricts: [
          { id: 13021, name_ar: "مركز المجر", name_en: "Majar Center" },
          { id: 13022, name_ar: "العدل", name_en: "Adel" },
          { id: 13023, name_ar: "الخير", name_en: "Khair" }
        ]
      },
      {
        id: 1303,
        name_ar: "علي الغربي",
        name_en: "Ali Al-Gharbi",
        subdistricts: [
          { id: 13031, name_ar: "مركز علي الغربي", name_en: "Ali Al-Gharbi Center" },
          { id: 13032, name_ar: "علي الشرقي", name_en: "Ali Al-Sharqi" }
        ]
      },
      {
        id: 1304,
        name_ar: "الميمونة",
        name_en: "Maimouna",
        subdistricts: [
          { id: 13041, name_ar: "مركز الميمونة", name_en: "Maimouna Center" },
          { id: 13042, name_ar: "السلام", name_en: "Salam" },
          { id: 13043, name_ar: "سيد أحمد الرفاعي", name_en: "Sayyid Ahmed Rifa'i" }
        ]
      },
      {
        id: 1305,
        name_ar: "قلعة صالح",
        name_en: "Qalat Saleh",
        subdistricts: [
          { id: 13051, name_ar: "مركز القلعة", name_en: "Qalat Saleh Center" },
          { id: 13052, name_ar: "العزير", name_en: "Uzair" }
        ]
      },
      {
        id: 1306,
        name_ar: "الكحلاء",
        name_en: "Kahla",
        subdistricts: [
          { id: 13061, name_ar: "مركز الكحلاء", name_en: "Kahla Center" },
          { id: 13062, name_ar: "المشرح", name_en: "Musharrah" },
          { id: 13063, name_ar: "بني هاشم", name_en: "Bani Hashim" }
        ]
      }
    ]
  },
  {
    id: 14,
    name_ar: "المثنى",
    name_en: "Muthanna",
    districts: [
      {
        id: 1401,
        name_ar: "السماوة",
        name_en: "Samawa",
        subdistricts: [
          { id: 14011, name_ar: "مركز السماوة", name_en: "Samawa Center" },
          { id: 14012, name_ar: "السوير", name_en: "Sawaer" }
        ]
      },
      {
        id: 1402,
        name_ar: "الرميثة",
        name_en: "Rumaitha",
        subdistricts: [
          { id: 14021, name_ar: "مركز الرميثة", name_en: "Rumaitha Center" },
          { id: 14022, name_ar: "المجد", name_en: "Majd" },
          { id: 14023, name_ar: "الهلال", name_en: "Hilal" },
          { id: 14024, name_ar: "النجمي", name_en: "Najmi" },
           { id: 14025, name_ar: "الوركاء", name_en: "Warka" },
           { id: 14026, name_ar: "الكرامة", name_en: "Karama" }
        ]
      },
      {
        id: 1403,
        name_ar: "الخضر",
        name_en: "Khidhir",
        subdistricts: [
          { id: 14031, name_ar: "مركز الخضر", name_en: "Khidhir Center" },
          { id: 14032, name_ar: "الدراجي", name_en: "Daraji" }
        ]
      },
      {
        id: 1404,
        name_ar: "السلمان",
        name_en: "Salman",
        subdistricts: [
          { id: 14041, name_ar: "مركز السلمان", name_en: "Salman Center" },
          { id: 14042, name_ar: "البصية", name_en: "Busayuh" }
        ]
      }
    ]
  },
  {
    id: 15,
    name_ar: "القادسية",
    name_en: "Qadisiyah",
    districts: [
      {
        id: 1501,
        name_ar: "الديوانية",
        name_en: "Diwaniya",
        subdistricts: [
          { id: 15011, name_ar: "مركز الديوانية", name_en: "Diwaniya Center" },
          { id: 15012, name_ar: "السنية", name_en: "Siniya" },
          { id: 15013, name_ar: "الشافعية", name_en: "Shafiya" },
          { id: 15014, name_ar: "الدغارة", name_en: "Daghara" }
        ]
      },
      {
        id: 1502,
        name_ar: "الشامية",
        name_en: "Shamiya",
        subdistricts: [
          { id: 15021, name_ar: "مركز الشامية", name_en: "Shamiya Center" },
          { id: 15022, name_ar: "غماس", name_en: "Ghammas" },
          { id: 15023, name_ar: "المهناوية", name_en: "Mahanawiya" },
          { id: 15024, name_ar: "الصلاحية", name_en: "Salahiya" }
        ]
      },
      {
        id: 1503,
        name_ar: "عفك",
        name_en: "Afaq",
        subdistricts: [
          { id: 15031, name_ar: "مركز عفك", name_en: "Afaq Center" },
          { id: 15032, name_ar: "نفر", name_en: "Nafar" },
          { id: 15033, name_ar: "البدير", name_en: "Budair" },
          { id: 15034, name_ar: "سومر", name_en: "Sumer" }
        ]
      },
      {
        id: 1504,
        name_ar: "الحمزة",
        name_en: "Hamza",
        subdistricts: [
          { id: 15041, name_ar: "مركز الحمزة", name_en: "Hamza Center" },
          { id: 15042, name_ar: "السدير", name_en: "Sudair" },
          { id: 15043, name_ar: "الشنافية", name_en: "Shanafiya" }
        ]
      }
    ]
  },
  {
    id: 16,
    name_ar: "أربيل",
    name_en: "Erbil",
    districts: [
      {
        id: 1601,
        name_ar: "أربيل",
        name_en: "Erbil",
        subdistricts: [
          { id: 16011, name_ar: "مركز أربيل", name_en: "Erbil Center" },
          { id: 16012, name_ar: "عنكاوا", name_en: "Ainkawa" },
          { id: 16013, name_ar: "بحركة", name_en: "Baharka" },
          { id: 16014, name_ar: "شمامك", name_en: "Shamamik" }
        ]
      },
      {
        id: 1602,
        name_ar: "سهل أربيل (بنصلاوة)",
        name_en: "Erbil Plain",
        subdistricts: [
            { id: 16021, name_ar: "دارتو", name_en: "Darto" },
            { id: 16022, name_ar: "قوشتبة", name_en: "Qushtapa" },
            { id: 16023, name_ar: "كسنزان", name_en: "Kasnazan" }
        ]
      },
      {
        id: 1603,
        name_ar: "سوران",
        name_en: "Soran",
        subdistricts: [
          { id: 16031, name_ar: "ديانا", name_en: "Diana" },
          { id: 16032, name_ar: "خليفان", name_en: "Khalifan" },
          { id: 16033, name_ar: "سيدكان", name_en: "Sidakan" }
        ]
      },
      {
        id: 1604,
        name_ar: "شقلاوة",
        name_en: "Shaqlawa",
        subdistricts: [
          { id: 16041, name_ar: "مركز شقلاوة", name_en: "Shaqlawa Center" },
          { id: 16042, name_ar: "صلاح الدين", name_en: "Salahaddin" },
          { id: 16043, name_ar: "حرير", name_en: "Harir" },
           { id: 16044, name_ar: "هيران", name_en: "Hiran" }
        ]
      },
      {
        id: 1605,
        name_ar: "كويسنجق",
        name_en: "Koya",
        subdistricts: [
          { id: 16051, name_ar: "مركز كويسنجق", name_en: "Koya Center" },
          { id: 16052, name_ar: "طق طق", name_en: "Taq Taq" },
          { id: 16053, name_ar: "شورش", name_en: "Shoresh" }
        ]
      },
      {
        id: 1606,
        name_ar: "جومان",
        name_en: "Choman",
        subdistricts: [
           { id: 16061, name_ar: "حاج عمران", name_en: "Haji Omran" },
           { id: 16062, name_ar: "سميلان", name_en: "Smilan" }
        ]
      },
      {
        id: 1607,
        name_ar: "ميركسور",
        name_en: "Mergasor",
        subdistricts: [
            { id: 16071, name_ar: "بارزان", name_en: "Barzan" },
            { id: 16072, name_ar: "بيران", name_en: "Piran" }
        ]
      },
      {
        id: 1608,
        name_ar: "خبات",
        name_en: "Khabat",
        subdistricts: [
             { id: 16081, name_ar: "مركز خبات", name_en: "Khabat Center" },
             { id: 16082, name_ar: "دارشكران", name_en: "Darashakran" }
        ]
      }
    ]
  },
  {
    id: 17,
    name_ar: "السليمانية",
    name_en: "Sulaymaniyah",
    districts: [
      {
        id: 1701,
        name_ar: "السليمانية",
        name_en: "Sulaymaniyah",
        subdistricts: [
          { id: 17011, name_ar: "مركز السليمانية", name_en: "Sulaymaniyah Center" },
          { id: 17012, name_ar: "بكرجو", name_en: "Bakrajo" },
          { id: 17013, name_ar: "بازيان", name_en: "Bazian" }
        ]
      },
      {
        id: 1702,
        name_ar: "قرة داغ",
        name_en: "Qara Dagh",
        subdistricts: [{ id: 17021, name_ar: "سيه سيتان", name_en: "Sewsenan" }]
      },
      {
        id: 1703,
        name_ar: "شاربازير",
        name_en: "Sharbazher",
        subdistricts: [
          { id: 17031, name_ar: "جوارتا", name_en: "Chwarta" },
          { id: 17032, name_ar: "سيتك", name_en: "Sitak" }
        ]
      },
      {
        id: 1704,
        name_ar: "بشدر",
        name_en: "Pishdar",
        subdistricts: [
            { id: 17041, name_ar: "قلعة دزا", name_en: "Qaladiza" },
            { id: 17042, name_ar: "هيرو", name_en: "Hero" }
        ]
      },
      {
        id: 1705,
        name_ar: "رانية",
        name_en: "Rania",
        subdistricts: [
            { id: 17051, name_ar: "مركز رانية", name_en: "Rania Center" },
            { id: 17052, name_ar: "جوارقورنة", name_en: "Chwarqurna" },
            { id: 17053, name_ar: "حاجياوة", name_en: "Hajiawa" }
        ]
      },
      {
        id: 1706,
        name_ar: "دوكان",
        name_en: "Dukan",
        subdistricts: [
            { id: 17061, name_ar: "مركز دوكان", name_en: "Dukan Center" },
            { id: 17062, name_ar: "سورداش", name_en: "Surdash" },
            { id: 17063, name_ar: "بيرة مكرون", name_en: "Piremagrun" }
        ]
      },
      {
        id: 1707,
        name_ar: "دربندخان",
        name_en: "Darbandikhan",
        subdistricts: [
            { id: 17071, name_ar: "مركز دربندخان", name_en: "Darbandikhan Center" }
        ]
      },
      {
        id: 1708,
        name_ar: "كلار",
        name_en: "Kalar",
        subdistricts: [
            { id: 17081, name_ar: "مركز كلار", name_en: "Kalar Center" },
            { id: 17082, name_ar: "بيباز", name_en: "Bibaz" }
        ]
      },
      {
        id: 1709,
        name_ar: "جمجمال",
        name_en: "Chamchamal",
        subdistricts: [
            { id: 17091, name_ar: "مركز جمجمال", name_en: "Chamchamal Center" },
            { id: 17092, name_ar: "شورش", name_en: "Shoresh" },
            { id: 17093, name_ar: "سنكاو", name_en: "Sangaw" }
        ]
      }
    ]
  },
  {
    id: 18,
    name_ar: "دهوك",
    name_en: "Duhok",
    districts: [
      {
        id: 1801,
        name_ar: "دهوك",
        name_en: "Duhok",
        subdistricts: [
          { id: 18011, name_ar: "مركز دهوك", name_en: "Duhok Center" },
          { id: 18012, name_ar: "زاويتة", name_en: "Zawita" }
        ]
      },
      {
        id: 1802,
        name_ar: "زاخو",
        name_en: "Zakho",
        subdistricts: [
          { id: 18021, name_ar: "مركز زاخو", name_en: "Zakho Center" },
          { id: 18022, name_ar: "باتيفا", name_en: "Batifa" },
           { id: 18023, name_ar: "دركار", name_en: "Darkar" }
        ]
      },
      {
        id: 1803,
        name_ar: "سميل",
        name_en: "Sumail",
        subdistricts: [
            { id: 18031, name_ar: "مركز سميل", name_en: "Sumail Center" },
            { id: 18032, name_ar: "فايدة", name_en: "Faida" }
        ]
      },
      {
        id: 1804,
        name_ar: "العمادية",
        name_en: "Amadiya",
        subdistricts: [
            { id: 18041, name_ar: "مركز العمادية", name_en: "Amadiya Center" },
            { id: 18042, name_ar: "سرسنك", name_en: "Sarsink" },
            { id: 18043, name_ar: "ديرلوك", name_en: "Deraluk" }
        ]
      },
      {
        id: 1805,
        name_ar: "الشيخان",
        name_en: "Sheikhan",
        subdistricts: [
             { id: 18051, name_ar: "قصروك", name_en: "Qasrok" },
             { id: 18052, name_ar: "باعذرة", name_en: "Ba'adra" }
        ]
      },
      {
        id: 1806,
        name_ar: "آكري (عقرة)",
        name_en: "Aqrah",
        subdistricts: [
             { id: 18061, name_ar: "مركز عقرة", name_en: "Aqrah Center" },
             { id: 18062, name_ar: "بجيل", name_en: "Bijil" },
             { id: 18063, name_ar: "دينارته", name_en: "Dinartah" }
        ]
      },
      {
        id: 1807,
        name_ar: "بردرش",
        name_en: "Bardarash",
        subdistricts: [
             { id: 18071, name_ar: "دارتو", name_en: "Darto" },
             { id: 18072, name_ar: "روفيا", name_en: "Rofia" },
             { id: 18073, name_ar: "كلك", name_en: "Kalak" }
        ]
      }
    ]
  },
  {
    id: 19,
    name_ar: "حلبجة",
    name_en: "Halabja",
    districts: [
      {
        id: 1901,
        name_ar: "حلبجة",
        name_en: "Halabja",
        subdistricts: [
          { id: 19011, name_ar: "مركز حلبجة", name_en: "Halabja Center" },
          { id: 19012, name_ar: "سيروان", name_en: "Sirwan" },
          { id: 19013, name_ar: "خورمال", name_en: "Khurmal" },
          { id: 19014, name_ar: "بيارة", name_en: "Byara" }
        ]
      }
    ]
  }
];