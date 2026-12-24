// Questions and answers: all of them on the FAQ page, the ones marked `top` also on the start page.
const faq = [
  {
    title: t("Kosten und Inhalte", "Cost and content"),
    items: [
      {
        id: "films",
        top: true,
        q: t("Welche Filme sind enthalten?", "Which films are included?"),
        a: t(
          "Loge liefert keine Filme oder Quellen mit. Du wählst eigene Medien und Dienste, für die du die nötigen Rechte hast. Alle Titel auf dieser Website sind erfunden.",
          "Loge includes no films or sources. Choose your own media and services you have permission to use. Every title on this website is fictional.",
        ),
      },
      {
        id: "free",
        top: true,
        q: t("Ist Loge kostenlos?", "Is Loge free?"),
        a: t(
          `Loge selbst ist kostenlos und Open Source (AGPL-3.0). Der Code ist <a href="${REPO}">öffentlich auf GitHub</a>, Loge Server gibt es als Docker-Image. Für Desktop gibt es noch keinen Download. Zum Streamen brauchst du zusätzlich ein Konto bei einem Debrid-Dienst. Das ist eine andere Firma, die Filme und Serien auf schnellen Servern bereithält, damit Loge sie von dort abspielen kann. Du bezahlst sie direkt, meist ein paar Euro im Monat. Ein Gratiskonto reicht nicht, Loge lehnt es ab.</p><p>Für das beste Erlebnis empfehlen wir ein Debrid-Konto. Loge Desktop streamt nur und braucht praktisch immer eines. Loge Server geht auch ohne: Es lädt Filme und Serien dann herunter, was länger dauert und Speicherplatz braucht. Dateien, die du schon hast, spielt es ebenfalls ab.`,
          `Loge itself is free and open source (AGPL-3.0). The code is <a href="${REPO}">public on GitHub</a>, and Loge Server is available as a Docker image. There is no download for Desktop yet. For streaming, you also need an account with a debrid service. That is another company, which keeps films and series ready on fast servers so Loge can play them from there. You pay it directly, usually a few euros a month. A free plan is not enough: Loge does not accept it.</p><p>For the best results we recommend a debrid account. Loge Desktop only streams, so it practically always needs one. Loge Server also works without one: it then downloads films and series, which is slower and needs storage. It also plays files you already have.`,
        ),
      },
      {
        id: "services",
        q: t("Welche Debrid-Dienste gehen?", "Which debrid services work?"),
        a: t(
          "Unterstützt werden AllDebrid, Debrid-Link, Premiumize, Real-Debrid und TorBox. Du brauchst ein bezahltes Konto und dessen API-Schlüssel. Das ist ein langes Passwort für Programme, das du in deinem Konto beim Dienst findest. Loge prüft den Schlüssel beim Einrichten und speichert ihn nur auf deinem Gerät.",
          "AllDebrid, Debrid-Link, Premiumize, Real-Debrid and TorBox are supported. You need a paid account and its API key, a long password for programs that you find in your account with the service. Loge checks the key during setup and stores it only on your own machine.",
        ),
      },
      {
        id: "without",
        q: t("Was ist ohne Debrid-Konto anders?", "What changes without a debrid account?"),
        a: t(
          "Loge Server lädt Filme und Serien dann per Torrent über deine eigene Internetleitung. Du wartest, bis ein Download fertig ist, und brauchst Platz auf der Festplatte. Beim Herunterladen gibst du die Daten auch an andere weiter. Prüfe deshalb, was bei dir erlaubt ist. In Loge Desktop läuft ohne Debrid-Konto fast nichts.",
          "Loge Server then downloads films and series as torrents over your own internet connection. You wait for a download to finish and need disk space. While downloading you also share the data with others, so check what is allowed where you live. In Loge Desktop, almost nothing plays without a debrid account.",
        ),
      },
    ],
  },
  {
    title: t("Geräte und Profile", "Devices and profiles"),
    items: [
      {
        id: "edition",
        q: t("Desktop oder Server?", "Desktop or Server?"),
        a: t(
          "Nimm Desktop, wenn du allein an einem Rechner schaust. Es ist schneller eingerichtet und braucht weder Docker noch Speicherplatz für Filme. Nimm Server, wenn du am Fernseher, auf dem Handy oder zu mehreren schauen willst. Dafür brauchst du ein Gerät, das immer läuft. Die beiden Editionen teilen keine Bibliothek.",
          "Pick Desktop if you watch alone on one computer. It is quicker to set up and needs neither Docker nor storage for films. Pick Server if you want to watch on a TV, on your phone or with others. It needs a machine that is always on. The two editions do not share a library.",
        ),
      },
      {
        id: "tv",
        top: true,
        q: t("Kann ich am Fernseher schauen?", "Can I watch on TV?"),
        a: t(
          "Mit Server verbindest du eine Jellyfin-App im Heimnetz. Sie zeigt einen Code an, den du im Panel bei deinem Profil eingibst. Desktop ist nur auf deinem Rechner erreichbar.",
          "With Server, connect a Jellyfin app on your home network. It shows a code that you enter for your profile in the panel. Desktop is only accessible on your computer.",
        ),
      },
      {
        id: "profiles",
        q: t("Können wir zu mehreren schauen?", "Can several people use it?"),
        a: t(
          "Mit Server bekommt jede Person ein eigenes Profil und wählt es im Loge-Player per Kachel aus. Eine PIN ist optional. Profile ohne Passwort oder mit kurzer PIN funktionieren nur zu Hause, für unterwegs braucht es mindestens 8 Zeichen. Desktop hat keine Profile.",
          "With Server, everyone gets their own profile and picks it from the tiles in the Loge player. A PIN is optional. Profiles with no password or a short PIN only work at home. Watching away from home needs at least 8 characters. Desktop has no profiles.",
        ),
      },
      {
        id: "away",
        q: t("Kann ich unterwegs schauen?", "Can I watch away from home?"),
        a: t(
          `Mit Server ja, wenn du es einrichtest: über eine eigene Domain, deinen vorhandenen Reverse Proxy oder Tailscale. Zum Start ist Loge nur im Heimnetz erreichbar. Mehr dazu steht in der <a href="${url("guide-server", "access")}">Server-Anleitung</a>.`,
          `With Server, yes, once you set it up: through your own domain, your existing reverse proxy or Tailscale. At first, Loge is only reachable on your home network. The <a href="${url("guide-server", "access")}">Server guide</a> explains the options.`,
        ),
      },
    ],
  },
  {
    title: t("Einrichtung und Betrieb", "Setup and everyday use"),
    items: [
      {
        id: "docker",
        q: t("Brauche ich Docker?", "Do I need Docker?"),
        a: t(
          "Nur für Server. Desktop startet die Dienste unter deinem Benutzerkonto. Auf Mac und Windows läuft Loge in einem eigenen Fenster und endet, wenn du es schliesst. Unter Linux öffnet sich der Browser, dort beendest du Loge über das Panel.",
          "Only for Server. Desktop runs services under your user account. On Mac and Windows, Loge has its own window and quits when you close it. On Linux it opens in your browser, and you quit Loge from the panel.",
        ),
      },
      {
        id: "storage",
        q: t("Wo liegen meine Medien?", "Where is my media stored?"),
        a: t(
          "Bei Server wählst du einen Ordner auf dem Host oder eine NAS-Freigabe über SMB oder NFS. Desktop streamt nur und legt keine Filme auf deinem Rechner ab.",
          "On Server, choose a host folder or a NAS share over SMB or NFS. Desktop only streams and keeps no films on your computer.",
        ),
      },
      {
        id: "existing",
        q: t("Ich habe schon Jellyfin. Geht das zusammen?", "I already run Jellyfin. Does that work?"),
        a: t(
          "Ja. Loge Server findet vorhandene Container von Jellyfin, Sonarr, Radarr, Prowlarr, Bazarr und Seerr und kann sie verwenden, statt eigene anzulegen. Container, die Loge nicht selbst erstellt hat, stoppt, ersetzt oder löscht es nie. Der Schritt erscheint in der Einrichtung nur, wenn Loge etwas findet.",
          "Yes. Loge Server finds existing Jellyfin, Sonarr, Radarr, Prowlarr, Bazarr and Seerr containers and can use them instead of creating its own. It never stops, replaces or removes a container it did not create. The step only shows up during setup if Loge finds something.",
        ),
      },
      {
        id: "updates",
        q: t("Wie bekomme ich Updates?", "How do I get updates?"),
        a: t(
          "Bisher gibt es keine nummerierten Versionen. Server ist aber darauf vorbereitet: Es sucht einmal am Tag nach einer neuen Version, und du startest das Update im Panel. Desktop hat keine automatischen Updates. Als Tester installierst du das neue Paket über das alte, deine Einstellungen bleiben.",
          "There are no numbered versions so far. Server is prepared for them: it checks for a new version once a day, and you start the update in the panel. Desktop has no automatic updates. As a tester, you install the new package over the old one, and your settings stay.",
        ),
      },
      {
        id: "language",
        q: t("Gibt es Loge auf Deutsch?", "Which languages does Loge speak?"),
        a: t(
          "Der Loge-Player ist auf Deutsch und Englisch verfügbar, die Einrichtung vorerst nur auf Englisch. Die Sprache von Ton, Titeln und Beschreibungen wählst du selbst.",
          "The Loge player is available in English and German, setup is in English only for now. You choose the language of audio, titles and descriptions yourself.",
        ),
      },
    ],
  },
  {
    title: t("Verfügbarkeit", "Availability"),
    items: [
      {
        id: "download",
        top: true,
        q: t("Kann ich Loge schon herunterladen?", "Can I download Loge yet?"),
        a: t(
          `Server ja, Desktop noch nicht. Das Docker-Image von Loge Server ist öffentlich, und die <a href="${url("guide-server")}">Server-Anleitung</a> zeigt dir den Start. Es ist ein früher Stand ohne nummerierte Versionen. Für Loge Desktop gibt es noch keinen öffentlichen Installer und keinen Termin. Den Code findest du <a href="${REPO}">auf GitHub</a>.`,
          `Server yes, Desktop not yet. The Docker image of Loge Server is public, and the <a href="${url("guide-server")}">Server guide</a> shows you how to start it. It is an early build with no numbered versions. Loge Desktop has no public installer and no date yet. The code is <a href="${REPO}">on GitHub</a>.`,
        ),
      },
      {
        id: "code",
        q: t("Wo finde ich den Quellcode?", "Where can I find the source code?"),
        a: t(
          `Auf <a href="${REPO}">github.com/loge-media/loge</a>. Dort kannst du den Code lesen und Fehler melden. Er steht unter der Lizenz AGPL-3.0. Fertige Pakete für Desktop findest du dort noch nicht.`,
          `On <a href="${REPO}">github.com/loge-media/loge</a>. You can read the code and report bugs there. It is licensed under AGPL-3.0. There are no ready-made Desktop packages there yet.`,
        ),
      },
      {
        id: "systems",
        q: t("Auf welchen Systemen läuft Loge?", "Which systems does Loge run on?"),
        a: t(
          "Desktop läuft als Prototyp auf Macs mit Apple Silicon (ab macOS 13.5), unter Windows 11 (x64) und auf Linux x64 (Debian 12, Ubuntu 22.04 oder neuer). Server braucht einen x64-Rechner mit Docker. Für Macs mit Intel-Prozessor gibt es kein Desktop-Paket.",
          "Desktop runs as a prototype on Apple Silicon Macs (macOS 13.5 or later), Windows 11 (x64) and Linux x64 (Debian 12, Ubuntu 22.04 or later). Server needs an x64 machine with Docker. There is no desktop package for Intel Macs.",
        ),
      },
    ],
  },
];
const questions = (items) =>
  items
    .map(
      ({ id, q, a }) =>
        `<details id="${id}"><summary>${q}${icon("plus")}</summary><p>${a}</p></details>`,
    )
    .join("");
