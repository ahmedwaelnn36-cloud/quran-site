const API = "https://api.aladhan.com/v1";
const CITY = "Cairo";
const COUNTRY = "Egypt";
const METHOD = 3;
const TIMEZONE = "Africa/Cairo";

const prayerNames = {
  Fajr: "الفجر",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء"
};

let prayerDays = [];
let prayerMoments = [];
let loading = false;

const $ = id => document.getElementById(id);

function cairoParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  }).formatToParts(date);

  return Object.fromEntries(
    parts.map(part => [part.type, Number(part.value)])
  );
}

function dateString(parts) {
  return `${String(parts.day).padStart(2, "0")}-${String(parts.month).padStart(2, "0")}-${parts.year}`;
}

function addDays(parts, amount) {
  const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day + amount));
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate()
  };
}

function cairoTimeToTimestamp(date, time) {
  const match = time.match(/(\d{1,2}):(\d{2})/);

  if (!match) return NaN;

  const hour = Number(match[1]);
  const minute = Number(match[2]);

  const utcGuess = Date.UTC(
    date.year, date.month - 1, date.day, hour, minute
  );

  const formatted = cairoParts(new Date(utcGuess));

  const cairoAsUTC = Date.UTC(
    formatted.year,
    formatted.month - 1,
    formatted.day,
    formatted.hour,
    formatted.minute,
    formatted.second
  );

  const offset = cairoAsUTC - utcGuess;

  return utcGuess - offset;
}

function cleanTime(time) {
  return time.split(" ")[0].trim();
}

async function fetchPrayerDay(date) {
  const url = `${API}/timingsByCity/${dateString(date)}?city=${CITY}&country=${COUNTRY}&method=${METHOD}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("تعذر الاتصال بخدمة مواقيت الصلاة");
  }

  const result = await response.json();

  if (result.code !== 200 || !result.data) {
    throw new Error("لم تصل بيانات المواقيت بشكل صحيح");
  }

  return result.data;
}

function displayDate(data) {
  const gregorian = data.date.gregorian;
  const hijri = data.date.hijri;

  $("gregorianDate").textContent = gregorian.date;
  $("hijriDate").textContent =
    `${hijri.day} ${hijri.month.ar} ${hijri.year} هـ`;
}

function buildPrayerMoments() {
  prayerMoments = [];

  prayerDays.forEach(day => {
    const timings = day.timings;

    Object.keys(prayerNames).forEach(key => {
      const time = cleanTime(timings[key]);
      const timestamp = cairoTimeToTimestamp(day.dateParts, time);

      if (Number.isFinite(timestamp)) {
        prayerMoments.push({
          key,
          name: prayerNames[key],
          time,
          timestamp,
          date: dateString(day.dateParts)
        });
      }
    });
  });

  prayerMoments.sort((a, b) => a.timestamp - b.timestamp);
}

function displayToday() {
  const today = dateString(cairoParts());
  const day = prayerDays.find(item =>
    dateString(item.dateParts) === today
  );

  if (!day) return;

  Object.keys(prayerNames).forEach(key => {
    $( `time-${key}` ).textContent = cleanTime(day.timings[key]);
  });

  displayDate(day);
}

function getNextPrayer() {
  const now = Date.now();
  return prayerMoments.find(prayer => prayer.timestamp > now);
}

function updateCountdown() {
  const next = getNextPrayer();

  if (!next) {
    $("nextPrayerName").textContent = "جاري تحديث المواقيت";
    return;
  }

  $("nextPrayerName").textContent = next.name;
  $("nextPrayerTime").textContent = next.time;

  Object.keys(prayerNames).forEach(key => {
    $(`row-${key}`).classList.toggle(
      "active",
      key === next.key
    );
  });

  const remaining = Math.max(0, next.timestamp - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  $("countdown").textContent = [
    hours, minutes, seconds
  ].map(value => String(value).padStart(2, "0")).join(":");
}

function checkPrayerNotifications() {
  if (!("Notification" in window) ||
      Notification.permission !== "granted") return;

  const now = Date.now();

  prayerMoments.forEach(prayer => {
    if (now >= prayer.timestamp &&
        now < prayer.timestamp + 60000) {

      const notificationKey =
        `prayer-${prayer.date}-${prayer.key}`;

      if (sessionStorage.getItem(notificationKey)) return;

      new Notification("حان الآن موعد صلاة " + prayer.name, {
        body: "حي على الصلاة، حي على الفلاح 🕌"
      });

      sessionStorage.setItem(notificationKey, "1");
    }
  });
}

async function loadPrayerTimes() {
  if (loading) return;

  loading = true;
  $("loadingMessage").textContent = "جاري تحميل مواقيت الصلاة...";

  try {
    const today = cairoParts();
    const tomorrow = addDays(today, 1);

    const [todayData, tomorrowData] = await Promise.all([
      fetchPrayerDay(today),
      fetchPrayerDay(tomorrow)
    ]);

    prayerDays = [
      { ...todayData, dateParts: today },
      { ...tomorrowData, dateParts: tomorrow }
    ];

    displayToday();
    buildPrayerMoments();
    updateCountdown();

    $("loadingMessage").textContent =
      "تم تحديث مواقيت الصلاة بنجاح ✓";

  } catch (error) {
    console.error(error);
    $("loadingMessage").textContent =
      "تعذر تحميل المواقيت. تأكد من اتصال الإنترنت وحاول مرة أخرى.";
  } finally {
    loading = false;
  }
}

$("refreshButton").addEventListener("click", loadPrayerTimes);

$("notificationButton").addEventListener("click", async () => {
  if (!("Notification" in window)) {
    $("notificationStatus").textContent =
      "متصفحك لا يدعم الإشعارات.";
    return;
  }

  if (!window.isSecureContext) {
    $("notificationStatus").textContent =
      "افتح الموقع عبر HTTPS لتفعيل الإشعارات.";
    return;
  }

  const permission = await Notification.requestPermission();

  if (permission === "granted") {
    $("notificationStatus").textContent =
      "تم تفعيل التنبيهات بنجاح ✓";
  } else {
    $("notificationStatus").textContent =
      "لم يتم السماح بالإشعارات.";
  }
});

loadPrayerTimes();

setInterval(() => {
  if (prayerDays.length) {
    updateCountdown();
    checkPrayerNotifications();
  }
}, 1000);

setInterval(() => {
  const today = dateString(cairoParts());
  const loadedToday = prayerDays.length
    ? dateString(prayerDays[0].dateParts)
    : "";

  if (today !== loadedToday) {
    loadPrayerTimes();
  }
}, 60000);
