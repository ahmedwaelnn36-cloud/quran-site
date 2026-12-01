const surahs = document.getElementById("surahs");
const reader = document.getElementById("reader");
const homePageLinks = document.getElementById("homePageLinks");
const surahSection = document.getElementById("surahSection");
const surahTitle = document.getElementById("surahTitle");
const surahInfo = document.getElementById("surahInfo");
const verses = document.getElementById("verses");
const backButton = document.getElementById("backButton");
const searchInput = document.getElementById("surahSearch");
const clearSearch = document.getElementById("clearSearch");

const bookmarkPanel = document.getElementById("bookmarkPanel");
const savedVersesElement = document.getElementById("savedVerses");
const continueReadingButton = document.getElementById("continueReading");

let allSurahs = [];
let currentSurah = null;

function getSavedVerses() {
  try {
    return JSON.parse(localStorage.getItem("quranBookmarks") || "[]");
  } catch {
    return [];
  }
}

function saveBookmarks(bookmarks) {
  localStorage.setItem("quranBookmarks", JSON.stringify(bookmarks));
}

function getLastReading() {
  try {
    return JSON.parse(localStorage.getItem("quranLastReading") || "null");
  } catch {
    return null;
  }
}

function saveLastReading(surah, ayah) {
  localStorage.setItem(
    "quranLastReading",
    JSON.stringify({
      surahNumber: surah.number,
      surahName: surah.name,
      ayahNumber: ayah.numberInSurah
    })
  );
}

function renderBookmarks() {
  if (!savedVersesElement) return;

  const bookmarks = getSavedVerses();
  savedVersesElement.innerHTML = "";

  if (!bookmarks.length) {
    savedVersesElement.textContent =
      "لم تحفظ أي آيات في المفضلة بعد.";
    return;
  }

  bookmarks.forEach(bookmark => {
    const item = document.createElement("div");
    item.className = "saved-verse-item";

    const info = document.createElement("div");
    info.className = "saved-verse-info";

    const title = document.createElement("strong");
    title.textContent =
      `${bookmark.surahName} - الآية ${bookmark.ayahNumber}`;

    const openButton = document.createElement("button");
    openButton.type = "button";
    openButton.textContent = "📖 فتح الآية";
    openButton.addEventListener("click", () => {
      openSurah(bookmark.surahNumber, bookmark.ayahNumber);
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "✖";
    removeButton.setAttribute("aria-label", "حذف من المفضلة");
    removeButton.addEventListener("click", () => {
      const updated = getSavedVerses().filter(
        item =>
          item.surahNumber !== bookmark.surahNumber ||
          item.ayahNumber !== bookmark.ayahNumber
      );

      saveBookmarks(updated);
      renderBookmarks();

      if (currentSurah) {
        updateBookmarkButtons();
      }
    });

    info.append(title, openButton);
    item.append(info, removeButton);
    savedVersesElement.appendChild(item);
  });
}

function updateBookmarkButtons() {
  if (!currentSurah) return;

  const bookmarks = getSavedVerses();

  verses.querySelectorAll(".verse").forEach(paragraph => {
    const ayahNumber = Number(paragraph.dataset.ayahNumber);
    const button = paragraph.querySelector(".bookmark-verse-button");

    if (!button) return;

    const exists = bookmarks.some(
      item =>
        item.surahNumber === currentSurah.number &&
        item.ayahNumber === ayahNumber
    );

    button.textContent = exists ? "★" : "☆";
    button.classList.toggle("is-bookmarked", exists);
    button.setAttribute(
      "aria-label",
      exists ? "إزالة الآية من المفضلة" : "إضافة الآية للمفضلة"
    );
  });
}

function normalizeArabic(text) {
  return text
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .trim()
    .toLowerCase();
}

function renderSurahs(list) {
  surahs.innerHTML = "";

  if (list.length === 0) {
    surahs.textContent = "لا توجد سورة بهذا الاسم أو الرقم.";
    return;
  }

  list.forEach(surah => {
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
}

async function loadSurahs() {
  try {
    const response = await fetch("https://api.alquran.cloud/v1/surah");
    if (!response.ok) throw new Error("Failed");

    const result = await response.json();
    allSurahs = result.data;
    renderSurahs(allSurahs);

  } catch (error) {
    surahs.textContent = "تعذر تحميل السور. تأكد من الإنترنت.";
  }
}

async function openSurah(number, targetAyah = null) {
  if (bookmarkPanel) bookmarkPanel.hidden = true;
  surahSection.hidden = true;
  if (homePageLinks) homePageLinks.hidden = true;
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
    currentSurah = surah;

    surahTitle.textContent = surah.name;
    surahInfo.textContent =
      `${surah.revelationType === "Meccan" ? "مكية" : "مدنية"} - ${surah.numberOfAyahs} آية`;

    verses.innerHTML = "";

    surah.ayahs.forEach(ayah => {
      const paragraph = document.createElement("p");
      paragraph.className = "verse";
      paragraph.dataset.ayahNumber = ayah.numberInSurah;

      const text = document.createTextNode(ayah.text + " ");

      const numberSpan = document.createElement("span");
      numberSpan.className = "verse-number";
      numberSpan.textContent = ayah.numberInSurah;

      const bookmarkButton = document.createElement("button");
      bookmarkButton.type = "button";
      bookmarkButton.className = "bookmark-verse-button";
      bookmarkButton.textContent = "☆";
      bookmarkButton.title = "إضافة للمفضلة";

      bookmarkButton.addEventListener("click", () => {
        const bookmarks = getSavedVerses();
        const exists = bookmarks.some(
          item =>
            item.surahNumber === surah.number &&
            item.ayahNumber === ayah.numberInSurah
        );

        const updated = exists
          ? bookmarks.filter(
              item =>
                item.surahNumber !== surah.number ||
                item.ayahNumber !== ayah.numberInSurah
            )
          : [
              ...bookmarks,
              {
                surahNumber: surah.number,
                surahName: surah.name,
                ayahNumber: ayah.numberInSurah
              }
            ];

        saveBookmarks(updated);
        renderBookmarks();
        updateBookmarkButtons();
      });

      paragraph.append(text, numberSpan, bookmarkButton);
      verses.appendChild(paragraph);
    });

    // حفظ آخر آية ظاهرة أثناء التمرير
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length && currentSurah === surah) {
          const ayahNumber = Number(
            visible[0].target.dataset.ayahNumber
          );
          const ayah = surah.ayahs.find(
            item => item.numberInSurah === ayahNumber
          );

          if (ayah) saveLastReading(surah, ayah);
        }
      }, { threshold: [0.15, 0.4, 0.7] });

      verses.querySelectorAll(".verse").forEach(verse => {
        observer.observe(verse);
      });
    }

    updateBookmarkButtons();
    renderBookmarks();

    if (targetAyah) {
      const target = verses.querySelector(
        `[data-ayah-number="${targetAyah}"]`
      );

      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

  } catch (error) {
    verses.textContent = "تعذر تحميل الآيات. حاول مرة أخرى.";
  }
}

verses.addEventListener("click", event => {
  if (event.target.closest(".bookmark-verse-button")) return;

  const paragraph = event.target.closest(".verse");
  if (!paragraph || !currentSurah) return;

  const ayahNumber = Number(paragraph.dataset.ayahNumber);
  const ayah = currentSurah.ayahs.find(
    item => item.numberInSurah === ayahNumber
  );

  if (ayah) {
    saveLastReading(currentSurah, ayah);
  }
});

if (continueReadingButton) {
  continueReadingButton.addEventListener("click", () => {
    const lastReading = getLastReading();

    if (!lastReading) {
      alert("لم يتم حفظ موضع قراءة سابق حتى الآن.");
      return;
    }

    openSurah(lastReading.surahNumber, lastReading.ayahNumber);
  });
}

backButton.addEventListener("click", () => {
  reader.hidden = true;
  if (bookmarkPanel) bookmarkPanel.hidden = false;
  surahSection.hidden = false;
  if (homePageLinks) homePageLinks.hidden = false;
  document.getElementById("hero").hidden = false;
  currentSurah = null;
  window.scrollTo(0, 0);
});

searchInput.addEventListener("input", () => {
  const query = normalizeArabic(searchInput.value);

  const filtered = allSurahs.filter(surah =>
    normalizeArabic(surah.name).includes(query) ||
    String(surah.number).includes(query)
  );

  renderSurahs(filtered);
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  renderSurahs(allSurahs);
  searchInput.focus();
});

renderBookmarks();
loadSurahs();
