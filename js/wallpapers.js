const photos = {
  mosque: [
    "https://images.unsplash.com/photo-1572358899655-f63ece97bfa5?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1577561426384-62154a1e9457?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1772436833817-378674451493?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1777928163334-605a6df124aa?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1767938072497-e5fd9fa78068?auto=format&fit=crop&w=900&q=85"
  ],
  kaaba: [
    "https://images.unsplash.com/photo-1693590614566-1d3ea9ef32f7?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1605976528013-638e49b6599f?auto=format&fit=crop&w=900&q=85"
  ],
  nabawi: [
    "https://images.unsplash.com/photo-1735405649164-13097daebd2e?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1605976528013-638e49b6599f?auto=format&fit=crop&w=900&q=85"
  ]
};

const prophets = [
  "آدم","إدريس","نوح","هود","صالح","إبراهيم","لوط",
  "إسماعيل","إسحاق","يعقوب","يوسف","أيوب","شعيب",
  "موسى","هارون","ذو الكفل","داود","سليمان","إلياس",
  "اليسع","يونس","زكريا","يحيى","عيسى","محمد",
  "آدم ونوح","إبراهيم وإسماعيل","إسحاق ويعقوب",
  "يوسف وأيوب","موسى وهارون","داود وسليمان",
  "زكريا ويحيى","هود وصالح","إلياس واليسع",
  "إسماعيل وإسحاق","يعقوب ويوسف","نوح وإبراهيم",
  "لوط وشعيب","يونس وأيوب","موسى وعيسى"
];

const verses = [
  ["بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ","بداية كل خير"],
  ["الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ","الفاتحة: 2"],
  ["قُلْ هُوَ اللَّهُ أَحَدٌ","الإخلاص: 1"],
  ["اللَّهُ الصَّمَدُ","الإخلاص: 2"],
  ["إِنَّ مَعَ الْعُسْرِ يُسْرًا","الشرح: 6"],
  ["فَاذْكُرُونِي أَذْكُرْكُمْ","البقرة: 152"],
  ["وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ","الحديد: 4"],
  ["إِنَّ اللَّهَ مَعَ الصَّابِرِينَ","البقرة: 153"],
  ["رَبِّ زِدْنِي عِلْمًا","طه: 114"],
  ["وَقُلْ رَبِّ اغْفِرْ وَارْحَمْ","المؤمنون: 118"]
];

const adhkar = [
  ["سُبْحَانَ اللَّهِ","ذكر التسبيح"],
  ["الْحَمْدُ لِلَّهِ","ذكر الحمد"],
  ["اللَّهُ أَكْبَرُ","ذكر التكبير"],
  ["لَا إِلَٰهَ إِلَّا اللَّهُ","ذكر التوحيد"],
  ["أَسْتَغْفِرُ اللَّهَ","ذكر الاستغفار"],
  ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ","ذكر عظيم"],
  ["لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ","كنز من كنوز الجنة"],
  ["اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ","الصلاة على النبي"],
  ["حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ","ذكر التوكل"],
  ["رَبِّ اغْفِرْ لِي","دعاء الاستغفار"]
];

function makeItems(list, photoList, prefix, subtitle) {
  return Array.from({ length: 40 }, (_, i) => {
    const value = list[i % list.length];
    return {
      title: `${prefix} ${i + 1}`,
      text: Array.isArray(value) ? value[0] : value,
      subtitle: Array.isArray(value) ? value[1] : subtitle,
      image: photoList[i % photoList.length]
    };
  });
}

const categories = [
  {
    id: "mosques",
    name: "🕌 خلفيات المساجد",
    items: makeItems(
      ["مَسَاجِدُ اللَّهِ","بُيُوتُ اللَّهِ","نُورٌ وَسَكِينَةٌ","الصَّلَاةُ نُورٌ"],
      photos.mosque, "مسجد", "اللهم اجعل قلوبنا معلقة بالمساجد"
    )
  },
  {
    id: "prophets",
    name: "✨ أسماء الأنبياء",
    items: makeItems(prophets, photos.mosque, "النبي", "عليهم الصلاة والسلام")
  },
  {
    id: "quran",
    name: "📖 آيات قرآنية",
    items: makeItems(verses, photos.mosque, "آية قرآنية")
  },
  {
    id: "adhkar",
    name: "📿 أذكار وأدعية",
    items: makeItems(adhkar, photos.nabawi, "ذكر ودعاء")
  },
  {
    id: "kaaba",
    name: "🕋 الكعبة والمشاعر المقدسة",
    items: makeItems(
      ["مَكَّةُ الْمُكَرَّمَةُ","الْكَعْبَةُ الْمُشَرَّفَةُ","الْمَدِينَةُ الْمُنَوَّرَةُ","لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ"],
      photos.kaaba, "المشاعر المقدسة", "اللهم ارزقنا زيارة بيتك الحرام"
    )
  }
];

let activeCategory = 0;
let visibleCount = 10;

const main = document.querySelector(".wallpapers-main");
const grid = document.getElementById("wallpapersGrid");

const categoryNav = document.createElement("div");
categoryNav.className = "wallpaper-categories";
main.insertBefore(categoryNav, grid);

const loadMore = document.createElement("button");
loadMore.className = "wallpaper-load-more";
loadMore.textContent = "عرض المزيد";
main.appendChild(loadMore);

function createCard(item, index, categoryIndex) {
  const card = document.createElement("article");
  card.className = "wallpaper-card";

  const imageBox = document.createElement("div");
  imageBox.className = "wallpaper-image-box";

  const image = document.createElement("img");
  image.className = "wallpaper-preview";
  image.src = item.image;
  image.alt = item.title;
  image.loading = "lazy";

  const overlay = document.createElement("div");
  overlay.className = "wallpaper-overlay";

  const text = document.createElement("h2");
  text.textContent = item.text;

  const subtitle = document.createElement("p");
  subtitle.textContent = item.subtitle;

  overlay.append(text, subtitle);
  imageBox.append(image, overlay);

  const title = document.createElement("h3");
  title.textContent = item.title;

  const button = document.createElement("button");
  button.className = "wallpaper-download";
  button.textContent = "⬇️ تحميل الخلفية";

  button.addEventListener("click", async () => {
    button.textContent = "جاري تجهيز الصورة...";
    try {
      const response = await fetch(item.image);
      if (!response.ok) throw new Error("Image unavailable");
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `wallpaper-${categoryIndex + 1}-${index + 1}.jpg`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      window.open(item.image, "_blank");
    }
    button.textContent = "⬇️ تحميل الخلفية";
  });

  card.append(imageBox, title, button);
  return card;
}

function renderCategories() {
  categoryNav.innerHTML = "";

  categories.forEach((category, index) => {
    const button = document.createElement("button");
    button.className = "wallpaper-category";
    button.textContent = category.name;

    if (index === activeCategory) button.classList.add("active");

    button.addEventListener("click", () => {
      activeCategory = index;
      visibleCount = 10;
      renderCategories();
      renderWallpapers();
    });

    categoryNav.appendChild(button);
  });
}

function renderWallpapers() {
  const category = categories[activeCategory];
  grid.innerHTML = "";

  category.items.slice(0, visibleCount).forEach((item, index) => {
    grid.appendChild(createCard(item, index, activeCategory));
  });

  loadMore.style.display =
    visibleCount < category.items.length ? "block" : "none";
}

loadMore.addEventListener("click", () => {
  visibleCount += 10;
  renderWallpapers();
});

renderCategories();
renderWallpapers();
