export interface JournalArticle {
  slug: string;
  categoryEn: string;
  categoryMn: string;
  titleEn: string;
  titleMn: string;
  excerptMn: string;
  readTimeMn: string;
  publishedDate: string;
  coverImage: string;
  relatedProductIds: number[];
  sections: Array<{
    headingMn: string;
    bodyMn: string[];
  }>;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "how-to-build-a-daily-skincare-routine",
    categoryEn: "Skincare Ritual",
    categoryMn: "Өдөр тутмын дадал",
    titleEn: "How to Build a Daily Skincare Routine",
    titleMn: "Өдөр тутмын арьс арчилгааны дадлыг хэрхэн зөв бүрдүүлэх вэ?",
    excerptMn:
      "Олон шаттай нарийн төвөгтэй арчилгаанаас илүү арьсны хэрэгцээнд нийцсэн цэвэрлэгээ, серум, чийгшүүлэлт, хамгаалалтын тогтвортой хэмнэл хамгийн чухал.",
    readTimeMn: "4 мин унших",
    publishedDate: "2026.11.18",
    coverImage: "/images/editorial/journal-japanese-ritual.jpg",
    relatedProductIds: [982843, 528129, 982864, 891523],
    sections: [
      {
        headingMn: "1. Зөөлөн цэвэрлэгээ — Арьсны суурь тэнцвэр",
        bodyMn: [
          "Өглөө болон оройн арчилгаа нь арьсыг хэт хуурайшуулахгүй зөөлөн цэвэрлэгээнээс эхэлдэг. Бүлээн усаар нүүрээ норгож, цэвэрлэгч гелийг хөнгөн иллэгээр түрхэн сайтар зайлах нь дараагийн бүтээгдэхүүн шингэх нөхцөлийг бэлдэнэ.",
          "CHUNIQ Cleansing Gel 140g нь хуурай болон холимог арьсны өдөр тутмын цэвэрлэгээнд чийглэг мэдрэмжийг хадгалахад чиглэсэн.",
        ],
      },
      {
        headingMn: "2. Төвлөрсөн серум ба чийгшүүлэх тос",
        bodyMn: [
          "Цэвэрлэсний дараа арьсаа чийгшүүлээд 3–4 дусал серум түрхэх нь идэвхт орцыг жигд хүргэхэд тусална. Дараа нь чийгийг түгжиж хадгалах чийгшүүлэгч тосыг сүүлийн шатанд түрхэнэ.",
          "Өглөөний арчилгааны төгсгөлд нарны хамгаалалтын тос (SPF) давхар хэрэглэх нь өдөр тутмын зайлшгүй алхам юм.",
        ],
      },
    ],
  },
  {
    slug: "serum-vs-moisturizer",
    categoryEn: "Formulation Guide",
    categoryMn: "Бүтээгдэхүүний ялгаа",
    titleEn: "Serum vs Moisturizer: Why Both Matter",
    titleMn: "Серум ба чийгшүүлэгч тос: Ялгаа ба хослуулах дараалал",
    excerptMn:
      "Хөнгөн шингэцтэй серум болон чийгийг хадгалах тос нь арьс арчилгаанд хоёр өөр үүрэг гүйцэтгэж, бие биеэ нөхдөг.",
    readTimeMn: "3 мин унших",
    publishedDate: "2026.11.12",
    coverImage: "/images/editorial/journal-serum-lab.jpg",
    relatedProductIds: [528129, 873139, 982864],
    sections: [
      {
        headingMn: "Серум ямар үүрэгтэй вэ?",
        bodyMn: [
          "Серум нь ихэвчлэн хөнгөн, шингэн бүтэцтэй бөгөөд чийгшил, өнгө сэргээлт, арьсны уян хатан мэдрэмжийг дэмжихэд чиглэсэн орцыг төвлөрүүлсэн байдаг.",
          "Chu Serum болон CHU Serum 100 нь цэвэрлэгээ ба тонер/мистийн дараа, тосны өмнө хэрэглэгдэхэд зориулагдсан.",
        ],
      },
      {
        headingMn: "Чийгшүүлэгч тос яагаад хэрэгтэй вэ?",
        bodyMn: [
          "Чийгшүүлэгч тос нь Squalane, Ceramide NP, Glycerin зэрэг орцоор арьсны гадаргуугийн чийг алдалтыг багасгаж, хамгаалах давхаргыг дэмждэг.",
          "Серумын дараа CHUNIQ Moisturizing Cream түрхсэнээр өмнөх шатны чийгийг удаан хадгалах боломжтой.",
        ],
      },
    ],
  },
  {
    slug: "understanding-skincare-ingredients",
    categoryEn: "Ingredient Lexicon",
    categoryMn: "Орц найрлагын тайлбар",
    titleEn: "Understanding Skincare Ingredients",
    titleMn: "Арьс арчилгааны гол орцуудыг зөв ойлгох нь",
    excerptMn:
      "Монгол гүүний эхэсийн уураг, Гиалуроны хүчил, Ceramide NP болон Squalane зэрэг орцууд шошгон дээр ямар үүргийг илэрхийлдэг вэ?",
    readTimeMn: "5 мин унших",
    publishedDate: "2026.11.05",
    coverImage: "/images/editorial/mongolian-origin.jpg",
    relatedProductIds: [982864, 982843, 528128],
    sections: [
      {
        headingMn: "Монгол гүүний эхэсийн ханд (Horse Placenta)",
        bodyMn: [
          "CHUNIQ-ийн гол онцлог нь Монголын байгалийн гаралтай түүхий эдийг Японы гоо сайхны үйлдвэрлэлийн туршлагатай хослуулсан явдал юм. Гүүний эхэсийн уураг нь амин хүчлийн баялаг бүрдлээрээ арьсны чийгшил болон эрүүл харагдах байдлыг дэмжихэд чиглэнэ.",
        ],
      },
      {
        headingMn: "Чийгшил ба хамгаалах давхаргын орцууд",
        bodyMn: [
          "Sodium Hyaluronate (Гиалуроны хүчил) нь арьсны гадаргуугийн чийгийг татан хадгалахад тусалдаг бол Ceramide NP болон Squalane нь чийг ууршихаас сэргийлж, зөөлөн мэдрэмжийг дэмжинэ.",
          "Шинэ бүтээгдэхүүн эхлүүлэхдээ ялангуяа эмзэг арьстай бол чихний ар эсвэл бугуйн дотор талд бага хэмжээгээр туршиж дасгаж хэрэглэх нь зүйтэй.",
        ],
      },
    ],
  },
  {
    slug: "japanese-skincare-philosophy",
    categoryEn: "Editorial Essay",
    categoryMn: "Японы арьс арчилгааны гүн ухаан",
    titleEn: "The Japanese Skincare Philosophy: Layering & Gentle Consistency",
    titleMn: "Японы арьс арчилгааны гүн ухаан: Зөөлөн, тууштай шатлалт арчилгаа",
    excerptMn:
      "Японы гоо сайхны соёл нь арьсыг цочроох огцом шийдлээс татгалзаж, зөөлөн бүтэц, нарийн технологи, өдөр тутмын нандин дадалд тулгуурладаг.",
    readTimeMn: "4 мин унших",
    publishedDate: "2026.10.28",
    coverImage: "/images/editorial/journal-japanese-ritual.jpg",
    relatedProductIds: [528143, 528139, 528131],
    sections: [
      {
        headingMn: "Урьдчилан сэргийлэх ба чийгийн тэнцвэр",
        bodyMn: [
          "Япон улсын Vievic, LUNAS Cosmetics зэрэг үйлдвэрлэгчид олон арван жилийн туршлагадаа тулгуурлан арьсны бүтцийг хүндэтгэсэн хөнгөн, давхарлаж түрхэхэд таатай томьёог эрхэмлэдэг.",
          "Цэвэрлэгээний дараа лосьон эсвэл мистээр чийгийн суурь тавьж, дараа нь эссенц болон тосоор бэхжүүлэх нь арьсанд ачаалал өгөхгүйгээр жигд чийгшил хадгалах арга барил юм.",
        ],
      },
    ],
  },
  {
    slug: "understanding-the-role-of-hydration",
    categoryEn: "Skin Comfort",
    categoryMn: "Чийгшлийн ач холбогдол",
    titleEn: "Understanding the Role of Hydration in Mongolia's Dry Climate",
    titleMn: "Монголын хуурай уур амьсгалд арьсны чийгшлийг хэрхэн хадгалах вэ?",
    excerptMn:
      "Эх газрын эрс тэс, хуурай салхитай уур амьсгал болон халаалтын улиралд арьсны ус-тосны тэнцвэрийг дэмжих практик зөвлөмжүүд.",
    readTimeMn: "4 мин унших",
    publishedDate: "2026.10.19",
    coverImage: "/images/editorial/journal-hydration.jpg",
    relatedProductIds: [528128, 773654, 982864, 891514],
    sections: [
      {
        headingMn: "Давхар чийгшүүлэлтийн арга",
        bodyMn: [
          "Хуурай агаарт ганцхан өтгөн тос түрхэхээс илүү өглөө оройн цэвэрлэгээний дараа Chu Mist зэрэг мистээр чийг өгч, дээрээс нь серум ба чийгшүүлэгч тос түрхэх нь илүү тав тухтай мэдрэмж өгдөг.",
          "Долоо хоногт 1–2 удаа Chu Mask эсвэл Placare EQ маскаар нэмэлт чийгшил өгөх нь арьсны хуурайшилтын мэдрэмжийг бууруулахад тусална.",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-skincare-by-skin-type",
    categoryEn: "Skin Guide",
    categoryMn: "Арьсны төрлөөр сонгох",
    titleEn: "How to Choose Skincare Based on Your Skin Type",
    titleMn: "Арьсны төрөлдөө тохируулан бүтээгдэхүүн сонгох гарын авлага",
    excerptMn:
      "Хуурай, тослог, холимог болон хэвийн арьс бүр өөр өөрийн хэрэгцээтэй — бүтээгдэхүүн бүр хүн бүрд ижил тохирох албагүй.",
    readTimeMn: "4 мин унших",
    publishedDate: "2026.10.10",
    coverImage: "/images/editorial/journal-serum-lab.jpg",
    relatedProductIds: [982843, 982864, 891506, 528136],
    sections: [
      {
        headingMn: "Арьсныхаа мэдрэмжийг ажиглах нь",
        bodyMn: [
          "Хуурай арьс нь цэвэрлэгээний дараа таталдах хандлагатай тул чийгшүүлэх гель цэвэрлэгч болон Ceramide, Squalane агуулсан тос илүү зохимжтой. Тослог болон холимог арьсанд хөнгөн гель, ампул болон усан суурьтай эссенц ачаалал багатай байдаг.",
          "Ямар ч бүтээгдэхүүнийг анх хэрэглэхдээ албан ёсны хэрэглэх зааврыг уншиж, арьсны хариу урвалыг ажиглан бага багаар дасгаж хэрэглээрэй.",
        ],
      },
    ],
  },
];

export function getJournalArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
