const palettes = [
  ["#09251c", "#1d6246", "#e5c46b"],
  ["#182b42", "#315a70", "#f0d58a"],
  ["#3a201c", "#80502e", "#f3d58b"],
  ["#171b36", "#343c69", "#e9d28c"],
  ["#302044", "#694c78", "#f4d6a0"],
  ["#183c45", "#28717a", "#e8d69c"],
  ["#352b18", "#78602d", "#f5df9c"],
  ["#252525", "#555555", "#e7c879"]
];

const prophets = [
  "آدم", "إدريس", "نوح", "هود", "صالح",
  "إبراهيم", "لوط", "إسماعيل", "إسحاق", "يعقوب",
  "يوسف", "أيوب", "شعيب", "موسى", "هارون",
  "ذو الكفل", "داود", "سليمان", "إلياس", "اليسع",
  "يونس", "زكريا", "يحيى", "عيسى", "محمد"
];

const prophetPairs = [
  "آدم ونوح", "إبراهيم وإسماعيل", "إسحاق ويعقوب",
  "يوسف وأيوب", "موسى وهارون", "داود وسليمان",
  "زكريا ويحيى", "هود وصالح", "إلياس واليسع",
  "إسماعيل وإسحاق", "يعقوب ويوسف", "نوح وإبراهيم",
  "لوط وشعيب", "يونس وأيوب", "موسى وعيسى"
];

const verses = [
  ["بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", "بداية كل خير"],
  ["الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", "سورة الفاتحة"],
  ["قُلْ هُوَ اللَّهُ أَحَدٌ", "سورة الإخلاص"],
  ["اللَّهُ الصَّمَدُ", "سورة الإخلاص"],
  ["إِنَّ مَعَ الْعُسْرِ يُسْرًا", "سورة الشرح"],
  ["فَاذْكُرُونِي أَذْكُرْكُمْ", "سورة البقرة"],
  ["وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ", "سورة الحديد"],
  ["إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", "سورة البقرة"],
  ["رَبِّ زِدْنِي عِلْمًا", "سورة طه"],
  ["وَقُلْ رَبِّ اغْفِرْ وَارْحَمْ", "سورة المؤمنون"]
];

const adhkar = [
  ["سُبْحَانَ اللَّهِ", "ذكر التسبيح"],
  ["الْحَمْدُ لِلَّهِ", "ذكر الحمد"],
  ["اللَّهُ أَكْبَرُ", "ذكر التكبير"],
  ["لَا إِلَٰهَ إِلَّا اللَّهُ", "ذكر التوحيد"],
  ["أَسْتَغْفِرُ اللَّهَ", "ذكر الاستغفار"],
  ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", "ذكر عظيم"],
  ["لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", "كنز من كنوز الجنة"],
  ["اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ", "الصلاة على النبي"],
  ["حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", "ذكر التوكل"],
  ["رَبِّ اغْفِرْ لِي", "دعاء الاستغفار"]
];

const categories = [
  {
    id: "mosques",
    name: "🕌 خلفيات المساجد",
    items: Array.from({length: 40}, (_, i) => ({
      title: `مسجد إسلامي ${i + 1}`,
      text: ["مَسَاجِدُ اللَّهِ", "بُيُوتُ اللَّهِ", "نُورٌ وَسَكِينَةٌ", "الصَّلَاةُ نُورٌ"][i % 4],
      subtitle: "اللهم اجعل قلوبنا معلقة بالمساجد"
    }))
  },
  {
    id: "prophets",
    name: "✨ أسماء الأنبياء",
    items: [...prophets, ...prophetPairs].map((name, i) => ({
      title: `النبي ${name}`,
      text: name,
      subtitle: "عليهم الصلاة والسلام"
    })).concat(
      prophets.slice(0, 15).map((name, i) => ({
        title: `اسم النبي ${name} - تصميم ${i + 2}`,
        text: name,
        subtitle: "عليهم الصلاة والسلام"
      }))
    )
  },
  {
    id: "quran",
    name: "📖 آيات قرآنية",
    items: Array.from({length: 40}, (_, i) => ({
      title: `آية قرآنية ${i + 1}`,
      text: verses[i % verses.length][0],
      subtitle: verses[i % verses.length][1]
    }))
  },
  {
    id: "adhkar",
    name: "📿 أذكار وأدعية",
    items: Array.from({length: 40}, (_, i) => ({
      title: `ذكر ودعاء ${i + 1}`,
      text: adhkar[i % adhkar.length][0],
      subtitle: adhkar[i % adhkar.length][1]
    }))
  },
  {
    id: "kaaba",
    name: "🕋 الكعبة والمشاعر المقدسة",
    items: Array.from({length: 40}, (_, i) => ({
      title: `المشاعر المقدسة ${i + 1}`,
      text: ["مَكَّةُ الْمُكَرَّمَةُ", "الْكَعْبَةُ الْمُشَرَّفَةُ", "الْمَدِينَةُ الْمُنَوَّرَةُ", "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ"][i % 4],
      subtitle: "اللهم ارزقنا زيارة بيتك الحرام"
    }))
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

function drawWallpaper(canvas, item, index, categoryIndex) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const palette = palettes[(index + categoryIndex * 3) % palettes.length];
  const seed = index + categoryIndex * 17;

  ctx.fillStyle = palette[0];
  ctx.fillRect(0, 0, w, h);

  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, palette[0]);
  gradient.addColorStop(1, palette[1]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  // زخارف هندسية
  ctx.strokeStyle = palette[2];
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 3;

  for (let i = 0; i < 18; i++) {
    const x = (i * 83 + seed * 31) % w;
    const y = (i * 127 + seed * 47) % h;
    ctx.beginPath();
    ctx.arc(x, y, 35 + (i % 4) * 13, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.globalAlpha = 1;

  // الهلال
  ctx.beginPath();
  ctx.arc(w / 2, 330, 100, 0, Math.PI * 2);
  ctx.fillStyle = palette[2];
  ctx.fill();

  ctx.beginPath();
  ctx.arc(w / 2 + 42, 290, 95, 0, Math.PI * 2);
  ctx.fillStyle = palette[0];
  ctx.fill();

  // رسم ظلال مسجد في مجموعة المساجد
  if (categoryIndex === 0 || categoryIndex === 4) {
    ctx.fillStyle = "#101c1a";
    ctx.globalAlpha = 0.8;

    ctx.fillRect(100, 670, w - 200, 220);

    for (let m = 0; m < 2; m++) {
      const x = m === 0 ? 115 : w - 165;
      ctx.fillRect(x, 450, 45, 440);
      ctx.beginPath();
      ctx.moveTo(x - 15, 450);
      ctx.lineTo(x + 22, 370);
      ctx.lineTo(x + 60, 450);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.ellipse(w / 2, 670, 145, 105, 0, Math.PI, 0);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // الإطار
  ctx.strokeStyle = palette[2];
  ctx.lineWidth = 6;
  ctx.strokeRect(45, 55, w - 90, h - 110);

  ctx.lineWidth = 2;
  ctx.strokeRect(65, 75, w - 130, h - 150);

  // الكتابة
  ctx.textAlign = "center";
  ctx.direction = "rtl";
  ctx.fillStyle = "#fff4d5";

  let fontSize = item.text.length > 20 ? 43 : item.text.length > 12 ? 55 : 72;
  ctx.font = `bold ${fontSize}px Arial`;
  ctx.fillText(item.text, w / 2, 1120, w - 130);

  ctx.fillStyle = palette[2];
  ctx.font = "40px Arial";
  ctx.fillText(item.subtitle, w / 2, 1230, w - 130);

  ctx.font = "30px Arial";
  ctx.fillStyle = "#fff4d5";
  ctx.fillText("الخلفيات الإسلامية", w / 2, h - 145);
}

function createCard(item, index, categoryIndex) {
  const card = document.createElement("article");
  card.className = "wallpaper-card";

  const preview = document.createElement("canvas");
  preview.className = "wallpaper-preview";
  preview.width = 360;
  preview.height = 640;

  drawWallpaper(preview, item, index, categoryIndex);

  const title = document.createElement("h3");
  title.textContent = item.title;

  const button = document.createElement("button");
  button.className = "wallpaper-download";
  button.textContent = "⬇️ تحميل الخلفية";

  button.addEventListener("click", () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1920;
    drawWallpaper(canvas, item, index, categoryIndex);

    const link = document.createElement("a");
    link.download = `islamic-wallpaper-${categoryIndex + 1}-${index + 1}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  });

  card.append(preview, title, button);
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
