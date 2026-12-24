// Lucide and Feather icon paths are covered by lucide-LICENSE.txt.
// Shared by every page: language, icons, header, footer and appearance.
const en = new URLSearchParams(location.search).get("lang") === "en",
  t = (a, b) => (en ? b : a);
document.documentElement.lang = en ? "en" : "de";
const paths = {
  system: "M2 4h20v13H2zM8 21h8m-4-4v4",
  dark: "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
  light:
    "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1",
  play: "M6 4L20 12 6 20Z",
  globe:
    "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2",
  copy: "M9 9h12v12H9zM5 15H3V3h12v2",
  next: "M5 12h14m-6-6 6 6-6 6",
  plus: "M12 4v16M4 12h16",
  check: "M4 12l5 5L20 6",
  menu: "M3 8h18M3 16h18",
  laptop: "M4 5h16v12H4zM1 20h22",
  server: "M2 3h20v7H2zM2 14h20v7H2zM6 6.5h1M6 17.5h1",
};
const icon = (k) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="${k === "play" ? "currentColor" : "none"}"><path d="${paths[k]}"/></svg>`;
const local = location.protocol === "file:",
  // On Cloudflare the pages have no ".html" and the start page is "./". Opened as files, they need their names.
  url = (page, hash = "") =>
    (page === "index" ? (local ? "index.html" : "./") : page + (local ? ".html" : "")) +
    (en ? "?lang=en" : "") +
    (hash && "#" + hash),
  page = document.documentElement.dataset.page || "index",
  start = (id) => (page === "index" ? "#" + id : url("index", id));
// The public repository. The Server image is public (tag latest), but there are no numbered releases and no Desktop downloads yet.
const REPO = "https://github.com/loge-media/loge";
const logo = '<img src="icon.svg" alt="">Loge',
  guides = t("Anleitung", "Guide"),
  avail = t("Verfügbarkeit", "Availability"),
  brand = `<a class="brand" href="${page === "index" ? "#" : url("index")}">${logo}</a>`,
  nav = [
    [start("player"), "Player"],
    [start("editions"), t("Editionen", "Editions")],
    [url("guide-desktop"), guides, page.startsWith("guide")],
    [url("faq"), "FAQ", page === "faq"],
  ];
const header = `<header><div class="bar">${brand}<nav>${nav.map(([href, l, on]) => `<a href="${href}"${on ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav><div class="tools"><label class="theme"><span></span><select id="theme" aria-label="${t("Darstellung", "Appearance")}"><option value="system">System</option><option value="light">${t("Hell", "Light")}</option><option value="dark">${t("Dunkel", "Dark")}</option></select></label><a id="lang" href="?lang=${en ? "de" : "en"}" aria-label="${en ? "Deutsch" : "English"}">${icon("globe")}${en ? "DE" : "EN"}</a><a class="pill" href="${start("status")}">${avail}</a><button id="menu" aria-label="${t("Menü", "Menu")}" aria-expanded="false">${icon("menu")}</button></div></div></header>`,
  footer = `<footer>${brand}<span class="links"><a href="${url("guide-desktop")}">Loge Desktop</a><a href="${url("guide-server")}">Loge Server</a><a href="${url("faq")}">FAQ</a><a href="${REPO}">GitHub</a></span><span>AGPL-3.0</span></footer>`;
const $ = (s) => document.querySelector(s),
  all = (s) => document.querySelectorAll(s);
/** After the page is in place: menu, language and appearance. */
function wire() {
  $("#menu").onclick = () =>
    $("#menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
  $("header").addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      $("nav").classList.remove("open");
      $("#menu").setAttribute("aria-expanded", "false");
    }
  });
  $("#lang").onclick = (e) => {
    e.preventDefault();
    location.href = $("#lang").href + location.hash;
  };
  const theme = $("#theme");
  theme.value = document.documentElement.style.colorScheme || "system";
  function applyTheme() {
    const choice = theme.value;
    document.documentElement.style.colorScheme =
      choice === "system" ? "" : choice;
    $(".theme span").innerHTML = icon(choice);
    $(".theme").title = theme.selectedOptions[0].text;
  }
  applyTheme();
  theme.onchange = () => {
    applyTheme();
    try {
      localStorage.setItem("loge.theme", theme.value);
    } catch {}
  };
}
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem("loge." + key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem("loge." + key, JSON.stringify(value));
  } catch {}
}
