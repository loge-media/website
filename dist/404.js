// The page for wrong addresses
document.title = t("Seite nicht gefunden", "Page not found") + " — Loge";
// One row in a cinema, with the light on the free seat in the middle
const seat = (x, c) =>
  `<g class="${c}"><rect x="${x + 7}" y="104" width="58" height="62" rx="15"/><rect x="${x}" y="136" width="14" height="46" rx="7"/><rect x="${x + 58}" y="136" width="14" height="46" rx="7"/><rect x="${x + 11}" y="150" width="50" height="30" rx="9"/></g>`;
document.querySelector("#site").innerHTML = `${header}
<main class="lost"><svg class="seats" viewBox="0 0 620 190" aria-hidden="true"><defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb35c" stop-opacity="0"/><stop offset=".4" stop-color="#ffb35c" stop-opacity=".5"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></linearGradient></defs><path class="beam" d="M296 0h28l62 186H234z"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => seat(10 + i * 88, i === 3 ? "free" : "seat")).join("")}</svg>
<h1>${t("Dieser Platz ist leer.", "This seat is empty.")}</h1>
<p>${t("Die Seite gibt es nicht, oder sie hat eine neue Adresse.", "This page does not exist, or it has a new address.")}</p>
<div class="actions"><a class="pill" href="${url("index")}">${t("Zur Startseite", "Go to the start page")}</a><a class="pill light" href="${url("guide-server")}">${guides}</a><a class="pill light" href="${url("faq")}">FAQ</a></div></main>
${footer}`;
// Stay at this address when the language changes
$("#lang").href = location.pathname + $("#lang").getAttribute("href");
wire();
