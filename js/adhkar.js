const adhkarData = [
  {
    category: "أذكار الصباح",
    items: [
      {
        text: "أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        count: 1,
        source: "صحيح مسلم"
      },
      {
        text: "اللهم بك أصبحنا، وبك أمسينا، وبك نحيا، وبك نموت، وإليك النشور.",
        count: 1,
        source: "سنن أبي داود والترمذي"
      },
      {
        text: "رضيت بالله رباً، وبالإسلام ديناً، وبمحمد ﷺ نبياً.",
        count: 3,
        source: "سنن أبي داود والترمذي"
      }
    ]
  },
  {
    category: "أذكار المساء",
    items: [
      {
        text: "أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        count: 1,
        source: "صحيح مسلم"
      },
      {
        text: "اللهم بك أمسينا، وبك أصبحنا، وبك نحيا، وبك نموت، وإليك المصير.",
        count: 1,
        source: "سنن أبي داود والترمذي"
      },
      {
        text: "رضيت بالله رباً، وبالإسلام ديناً، وبمحمد ﷺ نبياً.",
        count: 3,
        source: "سنن أبي داود والترمذي"
      }
    ]
  },
  {
    category: "أذكار بعد الصلاة",
    items: [
      {
        text: "سبحان الله",
        count: 33,
        source: "صحيح مسلم"
      },
      {
        text: "الحمد لله",
        count: 33,
        source: "صحيح مسلم"
      },
      {
        text: "الله أكبر",
        count: 33,
        source: "صحيح مسلم"
      },
      {
        text: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        count: 1,
        source: "صحيح مسلم"
      }
    ]
  },
  {
    category: "أذكار النوم",
    items: [
      {
        text: "باسمك اللهم أموت وأحيا.",
        count: 1,
        source: "صحيح البخاري"
      },
      {
        text: "اللهم قني عذابك يوم تبعث عبادك.",
        count: 3,
        source: "سنن أبي داود"
      }
    ]
  },
  {
    category: "أذكار الاستيقاظ",
    items: [
      {
        text: "الحمد لله الذي أحيانا بعدما أماتنا وإليه النشور.",
        count: 1,
        source: "صحيح البخاري"
      }
    ]
  },
  {
    category: "أذكار متنوعة",
    items: [
      {
        text: "أستغفر الله وأتوب إليه.",
        count: 100,
        source: "صحيح البخاري"
      },
      {
        text: "سبحان الله وبحمده.",
        count: 100,
        source: "صحيح البخاري ومسلم"
      }
    ]
  }
];

const categoriesContainer = document.getElementById("adhkarCategories");
const adhkarList = document.getElementById("adhkarList");

let currentCategory = 0;
let counters = {};

function renderCategories() {
  categoriesContainer.innerHTML = "";

  adhkarData.forEach((category, index) => {
    const button = document.createElement("button");
    button.className = "adhkar-category";
    button.textContent = category.category;

    if (index === currentCategory) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      currentCategory = index;
      renderCategories();
      renderAdhkar();
    });

    categoriesContainer.appendChild(button);
  });
}

function renderAdhkar() {
  adhkarList.innerHTML = "";

  const items = adhkarData[currentCategory].items;

  items.forEach((item, index) => {
    const key = currentCategory + "-" + index;

    if (counters[key] === undefined) {
      counters[key] = 0;
    }

    const card = document.createElement("div");
    card.className = "adhkar-card";

    const text = document.createElement("p");
    text.className = "adhkar-text";
    text.textContent = item.text;

    const source = document.createElement("small");
    source.className = "adhkar-source";
    source.textContent = "المصدر: " + item.source;

    const target = document.createElement("p");
    target.className = "adhkar-target";
    target.textContent = "عدد التكرار المطلوب: " + item.count;

    const counter = document.createElement("p");
    counter.className = "adhkar-counter";
    counter.textContent = counters[key] + " / " + item.count;

    const progress = document.createElement("div");
    progress.className = "adhkar-progress";

    const fill = document.createElement("div");
    fill.className = "adhkar-progress-fill";

    function updateCounter() {
      counter.textContent = counters[key] + " / " + item.count;
      fill.style.width =
        Math.min(counters[key] / item.count * 100, 100) + "%";

      if (counters[key] >= item.count) {
        counter.classList.add("completed");
      } else {
        counter.classList.remove("completed");
      }
    }

    const countButton = document.createElement("button");
    countButton.className = "adhkar-count-button";
    countButton.textContent = "📿 اضغط للتسبيح";

    countButton.addEventListener("click", () => {
      if (counters[key] < item.count) {
        counters[key]++;
        updateCounter();
      }
    });

    const resetButton = document.createElement("button");
    resetButton.className = "adhkar-reset";
    resetButton.textContent = "إعادة العداد";

    resetButton.addEventListener("click", () => {
      counters[key] = 0;
      updateCounter();
    });

    progress.appendChild(fill);

    card.append(
      text,
      source,
      target,
      counter,
      progress,
      countButton,
      resetButton
    );

    adhkarList.appendChild(card);
    updateCounter();
  });
}

renderCategories();
renderAdhkar();
