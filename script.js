const areas = [
  "Hyderabad",
  "Vijayawada",
  "Visakhapatnam",
  "Machilipatnam",
  "Kondangi",
  "Kalidindhi",
  "Rajahmundry",
  "Kakinada",
  "Karnataka",
  "Chennai",
  "USA",
  "Canada",
  "Australia",
  "UK",
  "Others",
];

const boardRoles = [
  "President",
  "Vice President",
  "Secretary",
  "Joint Secretary",
  "Treasurer",
  "Education & scholarships",
  "Community welfare",
  "Area representative",
  "Board member",
  "Board member",
  "Board member",
  "Board member",
  "Board member",
  "Board member",
  "Board member",
  "Board member",
];

const areaGrid = document.querySelector("#area-grid");
const boardGrid = document.querySelector("#board-grid");

for (const area of areas) {
  const card = document.createElement("div");
  card.className = "area-card";

  const name = document.createElement("span");
  name.textContent = area;
  const placeholder = document.createElement("span");
  placeholder.setAttribute("aria-label", "Google Sheet link to be added in Phase 2");
  placeholder.textContent = "↗";

  card.append(name, placeholder);
  areaGrid.append(card);
}

for (const role of boardRoles) {
  const card = document.createElement("article");
  card.className = "board-card";

  const initial = document.createElement("span");
  initial.className = "board-initial";
  initial.setAttribute("aria-hidden", "true");
  initial.textContent = "A";

  const name = document.createElement("h3");
  name.textContent = "[Name to be added]";
  const title = document.createElement("p");
  title.textContent = role;
  const phone = document.createElement("p");
  phone.className = "board-contact";
  phone.textContent = "[Contact number to be added]";

  card.append(initial, name, title, phone);
  boardGrid.append(card);
}

document.querySelector("#current-year").textContent = new Date().getFullYear();

const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const themeLabel = themeToggle.querySelector(".theme-label");
const setNightMode = (enabled) => {
  document.documentElement.dataset.theme = enabled ? "night" : "day";
  themeToggle.setAttribute("aria-pressed", String(enabled));
  themeToggle.setAttribute("aria-label", `Switch to ${enabled ? "day" : "night"} mode`);
  themeIcon.textContent = enabled ? "☀" : "☾";
  themeLabel.textContent = enabled ? "Day mode" : "Night mode";
  localStorage.setItem("adivelama-theme", enabled ? "night" : "day");
};

const savedTheme = localStorage.getItem("adivelama-theme");
setNightMode(savedTheme === "night");
themeToggle.addEventListener("click", () => {
  setNightMode(themeToggle.getAttribute("aria-pressed") !== "true");
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});
