const audioElement = document.getElementById("quranAudio");
const reciterSelect = document.getElementById("audioReciter");
const surahSelect = document.getElementById("audioSurah");
const playButton = document.getElementById("audioPlay");
const previousButton = document.getElementById("audioPrevious");
const nextButton = document.getElementById("audioNext");
const progressBar = document.getElementById("audioProgress");
const currentTimeLabel = document.getElementById("audioCurrentTime");
const durationLabel = document.getElementById("audioDuration");
const audioStatus = document.getElementById("audioStatus");
const currentSurahLabel = document.getElementById("audioCurrentSurah");

const reciters = [
  { name: "مشاري العفاسي", id: "ar.alafasy" },
  { name: "عبد الباسط عبد الصمد", id: "ar.abdulbasitmurattal" },
  { name: "محمود خليل الحصري", id: "ar.husary" },
  { name: "محمد صديق المنشاوي", id: "ar.minshawi" },
  { name: "ماهر المعيقلي", id: "ar.mahermuaiqly" },
  { name: "عبد الرحمن السديس", id: "ar.abdurrahmaansudais" }
];

let audioSurahs = [];

reciters.forEach(reciter => {
  const option = document.createElement("option");
  option.value = reciter.id;
  option.textContent = reciter.name;
  reciterSelect.appendChild(option);
});

async function loadAudioSurahs() {
  try {
    audioStatus.textContent = "جاري تحميل قائمة السور...";

    const response = await fetch("https://api.alquran.cloud/v1/surah");
    if (!response.ok) throw new Error("Network error");

    const result = await response.json();
    audioSurahs = result.data;

    audioSurahs.forEach(surah => {
      const option = document.createElement("option");
      option.value = surah.number;
      option.textContent = `${surah.number} - ${surah.name}`;
      surahSelect.appendChild(option);
    });

    audioStatus.textContent = "اختر القارئ والسورة للاستماع";
    updateAudioTitle();

  } catch (error) {
    audioStatus.textContent = "تعذر تحميل السور. تحقق من الإنترنت.";
  }
}

function updateAudioTitle() {
  const surah = audioSurahs.find(
    item => item.number === Number(surahSelect.value)
  );

  if (surah) {
    currentSurahLabel.textContent = surah.name;
  }
}

function loadAudio() {
  const reciter = reciterSelect.value;
  const surahNumber = Number(surahSelect.value);

  if (!reciter || !surahNumber) return;

  audioElement.pause();

  audioElement.src =
    `https://cdn.islamic.network/quran/audio-surah/128/${reciter}/${surahNumber}.mp3`;

  audioElement.load();
  updateAudioTitle();
  playButton.textContent = "▶";
  audioStatus.textContent = "تم اختيار السورة. اضغط تشغيل.";
  progressBar.value = 0;
}

async function toggleAudio() {
  if (!audioElement.src) loadAudio();

  if (audioElement.paused) {
    try {
      await audioElement.play();
      playButton.textContent = "Ⅱ";
      audioStatus.textContent = "جاري تشغيل القرآن الكريم";
    } catch (error) {
      audioStatus.textContent =
        "تعذر تشغيل التلاوة. تحقق من الإنترنت أو جرّب قارئًا آخر.";
    }
  } else {
    audioElement.pause();
    playButton.textContent = "▶";
    audioStatus.textContent = "تم إيقاف التلاوة مؤقتًا";
  }
}

function changeSurah(direction) {
  if (!audioSurahs.length) return;

  let index = audioSurahs.findIndex(
    item => item.number === Number(surahSelect.value)
  );

  index = (index + direction + audioSurahs.length) % audioSurahs.length;
  surahSelect.value = audioSurahs[index].number;

  loadAudio();
  toggleAudio();
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "00:00";

  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
}

playButton.addEventListener("click", toggleAudio);

surahSelect.addEventListener("change", loadAudio);

reciterSelect.addEventListener("change", loadAudio);

previousButton.addEventListener("click", () => changeSurah(-1));
nextButton.addEventListener("click", () => changeSurah(1));

audioElement.addEventListener("timeupdate", () => {
  if (Number.isFinite(audioElement.duration)) {
    progressBar.value =
      (audioElement.currentTime / audioElement.duration) * 100;
  }

  currentTimeLabel.textContent = formatTime(audioElement.currentTime);
});

audioElement.addEventListener("loadedmetadata", () => {
  durationLabel.textContent = formatTime(audioElement.duration);
});

progressBar.addEventListener("input", () => {
  if (Number.isFinite(audioElement.duration)) {
    audioElement.currentTime =
      (progressBar.value / 100) * audioElement.duration;
  }
});

audioElement.addEventListener("ended", () => {
  changeSurah(1);
});

audioElement.addEventListener("error", () => {
  if (audioElement.src) {
    playButton.textContent = "▶";
    audioStatus.textContent =
      "تعذر تحميل التلاوة. جرّب قارئًا آخر أو تحقق من الاتصال.";
  }
});

loadAudioSurahs();
