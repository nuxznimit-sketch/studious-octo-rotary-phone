const activities = [
  {
    id: "sila-day",
    category: "ceremony",
    categoryLabel: "ពិធីបុណ្យ",
    title: "សីល និងសមាធិពេលព្រឹក",
    date: "2027-01-03",
    time: "៦:០០ ព្រឹក",
    location: "ក្នុងបរិវេណវត្ត",
    description: "ជួបជុំសូត្រមន្ត រក្សាសីល និងអង្គុយសមាធិ ដើម្បីចាប់ផ្តើមថ្ងៃថ្មីដោយចិត្តស្ងប់។",
  },
  {
    id: "community-cleanup",
    category: "community",
    categoryLabel: "សហគមន៍",
    title: "សម្អាតបរិវេណវត្តរួមគ្នា",
    date: "2027-01-10",
    time: "៧:០០ ព្រឹក",
    location: "ជួបជុំមុខសាលាឆាន់",
    description: "សកម្មភាពស្ម័គ្រចិត្តសម្រាប់ពុទ្ធបរិស័ទ និងសមាជិកសហគមន៍ ដើម្បីថែរក្សាអនាម័យ និងសោភ័ណភាពទីវត្ត។",
  },
  {
    id: "dhamma-talk",
    category: "dhamma",
    categoryLabel: "ធម៌ទេសនា",
    title: "ស្តាប់ធម៌ និងចែករំលែកព្រះធម៌",
    date: "2027-01-17",
    time: "៤:០០ រសៀល",
    location: "សាលាធម្មសភា",
    description: "ស្តាប់ការបង្រៀនធម៌ និងជួបសំណេះសំណាលអំពីការអនុវត្តមេត្តា និងសតិ ក្នុងជីវិតប្រចាំថ្ងៃ។",
  },
  {
    id: "sangha-offering",
    category: "ceremony",
    categoryLabel: "ពិធីបុណ្យ",
    title: "ពិធីប្រគេនចង្ហាន់ព្រះសង្ឃ",
    date: "2027-01-24",
    time: "៦:៣០ ព្រឹក",
    location: "សាលាឆាន់",
    description: "ពុទ្ធបរិស័ទជួបជុំប្រគេនចង្ហាន់ និងឧទ្ទិសកុសលផលបុណ្យជូនដល់ញាតិការដែលបានចែកឋាន។",
  },
  {
    id: "youth-reading",
    category: "community",
    categoryLabel: "សហគមន៍",
    title: "ពេលវេលាអាន និងរៀនជាមួយកុមារ",
    date: "2027-01-31",
    time: "៩:០០ ព្រឹក",
    location: "ទីធ្លាវត្ត",
    description: "ជួបជុំកុមារក្នុងសហគមន៍ ដើម្បីអានសៀវភៅ ចែករំលែកចំណេះដឹង និងបណ្តុះទឹកចិត្តសប្បុរស។",
  },
  {
    id: "mindful-evening",
    category: "dhamma",
    categoryLabel: "ធម៌ទេសនា",
    title: "សមាធិ និងបួងសួងពេលល្ងាច",
    date: "2027-02-07",
    time: "៥:៣០ ល្ងាច",
    location: "ព្រះវិហារ",
    description: "សមាធិដោយសតិ និងសូត្រធម៌ជុំគ្នា ដើម្បីឧទ្ទិសកុសល និងបង្កើនសេចក្តីស្ងប់ក្នុងចិត្ត។",
  },
];

const pages = ["home", "activities", "temple"];
const pagesById = Object.fromEntries(pages.map((page) => [`${page}-page`, page]));
const dialog = document.querySelector("#event-dialog");
const toast = document.querySelector("#toast");
let selectedActivity = null;
let toastTimeout;

function formatDate(dateString) {
  return new Intl.DateTimeFormat("km-KH", { day: "numeric", month: "short" }).format(new Date(`${dateString}T12:00:00`));
}

function eventCard(activity) {
  const date = new Date(`${activity.date}T12:00:00`);
  const day = new Intl.DateTimeFormat("km-KH", { day: "numeric" }).format(date);
  const month = new Intl.DateTimeFormat("km-KH", { month: "short" }).format(date);
  return `
    <article class="event-card" tabindex="0" role="button" data-event="${activity.id}" aria-label="មើលព័ត៌មាន ${activity.title}">
      <div class="event-card-top">
        <span class="event-type">${activity.categoryLabel}</span>
        <span class="event-calendar"><strong>${day}</strong><small>${month}</small></span>
      </div>
      <div class="event-body">
        <h3>${activity.title}</h3>
        <p>${activity.description}</p>
        <div class="event-meta"><span><i class="meta-dot"></i>${activity.time}</span><span>${activity.location}</span></div>
      </div>
    </article>`;
}

function renderActivities(filter = "all") {
  const filtered = filter === "all" ? activities : activities.filter((activity) => activity.category === filter);
  document.querySelector("#all-events").innerHTML = filtered.map(eventCard).join("");
  document.querySelector("#home-events").innerHTML = activities.slice(0, 3).map(eventCard).join("");
}

function navigate(page) {
  if (!pages.includes(page)) return;
  document.querySelectorAll(".page").forEach((section) => {
    const active = pagesById[section.id] === page;
    section.classList.toggle("active", active);
    section.hidden = !active;
  });
  document.querySelectorAll(".nav-item").forEach((button) => {
    const active = button.dataset.page === page;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  history.replaceState(null, "", `#${page}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showActivity(id) {
  selectedActivity = activities.find((activity) => activity.id === id);
  if (!selectedActivity) return;
  document.querySelector("#dialog-date").textContent = formatDate(selectedActivity.date);
  document.querySelector("#dialog-category").textContent = selectedActivity.categoryLabel;
  document.querySelector("#dialog-title").textContent = selectedActivity.title;
  document.querySelector("#dialog-description").textContent = selectedActivity.description;
  document.querySelector("#dialog-meta").innerHTML = `<span>◷ ${selectedActivity.time}</span><span>⌖ ${selectedActivity.location}</span>`;
  const joined = getJoined().includes(id);
  const joinButton = document.querySelector("#join-button");
  joinButton.disabled = joined;
  joinButton.textContent = joined ? "បានរក្សាទុកការចូលរួម" : "ចូលរួមសកម្មភាពនេះ";
  dialog.showModal();
}

function getJoined() {
  try {
    const saved = JSON.parse(localStorage.getItem("wat-phum-thmey-joined") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 2800);
}

document.querySelector("#today-date").textContent = new Intl.DateTimeFormat("km-KH", {
  weekday: "long",
  day: "numeric",
  month: "long",
}).format(new Date());
renderActivities();

document.addEventListener("click", (event) => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) navigate(pageButton.dataset.page);

  const card = event.target.closest("[data-event]");
  if (card) showActivity(card.dataset.event);

  const filter = event.target.closest("[data-filter]");
  if (filter) {
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip === filter));
    renderActivities(filter.dataset.filter);
  }
});

document.addEventListener("keydown", (event) => {
  const card = event.target.closest("[data-event]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    showActivity(card.dataset.event);
  }
});

document.querySelector("[data-close-dialog]").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector("#join-button").addEventListener("click", () => {
  if (!selectedActivity) return;
  const joined = new Set(getJoined());
  joined.add(selectedActivity.id);
  try {
    localStorage.setItem("wat-phum-thmey-joined", JSON.stringify([...joined]));
  } catch {
    showToast("មិនអាចរក្សាទុកការចូលរួមនៅលើឧបករណ៍នេះបានទេ។");
    return;
  }
  document.querySelector("#join-button").disabled = true;
  document.querySelector("#join-button").textContent = "បានរក្សាទុកការចូលរួម";
  showToast("បានរក្សាទុកក្នុងឧបករណ៍នេះ។ សូមបញ្ជាក់កាលវិភាគជាមួយវត្ត។");
});
document.querySelector("#notice-button").addEventListener("click", () => {
  showToast("ព័ត៌មានថ្មីៗ និងការជូនដំណឹងពីវត្ត នឹងបង្ហាញនៅទីនេះ។");
});

const installButton = document.querySelector("#install-button");
let installPrompt;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener("click", async () => {
  if (!installPrompt) {
    showToast("ចុច Share នៅលើ Safari រួចជ្រើស Add to Home Screen។");
    return;
  }
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});
window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
  showToast("បានដំឡើងកម្មវិធីដោយជោគជ័យ។");
});

const initialPage = location.hash.slice(1);
if (pages.includes(initialPage) && initialPage !== "home") navigate(initialPage);
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}
