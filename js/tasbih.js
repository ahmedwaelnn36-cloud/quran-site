const counterElement = document.getElementById("counter");
const tasbihButton = document.getElementById("tasbihButton");
const resetButton = document.getElementById("resetButton");
const undoButton = document.getElementById("undoButton");
const dhikrSelect = document.getElementById("dhikrSelect");
const message = document.getElementById("message");

let count = Number(localStorage.getItem("tasbihCount")) || 0;
let history = [];

function updateCounter() {
  counterElement.textContent = count;
  localStorage.setItem("tasbihCount", count);
}

tasbihButton.addEventListener("click", () => {
  history.push(count);
  count++;
  updateCounter();

  if (navigator.vibrate) {
    navigator.vibrate(25);
  }

  message.textContent = "تقبّل الله ذكرك 🤍";
});

resetButton.addEventListener("click", () => {
  if (count === 0) return;

  if (confirm("هل تريد تصفير عداد التسبيح؟")) {
    history.push(count);
    count = 0;
    updateCounter();
    message.textContent = "بدأنا عدادًا جديدًا 🌙";
  }
});

undoButton.addEventListener("click", () => {
  if (history.length === 0) return;

  count = history.pop();
  updateCounter();
  message.textContent = "تم التراجع عن آخر عملية";
});

dhikrSelect.addEventListener("change", () => {
  message.textContent = "الذكر المختار: " + dhikrSelect.value;
});

updateCounter();
