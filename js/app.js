const surahs = document.getElementById("surahs");
const reader = document.getElementById("reader");
const surahSection = document.getElementById("surahSection");
const surahTitle = document.getElementById("surahTitle");
const surahInfo = document.getElementById("surahInfo");
const verses = document.getElementById("verses");
const backButton = document.getElementById("backButton");

async function loadSurahs() {
  try {
    const response = await fetch("https://api.alquran.cloud/v1/surah");
    if (!response.ok) throw new Error("Failed");

    const result = await response.json();
    surahs.innerHTML = "";

    result.data.forEach(surah => {
      const div = document.createElement("div");
      div.className = "surah";

      const name = document.createElement("h3");
      name.textContent = surah.name;

      const count = document.createElement("p");
      count.textContent = `${surah.numberOfAyahs} آية`;

      const type = document.createElement("small");
      type.textContent =
        surah.revelationType === "Meccan" ? "مكية" : "مدنية";

      div.append(name, count, type);
      div.addEventListener("click", () => openSurah(surah.number));

      surahs.appendChild(div);
    });

  } catch (error) {
    surahs.textContent = "تعذر تحميل السور. تأكد من الإنترنت.";
  }
}

async function openSurah(number) {
  surahSection.hidden = true;
  document.getElementById("hero").hidden = true;
  reader.hidden = false;
  verses.textContent = "جاري تحميل الآيات...";

  window.scrollTo(0, 0);

  try {
    const response = await fetch(
      `https://api.alquran.cloud/v1/surah/${number}`
    );

    if (!response.ok) throw new Error("Failed");

    const result = await response.json();
    const surah = result.data;

    surahTitle.textContent = surah.name;
    surahInfo.textContent =
      `${surah.revelationType === "Meccan" ? "مكية" : "مدنية"} - ${surah.numberOfAyahs} آية`;

    verses.innerHTML = "";

    surah.ayahs.forEach(ayah => {
      const paragraph = document.createElement("p");
      paragraph.className = "verse";

      const text = document.createTextNode(ayah.text + " ");

      const numberSpan = document.createElement("span");
      numberSpan.className = "verse-number";
      numberSpan.textContent = ayah.numberInSurah;

      paragraph.append(text, numberSpan);
      verses.appendChild(paragraph);
    });

  } catch (error) {
    verses.textContent = "تعذر تحميل الآيات. حاول مرة أخرى.";
  }
}

backButton.addEventListener("click", () => {
  reader.hidden = true;
  surahSection.hidden = false;
  document.getElementById("hero").hidden = false;
  window.scrollTo(0, 0);
});

loadSurahs();
