document.title = t("Loge — Dein eigenes Kino", "Loge — Your own cinema");
const setup = [
  [
    t("Starte die Desktop-App", "Launch the desktop app"),
    t(
      `Einen Download gibt es noch nicht. Wer mag, <a href="${DOCS}desktop.md#packaging">baut das Paket selbst</a>, für Macs mit Apple Silicon, Windows x64 oder Linux x64. Auf Mac und Windows hat Loge ein eigenes Fenster, unter Linux öffnet sich der Browser.`,
      `There is no download yet. If you like, <a href="${DOCS}desktop.md#packaging">build the package yourself</a> for an Apple Silicon Mac, Windows x64 or Linux x64. On Mac and Windows, Loge has its own window. On Linux it opens in your browser.`,
    ),
  ],
  [
    t("Verbinde deine Dienste", "Connect your services"),
    t(
      "Gib im Assistenten den Schlüssel deines Debrid-Kontos ein und wähle deine eigenen Quellen. Ohne ein bezahltes Debrid-Konto lässt sich fast nichts streamen.",
      "In the wizard, enter the key from your debrid account and select your own sources. Without a paid debrid account, almost nothing will stream.",
    ),
  ],
  [
    t("Teste die Wiedergabe", "Test playback"),
    t(
      "Übernimm die Einstellungen und wechsle zum Loge-Player. Wähle einen Titel und prüfe Bild und Ton.",
      "Apply your settings and switch to the Loge player. Pick a title and check the picture and sound.",
    ),
  ],
];
const server = [
  [
    t("Starte den Container", "Start the container"),
    t(
      `Das Docker-Image ist öffentlich. Die Compose-Datei dafür kopierst du aus der <a href="${url("guide-server", "container")}">Server-Anleitung</a>. Du brauchst einen Rechner mit Intel- oder AMD-Prozessor, empfohlen ist Docker 28 oder neuer.`,
      `The Docker image is public. Copy the Compose file for it from the <a href="${url("guide-server", "container")}">Server guide</a>. You need a computer with an Intel or AMD processor, and Docker 28 or later is recommended.`,
    ),
  ],
  [
    t("Öffne das Panel", "Open the panel"),
    t(
      "Rufe http://<host>:8080 auf. Gib den einmaligen Einrichtungscode aus dem Log ein und lege dein Konto an.",
      "Visit http://<host>:8080. Enter the one-time setup token from the log and create your account.",
    ),
  ],
  [
    t("Richte dein Heimkino ein", "Set up your home cinema"),
    t(
      "Wähle Speicher, Netzwerkzugriff und Dienste. Wir empfehlen ein bezahltes Debrid-Konto. Ohne lädt Loge herunter, statt zu streamen. Übernimm die Einstellungen und teste die Wiedergabe mit deinen eigenen Medien.",
      "Choose storage, network access and services. We recommend a paid debrid account. Without one, Loge downloads instead of streaming. Apply your settings and test playback with your media.",
    ),
  ],
];
const demo = t("Demo starten", "Play demo");
document.querySelector("#site").innerHTML = `${header}
<main><div class="intro"><h1>${t("Dein eigenes Kino.", "Your own cinema.")}</h1><p>${t("Filme und Serien an einem Ort. Auf deinem Rechner oder im ganzen Heimnetz.", "Films and series in one place. On your computer or across your home network.")}</p>
<div class="actions"><button class="pill" data-demo>${icon("play")}${demo}</button><a class="pill light" href="#editions">${t("Editionen vergleichen", "Compare editions")}</a></div></div>
<div id="player"><div class="lid"><div class="screen"></div></div><div class="base"></div></div>
<div class="note">${t("Der Loge-Player zum Ausprobieren, mit fiktiven Titeln. Bei Loge Server ist er noch eine Vorschau und in einer neuen Installation schon eingeschaltet.", "The Loge player to try out, with fictional titles. In Loge Server it is still a preview, and a new installation has it switched on.")}</div>
<section class="story"><div><h2>${t("Vom Schreibtisch aufs Sofa.", "From desk to sofa.")}</h2><p>${t("Mit Loge Server stöberst du am Laptop durch deine Sammlung und öffnest dieselbe Bibliothek abends über eine Jellyfin-App am Fernseher.", "With Loge Server, browse your collection on your laptop, then open the same library on your TV through a Jellyfin app in the evening.")}</p></div><div class="tv"><strong>NEON RAIN</strong></div></section>
<section id="editions"><h2>${t("Wo schaust du?", "Where do you watch?")}</h2><div class="cols">${[1, 0].map((i) => `<article>${icon(i ? "server" : "laptop")}<h3>Loge ${i ? "Server" : `Desktop <small>${t("Noch kein Download", "No download yet")}</small>`}</h3><p>${i ? t("Für mehrere Geräte im Heimnetz.", "For multiple devices at home.") : t("Für dich und deinen Rechner.", "For you and your computer.")}</p>${(i ? [t("Jellyfin-Apps für Fernseher, Handy und Tablet", "Jellyfin apps for TV, phone and tablet"), t("Loge-Player im Browser (Vorschau)", "Loge player in the browser (preview)"), t("Profile für den Haushalt", "Profiles for your household"), t("Lokale Ordner oder NAS", "Local folders or NAS"), t("Wünsche, Untertitel und Hörbücher als Extras", "Requests, subtitles and audiobooks as extras")] : [t("Eigenes Fenster auf Mac und Windows", "Its own window on Mac and Windows"), t("Streaming mit Jellyfin auf einem Gerät", "Streaming with Jellyfin on one device"), t("Ohne Docker", "No Docker required")]).map((a) => `<div>${icon("check")}${a}</div>`).join("")}<a class="pill" href="#setup" data-mode="${i}">${t("Einrichtung ansehen", "View setup")}</a></article>`).join("")}</div>
<p class="cost"><b>${t("Loge ist kostenlos, Streaming nicht.", "Loge is free, streaming is not.")}</b> ${t("Zum Streamen brauchst du ein Konto bei einem Debrid-Dienst. Das ist eine andere Firma, die Filme und Serien auf schnellen Servern bereithält und meist ein paar Euro im Monat kostet. Für das beste Erlebnis empfehlen wir so ein Konto in beiden Editionen, denn damit starten Filme in Sekunden. Loge Desktop braucht praktisch immer eines. Loge Server geht auch ohne und lädt dann herunter. Das dauert länger und braucht Speicherplatz.", "To stream, you need an account with a debrid service. That is another company that keeps films and series ready on fast servers, usually for a few euros a month. For the best results we recommend one with both editions, because films then start in seconds. Loge Desktop practically always needs one. Loge Server also works without one and downloads instead, which is slower and needs storage.")}</p>
<div id="status"><h3>${avail}</h3><p>${t("In Entwicklung · Server gibt es als Docker-Image, für Desktop gibt es noch keinen Download.", "In development · Server is available as a Docker image, Desktop has no download yet.")}</p>${[
  [t("Quellcode", "Source code"), `<a href="${REPO}">GitHub</a>`],
  ["Docker", `Server · <a href="${url("guide-server")}">${t("Öffentliches Image", "Public image")}</a>`],
  ["Linux x64", "Desktop · " + t("Prototyp", "Prototype")],
  ["macOS · Apple Silicon", "Desktop · " + t("Prototyp", "Prototype")],
  ["Windows x64", "Desktop · " + t("Prototyp", "Prototype")],
  ["Intel Mac", t("Kein Desktop-Paket", "No desktop package")],
]
  .map(([a, b]) => `<div class="row"><b>${a}</b><span>${b}</span></div>`)
  .join("")}</div></section>
<section id="setup"><div><h2>${t("Einrichtung", "Setup")}</h2><div class="switch"><button data-mode="1">Server</button><button data-mode="0">Desktop</button></div></div><div><ol></ol><a class="pill light" id="full"></a></div></section>
<section id="faq"><h2>FAQ</h2><div>${questions(faq.flatMap((g) => g.items).filter((x) => x.top))}<a class="pill light" href="${url("faq")}">${t("Alle Fragen ansehen", "See all questions")}</a></div></section></main>
${footer}`;
function mode(i) {
  all(".switch button").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.mode === i));
  $("ol").innerHTML = (i ? server : setup)
    .map(
      ([a, b]) =>
        `<li><b>${a}</b><p>${b.replace("<host>", "&lt;host&gt;")}</p></li>`,
    )
    .join("");
  $("#full").href = url(i ? "guide-server" : "guide-desktop");
  $("#full").textContent = i
    ? t("Ganze Server-Anleitung", "Full Server guide")
    : t("Ganze Desktop-Anleitung", "Full Desktop guide");
}
mode(1);
all("[data-mode]").forEach((b) => (b.onclick = () => mode(+b.dataset.mode)));
wire();
