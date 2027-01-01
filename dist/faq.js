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
          `Keine. Loge enthält keine Filme und hostet keine. Es arbeitet mit den Dateien, die du hast. Welche Konten und Quellen du verwendest, entscheidest du, und für die Rechte an dem, was du schaust, bist du verantwortlich.</p><p>Titel und Plakate, die Loge dir vorschlägt, kommen aus <a href="${url("faq", "catalogue")}">Filmkatalogen im Netz</a>. Alle Titel auf dieser Website sind erfunden.`,
          `None. Loge contains no films and hosts none. It works with the files you have. Which accounts and sources you use is up to you, and so are the rights to what you watch.</p><p>The titles and posters Loge suggests come from <a href="${url("faq", "catalogue")}">film catalogues on the internet</a>. Every title on this website is fictional.`,
        ),
      },
      {
        id: "catalogue",
        q: t("Was holt Loge von selbst aus dem Netz?", "What does Loge fetch from the internet by itself?"),
        a: t(
          "Angaben zu Filmen und Serien: Titel, Beschreibungen und Plakate. Sie kommen aus öffentlichen Katalogen wie TMDB, für deine eigenen Dateien und für die Vorschläge auf der Startseite des Loge-Players. Dort stehen darum auch beliebte Filme, die du nicht hast. Loge enthält sie nicht, es zeigt nur, dass es sie gibt.</p><p>Bei den Vorschlägen fragt Loge nach einer Liste, einem Genre oder einer Titelnummer. Deinen Verlauf schickt es nicht mit. Suchst du im Loge-Player nach einem neuen Titel, geht auch dein Suchwort dorthin. Dazu kommen bei der Einrichtung die Programme selbst, einmal am Tag die Suche nach einer neuen Version und, falls du eines hast, die Prüfung deines Debrid-Kontos.",
          "Details about films and series: titles, descriptions and posters. They come from public catalogues such as TMDB, for your own files and for the suggestions on the Loge player's start page. That is why you also see popular films there that you do not have. Loge does not contain them, it only shows that they exist.</p><p>For the suggestions, Loge asks for a list, a genre or a title number. It does not send your watch history. If you search for a new title in the Loge player, your search word goes there too. It also fetches the programs themselves during setup, looks for a new version once a day and, if you have one, checks your debrid account.",
        ),
      },
      {
        id: "own",
        q: t("Geht Loge auch nur mit eigenen Dateien?", "Can I use only my own files?"),
        a: t(
          "Mit Loge Server ja. Wähle in der Einrichtung <b>Download only</b> und später bei <b>Sources</b> die Antwort <b>No debrid account</b>. Hake dort keine Quelle an und klicke auf <b>Continue without a source</b>. Loge lädt dann keine Filme herunter, du brauchst kein Konto und legst deine Dateien in die Ordner „Movies“ und „TV“. Loge Desktop spielt keine eigenen Dateien ab.",
          "With Loge Server, yes. During setup, choose <b>Download only</b> and later, under <b>Sources</b>, answer <b>No debrid account</b>. Tick no source there and click <b>Continue without a source</b>. Loge then downloads no films, you need no account, and you put your files into the folders “Movies” and “TV”. Loge Desktop does not play files of your own.",
        ),
      },
      {
        id: "free",
        top: true,
        q: t("Ist Loge kostenlos?", "Is Loge free?"),
        a: t(
          `Loge selbst ist kostenlos und Open Source (AGPL-3.0). Der Code ist <a href="${REPO}">öffentlich auf GitHub</a>, Loge Server gibt es als Docker-Image, Loge Desktop als Testversion. Zum Streamen brauchst du zusätzlich ein Konto bei einem Debrid-Dienst. Das ist eine andere Firma, die Filme und Serien auf schnellen Servern bereithält, damit Loge sie von dort abspielen kann. Du bezahlst sie direkt, meist ein paar Euro im Monat. Ein Gratiskonto reicht nicht, Loge lehnt es ab.</p><p>Für das beste Erlebnis empfehlen wir ein Debrid-Konto. Loge Desktop streamt nur und braucht praktisch immer eines. Loge Server geht auch ohne: Es lädt Filme und Serien dann herunter, was länger dauert und Speicherplatz braucht. Dateien, die du schon hast, spielt es ebenfalls ab.`,
          `Loge itself is free and open source (AGPL-3.0). The code is <a href="${REPO}">public on GitHub</a>, Loge Server is available as a Docker image and Loge Desktop as a test version. For streaming, you also need an account with a debrid service. That is another company, which keeps films and series ready on fast servers so Loge can play them from there. You pay it directly, usually a few euros a month. A free plan is not enough: Loge does not accept it.</p><p>For the best results we recommend a debrid account. Loge Desktop only streams, so it practically always needs one. Loge Server also works without one: it then downloads films and series, which is slower and needs storage. It also plays files you already have.`,
        ),
      },
      {
        id: "services",
        q: t("Welche Debrid-Dienste gehen?", "Which debrid services work?"),
        a: t(
          "Unterstützt werden AllDebrid, Debrid-Link, Premiumize, Real-Debrid und TorBox. Du brauchst ein bezahltes Konto und dessen API-Schlüssel. Das ist ein langes Passwort für Programme, das du in deinem Konto beim Dienst findest. Loge speichert ihn nur auf deinem Gerät, prüft ihn beim Einrichten und danach einmal am Tag und warnt dich, bevor das Konto abläuft.",
          "AllDebrid, Debrid-Link, Premiumize, Real-Debrid and TorBox are supported. You need a paid account and its API key, a long password for programs that you find in your account with the service. Loge stores it only on your own machine, checks it during setup and then once a day, and warns you before the account runs out.",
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
          "Mit Server bekommt jede Person ein eigenes Profil mit eigenem Verlauf. In der Jellyfin-App meldet sie sich mit einem Code an, im Loge-Player (Vorschau) wählt sie ihr Profil per Kachel. Eine PIN ist optional. Profile ohne Passwort oder mit kurzer PIN funktionieren nur zu Hause, für unterwegs braucht es mindestens 8 Zeichen. Desktop hat keine Profile.",
          "With Server, everyone gets their own profile and history. In the Jellyfin app they sign in with a code, in the Loge player (preview) they pick their profile from the tiles. A PIN is optional. Profiles with no password or a short PIN only work at home. Watching away from home needs at least 8 characters. Desktop has no profiles.",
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
          `Loge Server meldet im Panel unter <b>Updates</b> nur fertige Versionen, und davon gibt es noch keine. Bis dahin holst du einen neueren Stand selbst. Die Befehle stehen in der <a href="${url("guide-server", "daily")}">Server-Anleitung</a>. Loge Desktop findet neue Testversionen selbst und installiert sie, wenn du zustimmst.`,
          `Loge Server only announces finished releases in the panel under <b>Updates</b>, and there are none yet. Until then you fetch a newer state yourself. The <a href="${url("guide-server", "daily")}">Server guide</a> has the commands. Loge Desktop finds new test versions by itself and installs them when you agree.`,
        ),
      },
      {
        id: "language",
        q: t("Gibt es Loge auf Deutsch?", "Which languages does Loge speak?"),
        a: t(
          "Der Loge-Player spricht Deutsch und Englisch. Das Panel, also Einrichtung und Einstellungen, gibt es vorerst nur auf Englisch. Die Sprache von Ton, Titeln und Beschreibungen wählst du selbst.",
          "The Loge player speaks English and German. The panel, that is setup and settings, is in English only for now. You choose the language of audio, titles and descriptions yourself.",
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
          `Ja, als Testversion ${RELEASE.version}. Loge Desktop für Mac, Windows und Linux lädst du in der <a href="${url("guide-desktop", "install")}">Desktop-Anleitung</a>. Loge Server gibt es als Docker-Image, die <a href="${url("guide-server")}">Server-Anleitung</a> zeigt dir den Start. Eine fertige Version gibt es noch nicht, und vieles ändert sich noch.`,
          `Yes, as the test version ${RELEASE.version}. Download Loge Desktop for Mac, Windows and Linux in the <a href="${url("guide-desktop", "install")}">Desktop guide</a>. Loge Server is a Docker image, and the <a href="${url("guide-server")}">Server guide</a> shows you how to start it. There is no finished release yet, and things still change.`,
        ),
      },
      {
        id: "code",
        q: t("Wo finde ich den Quellcode?", "Where can I find the source code?"),
        a: t(
          `Auf <a href="${REPO}">github.com/loge-media/loge</a>. Er steht unter der Lizenz AGPL-3.0. Dort liegen auch die <a href="${REPO}/releases">Testversionen</a>. Der Code dieser Website liegt in einem <a href="${SITE}">eigenen Repository</a>.`,
          `On <a href="${REPO}">github.com/loge-media/loge</a>. It is licensed under AGPL-3.0. The <a href="${REPO}/releases">test versions</a> are there, too. The code of this website is in a <a href="${SITE}">repository of its own</a>.`,
        ),
      },
      {
        id: "contact",
        q: t("Wie melde ich einen Fehler oder eine Sicherheitslücke?", "How do I report a bug or a security problem?"),
        a: t(
          `Fehler und Ideen meldest du <a href="${REPO}/issues/new/choose">öffentlich auf GitHub</a>. Eine Sicherheitslücke, auch auf dieser Website, meldest du bitte nicht dort, sondern <a href="${REPORT}">vertraulich über GitHub</a>. Diese Meldung sehen nur du und die Leute, die Loge pflegen. Für beides brauchst du ein GitHub-Konto.`,
          `Report bugs and ideas <a href="${REPO}/issues/new/choose">publicly on GitHub</a>. Please do not report a security problem there, also not one of this website, but <a href="${REPORT}">privately through GitHub</a>. Only you and the people who maintain Loge see that report. Both need a GitHub account.`,
        ),
      },
      {
        id: "systems",
        q: t("Auf welchen Systemen läuft Loge?", "Which systems does Loge run on?"),
        a: t(
          "Desktop läuft als Testversion auf Macs mit Apple Silicon (ab macOS 13.5), unter Windows 10 und 11 (x64, ausprobiert nur mit 11) und auf Linux x64 (Debian 12, Ubuntu 22.04 oder neuer). Server braucht einen Rechner mit Intel- oder AMD-Prozessor und Docker. Ein Image für ARM, etwa für den Raspberry Pi, gibt es noch nicht. Für Macs mit Intel-Prozessor gibt es kein Desktop-Paket.",
          "Desktop runs as a test version on Apple Silicon Macs (macOS 13.5 or later), Windows 10 and 11 (x64, tried on 11 only) and Linux x64 (Debian 12, Ubuntu 22.04 or later). Server needs a computer with an Intel or AMD processor and Docker. There is no image for ARM yet, for example for a Raspberry Pi. There is no desktop package for Intel Macs.",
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
