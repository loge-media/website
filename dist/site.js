// Lucide and Feather icon paths are covered by lucide-LICENSE.txt.
// Shared by every page: language, icons, header, footer and appearance.
const asked = new URLSearchParams(location.search).get("lang"),
  // Without ?lang= the browser's language counts: German, or else English
  preferred = /^de\b/i.test(navigator.language) ? "de" : "en",
  // A page with a twin has one language, and its twin has the other
  twin = document.documentElement.dataset.twin,
  lang = twin ? document.documentElement.lang : asked === "de" || asked === "en" ? asked : preferred,
  en = lang === "en",
  t = (a, b) => (en ? b : a);
document.documentElement.lang = lang;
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
    (lang === preferred ? "" : "?lang=" + lang) +
    (hash && "#" + hash),
  page = document.documentElement.dataset.page || "index",
  start = (id) => (page === "index" ? "#" + id : url("index", id));
// The public repository. There is a test version and no finished release yet: the image tag latest is the newest build of
// master. Which test version, and where its Desktop packages are, is in release.js.
const REPO = "https://github.com/loge-media/loge",
  DOCS = REPO + "/blob/master/docs/",
  SITE = "https://github.com/loge-media/website",
  REPORT = REPO + "/security/advisories/new"; // private; the same address as in .well-known/security.txt
const logo = '<img src="icon.svg" alt="">Loge',
  guides = t("Anleitung", "Guide"),
  avail = t("Verfügbarkeit", "Availability"),
  brand = `<a class="brand" href="${page === "index" ? "#" : url("index")}">${logo}</a>`,
  nav = [
    [start("player"), "Player"],
    [start("editions"), t("Editionen", "Editions")],
    [url("guide-server"), guides, page.startsWith("guide")],
    [url("faq"), "FAQ", page === "faq"],
  ];
const header = `<header><div class="bar">${brand}<nav>${nav.map(([href, l, on]) => `<a href="${href}"${on ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav><div class="tools"><label class="theme"><span></span><select id="theme" aria-label="${t("Darstellung", "Appearance")}"><option value="system">System</option><option value="light">${t("Hell", "Light")}</option><option value="dark">${t("Dunkel", "Dark")}</option></select></label><a id="lang" href="${twin ? twin + (local ? ".html" : "") : "?lang=" + (en ? "de" : "en")}" hreflang="${en ? "de" : "en"}">${icon("globe")}${en ? "DE" : "EN"}<span class="sr" lang="${en ? "de" : "en"}">: ${en ? "Deutsch" : "English"}</span></a><a class="pill" href="${start("status")}">${avail}</a><button id="menu" aria-label="${t("Menü", "Menu")}" aria-expanded="false">${icon("menu")}</button></div></div></header>`,
  footer = `<footer>${brand}<span class="links"><a href="${url("guide-server")}">Loge Server</a><a href="${url("guide-desktop")}">Loge Desktop</a><a href="${url("faq")}">FAQ</a><a href="${url("faq", "contact")}">${t("Fehler oder Lücke melden", "Report a problem")}</a><a href="${REPO}">GitHub</a><a href="${url(t("hilfe", "support"))}">${t("Hilfe", "Support")}</a><a href="${url(t("impressum", "imprint"))}">${t("Impressum", "Imprint")}</a><a href="${url(t("datenschutz", "privacy"))}">${t("Datenschutz", "Privacy")}</a></span><a href="AGPL-3.0.txt">AGPL-3.0</a></footer>`;
const $ = (s) => document.querySelector(s),
  all = (s) => document.querySelectorAll(s);
/** After the page is in place: menu, language and appearance. */
function wire() {
  const menu = (open) => {
    $("nav").classList.toggle("open", open);
    $("#menu").setAttribute("aria-expanded", open);
  };
  const isOpen = () => $("nav").classList.contains("open");
  $("#menu").onclick = () => menu(!isOpen());
  // A choice, a tap beside the menu and Escape close it
  document.addEventListener("click", (e) => {
    if (isOpen() && !e.target.closest("#menu") && (e.target.closest("a") || !e.target.closest("nav"))) menu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !isOpen()) return;
    menu(false);
    $("#menu").focus();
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
