const wallpapers = [
  {
    name: "سبحان الله",
    text: "سُبْحَانَ اللَّهِ",
    subtitle: "وبحمده",
    colors: ["#09251c", "#1d6246"],
    gold: "#e5c46b"
  },
  {
    name: "الحمد لله",
    text: "الْحَمْدُ لِلَّهِ",
    subtitle: "رب العالمين",
    colors: ["#182b42", "#315a70"],
    gold: "#f0d58a"
  },
  {
    name: "الله أكبر",
    text: "اللَّهُ أَكْبَرُ",
    subtitle: "ولله الحمد",
    colors: ["#3a201c", "#80502e"],
    gold: "#f3d58b"
  },
  {
    name: "لا إله إلا الله",
    text: "لَا إِلَٰهَ إِلَّا اللَّهُ",
    subtitle: "محمد رسول الله",
    colors: ["#171b36", "#343c69"],
    gold: "#e9d28c"
  }
];

function drawWallpaper(canvas, item) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, item.colors[0]);
  gradient.addColorStop(1, item.colors[1]);

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  // النجوم
  for (let i = 0; i < 90; i++) {
    const x = (i * 137) % w;
    const y = (i * 251) % h;

    ctx.beginPath();
    ctx.arc(x, y, i % 3 + 2, 0, Math.PI * 2);
    ctx.fillStyle = item.gold;
    ctx.globalAlpha = 0.35;
    ctx.fill();
  }

  ctx.globalAlpha = 1;

  // الهلال
  ctx.beginPath();
  ctx.arc(w / 2, 390, 100, 0, Math.PI * 2);
  ctx.fillStyle = item.gold;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(w / 2 + 40, 350, 95, 0, Math.PI * 2);
  ctx.fillStyle = item.colors[0];
  ctx.fill();

  // إطار زخرفي
  ctx.strokeStyle = item.gold;
  ctx.lineWidth = 5;
  ctx.strokeRect(55, 65, w - 110, h - 130);

  ctx.lineWidth = 2;
  ctx.strokeRect(75, 85, w - 150, h - 170);

  // زخرفة علوية وسفلية
  ctx.font = "70px Arial";
  ctx.textAlign = "center";
  ctx.fillStyle = item.gold;
  ctx.fillText("۞", w / 2, 650);
  ctx.fillText("۞", w / 2, h - 300);

  // العبارة الرئيسية
  ctx.fillStyle = "#fff4d5";
  ctx.font = "bold 75px Arial";
  ctx.textAlign = "center";
  ctx.direction = "rtl";
  ctx.fillText(item.text, w / 2, h / 2 + 30, w - 130);

  // العبارة الثانوية
  ctx.fillStyle = item.gold;
  ctx.font = "42px Arial";
  ctx.fillText(item.subtitle, w / 2, h / 2 + 125, w - 130);

  // التذييل
  ctx.font = "32px Arial";
  ctx.fillStyle = "#fff4d5";
  ctx.fillText("الخلفيات الإسلامية", w / 2, h - 170);
}

function createWallpaperCard(item, index) {
  const card = document.createElement("article");
  card.className = "wallpaper-card";

  const preview = document.createElement("canvas");
  preview.className = "wallpaper-preview";
  preview.width = 540;
  preview.height = 960;

  drawWallpaper(preview, item);

  const title = document.createElement("h3");
  title.textContent = item.name;

  const button = document.createElement("button");
  button.className = "wallpaper-download";
  button.textContent = "⬇️ تحميل الخلفية";

  button.addEventListener("click", () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1920;

    drawWallpaper(canvas, item);

    const link = document.createElement("a");
    link.download = `islamic-wallpaper-${index + 1}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  });

  card.appendChild(preview);
  card.appendChild(title);
  card.appendChild(button);

  return card;
}

const grid = document.getElementById("wallpapersGrid");

wallpapers.forEach((item, index) => {
  grid.appendChild(createWallpaperCard(item, index));
});
