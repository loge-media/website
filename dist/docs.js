// The guides (guide-desktop.html, guide-server.html) and the FAQ page: one layout, the page's name is in <html data-page>.
const shot = (name, height, alt) =>
  `<img class="shot" src="${name}.webp" width="1520" height="${height}" loading="lazy" alt="${alt}">`;
const p = (de, eng) => `<p>${t(de, eng)}</p>`;
const tip = (de, eng) => `<p class="tip">${t(de, eng)}</p>`;
const list = (...rows) => `<ul>${rows.map(([de, eng]) => `<li>${t(de, eng)}</li>`).join("")}</ul>`;
const facts = (...rows) =>
  `<dl>${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
const code = (text) =>
  `<div class="code"><pre tabindex="0">${text.replace(/</g, "&lt;")}</pre><button type="button" data-copy aria-label="${t("Befehl kopieren", "Copy command")}">${icon("copy")}</button></div>`;

const ENGLISH = [
  "Die Einrichtung in Loge ist vorerst auf Englisch. Die Namen der Schaltflächen stehen deshalb hier so, wie du sie dort siehst.",
  "Button and page names are written here exactly as you see them in Loge.",
];

const desktopGuide = {
  title: t("Loge Desktop einrichten", "Set up Loge Desktop"),
  lead: t(
    "Vom Testpaket bis zum ersten Film. Für dich allein an einem Rechner, ohne Docker und ohne Terminal.",
    "From the test build to your first film. For one person on one computer, with no Docker and no terminal.",
  ),
  intro:
    tip(
      "Loge Desktop ist ein Prototyp. Fertige Pakete bekommen bisher nur Tester. Diese Anleitung zeigt dir, was dich erwartet.",
      "Loge Desktop is a prototype, and ready-made packages only go to testers so far. This guide shows you what to expect.",
    ) + p(...ENGLISH),
  steps: [
    {
      id: "before",
      plain: true,
      title: t("Was du brauchst", "What you need"),
      body: facts(
        [
          t("Rechner", "Computer"),
          t(
            "Mac mit Apple Silicon (ab macOS 13.5), Windows 11 (x64) oder Linux x64 (Debian 12, Ubuntu 22.04 oder neuer)",
            "Apple Silicon Mac (macOS 13.5 or later), Windows 11 (x64) or Linux x64 (Debian 12, Ubuntu 22.04 or later)",
          ),
        ],
        [
          t("Speicherplatz", "Disk space"),
          t(
            "Bis zu 1,3 GB für Loge. Danach müssen noch mindestens 2 GB frei sein, sonst startet es nicht.",
            "Up to 1.3 GB for Loge. At least 2 GB must stay free after that, or it will not start.",
          ),
        ],
        [
          t("Debrid-Konto", "Debrid account"),
          t(
            "Ein bezahltes Konto. Ohne eines läuft in Loge Desktop fast nichts.",
            "A paid account. Without one, almost nothing plays in Loge Desktop.",
          ),
        ],
      ),
    },
    {
      id: "debrid",
      title: t("Debrid-Konto bereitlegen", "Get your debrid account ready"),
      body:
        p(
          "Ein Debrid-Dienst ist eine andere Firma, die Filme und Serien auf schnellen Servern bereithält. Loge spielt sie von dort ab. Das Konto kostet meist ein paar Euro im Monat, ein Gratiskonto lehnt Loge ab.",
          "A debrid service is another company that keeps films and series ready on fast servers. Loge plays them from there. The account usually costs a few euros a month, and Loge does not accept free plans.",
        ) +
        p(
          "Unterstützt werden AllDebrid, Debrid-Link, Premiumize, Real-Debrid und TorBox. Kopiere in deinem Konto beim Dienst den <b>API key</b>. Das ist ein langes Passwort für Programme, du brauchst es in Schritt 5.",
          "AllDebrid, Debrid-Link, Premiumize, Real-Debrid and TorBox are supported. In your account with the service, copy the <b>API key</b>. It is a long password for programs, and you need it in step 5.",
        ),
    },
    {
      id: "install",
      title: t("Loge installieren", "Install Loge"),
      body:
        facts(
          [
            "Mac",
            t(
              "Öffne die .dmg-Datei und zieh Loge in den Ordner „Programme“. Beim ersten Start blockiert macOS die App. Öffne dann Systemeinstellungen → Datenschutz &amp; Sicherheit und klicke auf „Dennoch öffnen“.",
              "Open the .dmg file and drag Loge to Applications. macOS blocks the app on first launch. Go to System Settings → Privacy &amp; Security and click “Open Anyway”.",
            ),
          ],
          [
            "Windows",
            t(
              "Starte die Setup-Datei. Windows warnt vor einer unbekannten App: Klicke auf „Weitere Informationen“ und dann „Trotzdem ausführen“. Administratorrechte brauchst du nicht.",
              "Run the setup file. Windows warns about an unrecognised app: click “More info”, then “Run anyway”. You do not need administrator rights.",
            ),
          ],
          [
            "Linux",
            t(
              "Öffne das .deb-Paket mit einem Doppelklick, installiere es und starte Loge aus dem Anwendungsmenü. Die Einrichtung öffnet sich im Browser.",
              "Double-click the .deb package, install it and start Loge from the applications menu. Setup opens in your browser.",
            ),
          ],
        ) +
        tip(
          "Die Warnungen erscheinen, weil die Testpakete noch nicht bei Apple und Microsoft signiert sind. Bestätige sie nur bei einem Paket, das du direkt von uns bekommen hast.",
          "The warnings appear because test builds are not yet signed with Apple and Microsoft. Only confirm them for a package you got directly from us.",
        ),
    },
    {
      id: "watch",
      title: t("Inhalte und Qualität wählen", "Choose what to watch"),
      body:
        p(
          "Wähle Filme, Serien und Anime, je nachdem, was du schaust. Bei <b>Quality</b> passt <b>1080p, sensible sizes</b> für die meisten. <b>Compatible</b> hilft, wenn dein Rechner älter ist.",
          "Pick films, series and anime, depending on what you watch. Under <b>Quality</b>, <b>1080p, sensible sizes</b> suits most people. <b>Compatible</b> helps on older computers.",
        ) +
        shot(
          "guide-desktop-watch",
          1181,
          t(
            "Loge fragt nach Filmen, Serien, Anime und der Qualität",
            "Loge asks about films, series, anime and quality",
          ),
        ),
    },
    {
      id: "language",
      title: t("Sprache und Region prüfen", "Check language and region"),
      body: p(
        "Loge übernimmt Sprache, Land und Zeitzone von deinem Rechner. Unter <b>Audio</b> legst du fest, welche Sprachen du hören möchtest, die liebste zuoberst.",
        "Loge takes the language, country and time zone from your computer. Under <b>Audio</b>, set the languages you want to hear, with your favourite at the top.",
      ),
    },
    {
      id: "sources",
      title: t("Debrid-Konto verbinden", "Connect your debrid account"),
      body:
        p(
          "Wähle <b>Yes, I have one</b>, dann deinen Dienst, und füge den API-Schlüssel ein. Mit <b>Check key</b> fragt Loge beim Dienst nach, ob er gültig und das Konto bezahlt ist.",
          "Choose <b>Yes, I have one</b>, pick your service and paste the API key. <b>Check key</b> asks the service whether the key is valid and the account is paid.",
        ) +
        shot(
          "guide-desktop-sources",
          976,
          t("Loge fragt nach dem Debrid-Konto", "Loge asks for your debrid account"),
        ) +
        p(
          "Klicke danach auf <b>Continue and set up</b>. Loge richtet alles ein, das dauert ein bis zwei Minuten. Mit Anime dauert das erste Mal länger.",
          "Then click <b>Continue and set up</b>. Loge sets everything up, which takes a minute or two. With anime, the first time takes longer.",
        ),
    },
    {
      id: "test",
      title: t("Testen und losschauen", "Test and start watching"),
      body: p(
        "<b>Final test</b> prüft alle Dienste und spielt zur Probe einen gemeinfreien Film ab. Ist alles grün, klicke auf <b>Finish</b> und oben auf <b>Watch</b>. Ab dann öffnet Loge direkt den Player.",
        "<b>Final test</b> checks every service and plays a public-domain film as a trial. When everything is green, click <b>Finish</b>, then <b>Watch</b> at the top. From now on, Loge opens straight into the player.",
      ),
    },
    {
      id: "daily",
      plain: true,
      title: t("Im Alltag", "Everyday use"),
      body: list(
        [
          "<b>Beenden:</b> Auf Mac und Windows schliesst du das Fenster. Unter Linux läuft Loge weiter, bis du im Panel <b>Quit Loge</b> wählst.",
          "<b>Quit:</b> On Mac and Windows, close the window. On Linux, Loge keeps running until you choose <b>Quit Loge</b> in the panel.",
        ],
        [
          "<b>Ändern:</b> Unter <b>Settings</b> findest du alle Schritte wieder.",
          "<b>Change something:</b> All the steps are under <b>Settings</b>.",
        ],
        [
          "<b>Aktualisieren:</b> Installiere das neue Paket über das alte. Deine Einstellungen bleiben.",
          "<b>Update:</b> Install the new package over the old one. Your settings stay.",
        ],
      ),
    },
    {
      id: "help",
      plain: true,
      title: t("Wenn etwas nicht klappt", "If something goes wrong"),
      body: facts(
        [
          t("Schlüssel abgelehnt", "Key rejected"),
          t(
            "Kopiere ihn noch einmal vollständig und prüfe beim Dienst, ob dein Konto noch bezahlt ist.",
            "Copy the whole key again and check with the service that your account is still paid.",
          ),
        ],
        [
          t("Loge startet nicht", "Loge does not start"),
          t(
            "Prüfe, ob mindestens 2 GB frei sind. Zeigt das Fenster „Loge has stopped“, klicke auf <b>Start Loge again</b>.",
            "Check that at least 2 GB are free. If the window says “Loge has stopped”, click <b>Start Loge again</b>.",
          ),
        ],
        [
          t("Kaum etwas läuft", "Hardly anything plays"),
          t(
            "Öffne <b>Settings → Sources</b> und prüfe, ob dein Debrid-Konto dort eingetragen ist.",
            "Open <b>Settings → Sources</b> and check that your debrid account is entered there.",
          ),
        ],
      ),
    },
  ],
};

const ADDRESS = t("SERVER-ADRESSE", "SERVER-ADDRESS");
const serverGuide = {
  title: t("Loge Server einrichten", "Set up Loge Server"),
  lead: t(
    "Vom Container bis zum Fernseher im Wohnzimmer. Für mehrere Geräte und den ganzen Haushalt.",
    "From the container to the TV in your living room. For several devices and the whole household.",
  ),
  intro:
    tip(
      "Loge Server ist in einem frühen Stand. Das Docker-Image ist öffentlich, nummerierte Versionen gibt es noch nicht.",
      "Loge Server is at an early stage. The Docker image is public, but there are no numbered versions yet.",
    ) + p(...ENGLISH),
  steps: [
    {
      id: "before",
      plain: true,
      title: t("Was du brauchst", "What you need"),
      body: facts(
        [
          t("Server", "Server"),
          t(
            "Ein x64-Rechner oder NAS, das immer läuft, mit Docker 28 oder neuer. Ab Docker 20.10 geht es auch, aber weniger gut abgeschirmt.",
            "An x64 computer or NAS that is always on, with Docker 28 or later. Docker 20.10 and up also works, but is less well shielded.",
          ),
        ],
        [
          t("Speicher", "Storage"),
          t(
            "Ein Ordner auf dem Server oder eine NAS-Freigabe. Viel Platz brauchst du nur, wenn Loge herunterlädt.",
            "A folder on the server or a NAS share. You only need a lot of space if Loge downloads.",
          ),
        ],
        [
          t("Debrid-Konto (empfohlen)", "Debrid account (recommended)"),
          t(
            "Ein bezahltes Konto mit API-Schlüssel. Damit starten Filme in Sekunden. Ohne lädt Loge herunter, das dauert länger und braucht Speicherplatz.",
            "A paid account and its API key. Films then start in seconds. Without one, Loge downloads, which is slower and needs storage.",
          ),
        ],
      ),
    },
    {
      id: "container",
      title: t("Container starten", "Start the container"),
      body:
        p(
          "Loge selbst ist ein einziger Container. Er bekommt den Port 8080 für das Panel, ein Volume für seine Einstellungen und Zugriff auf den Docker-Socket.",
          "Loge itself is a single container. It gets port 8080 for the panel, a volume for its settings and access to the Docker socket.",
        ) +
        p("Starte ihn auf dem Server mit diesem Befehl:", "Start it on the server with this command:") +
        code(
          "docker run -d --name loge --restart unless-stopped \\\n  -p 8080:8080 \\\n  -v /var/run/docker.sock:/var/run/docker.sock \\\n  -v loge-data:/data \\\n  ghcr.io/loge-media/loge-server:latest",
        ) +
        p("Danach zeigt dir dieser Befehl den einmaligen Einrichtungscode:", "This command then shows the one-time setup token:") +
        code("docker logs loge") +
        tip(
          "Loge legt die übrigen Container selbst an und bekommt dafür über den Docker-Socket Zugriff auf Docker. Container, die es nicht erstellt hat, stoppt oder löscht es nie.",
          "Loge creates the other containers itself, so the Docker socket gives it access to Docker. It never stops or removes a container it did not create.",
        ) +
        p(
          `Weitere Befehle und Details stehen in der <a href="${REPO}#run">Beschreibung auf GitHub</a> (Englisch).`,
          `The <a href="${REPO}#run">README on GitHub</a> has more commands and details.`,
        ),
    },
    {
      id: "account",
      title: t("Panel öffnen und Konto anlegen", "Open the panel and create your account"),
      body:
        p("Öffne im Browser die Adresse deines Servers mit Port 8080:", "In your browser, open your server's address with port 8080:") +
        code(`http://${ADDRESS}:8080`) +
        p(
          "Gib den Code ein und lege Benutzername und Passwort fest (mindestens 10 Zeichen). Dieses Konto ist nur für das Panel. Für die Apps erstellt Loge ein eigenes Login.",
          "Enter the token and choose a user name and password (at least 10 characters). This account is for the panel only. Loge creates a separate login for the apps.",
        ),
    },
    {
      id: "watch",
      title: t("Wählen, wie du schaust", "Choose how you watch"),
      body:
        p("Wähle zuerst die Inhalte und dann unter <b>How do you want to watch?</b> eine dieser Arten:", "Pick your content first, then answer <b>How do you want to watch?</b> with one of these:") +
        facts(
          [
            "Stream, and keep what you like",
            t(
              "Alles startet sofort, und was du behalten willst, landet auf deinem Speicher. Braucht ein Debrid-Konto.",
              "Everything plays right away, and what you keep goes to your storage. Needs a debrid account.",
            ),
          ],
          [
            "Stream only",
            t(
              "Alles startet sofort, nichts wird gespeichert. Braucht ein Debrid-Konto.",
              "Everything plays right away, nothing is stored. Needs a debrid account.",
            ),
          ],
          [
            "Download only",
            t(
              "Wünschen, herunterladen, behalten. Geht ohne Konto, ist aber langsamer und braucht Platz.",
              "Request, download, keep. Works without an account, but is slower and needs space.",
            ),
          ],
        ) +
        shot(
          "guide-server-watch",
          1376,
          t("Loge fragt nach Inhalten und der Art zu schauen", "Loge asks what and how you want to watch"),
        ),
    },
    {
      id: "storage",
      title: t("Speicher festlegen", "Set up storage"),
      body:
        p(
          "Nimm einen Ordner auf dem Server oder verbinde dein NAS über SMB oder NFS. Loge legt darin die Ordner <b>Movies</b> und <b>TV</b> an. Klicke auf <b>Test</b>: Loge prüft, ob es dort lesen und schreiben kann.",
          "Use a folder on the server or connect your NAS over SMB or NFS. Loge creates the folders <b>Movies</b> and <b>TV</b> in it. Click <b>Test</b> to check that Loge can read and write there.",
        ) +
        shot("guide-server-storage", 1140, t("Auswahl des Speichers in Loge", "Choosing storage in Loge")) +
        tip(
          "Liegt dort schon eine Sammlung in „Movies“ oder „TV“, verwaltet Loge sie mit. Es kann also Dateien umbenennen und löschen. Willst du das nicht, gib Loge einen eigenen Ordner.",
          "If there is already a collection in “Movies” or “TV”, Loge manages it too, so it can rename and delete files. If you do not want that, give Loge a folder of its own.",
        ),
    },
    {
      id: "access",
      title: t("Zugriff einstellen", "Choose how you reach it"),
      body:
        p(
          "Beginne mit <b>Only at home (LAN)</b>. Das lässt sich später jederzeit ändern. Für unterwegs gibt es drei Wege:",
          "Start with <b>Only at home (LAN)</b>. You can change it at any time. For watching away from home, there are three ways:",
        ) +
        list(
          [
            "<b>Own domain:</b> Loge kümmert sich um HTTPS. Dein Router muss die Ports 80 und 443 an den Server weiterleiten.",
            "<b>Own domain:</b> Loge takes care of HTTPS. Your router has to forward ports 80 and 443 to the server.",
          ],
          [
            "<b>I already have a reverse proxy:</b> Loge zeigt dir die Ziele, die du dort einträgst.",
            "<b>I already have a reverse proxy:</b> Loge shows you the targets to enter there.",
          ],
          [
            "<b>Tailscale:</b> Nur deine eigenen Geräte kommen hinein. Die Auswahl erscheint, wenn Tailscale auf dem Server läuft.",
            "<b>Tailscale:</b> Only your own devices get in. The option appears if Tailscale runs on the server.",
          ],
        ) +
        shot("guide-server-access", 776, t("Auswahl des Zugriffs in Loge", "Choosing access in Loge")),
    },
    {
      id: "hardware",
      title: t("Grafikchip und Sprache prüfen", "Check graphics chip and language"),
      body: p(
        "Unter <b>Hardware</b> hat Loge den gefundenen Grafikchip schon gewählt. Er wandelt Filme um, wenn ein Gerät das Original nicht abspielen kann. Unter <b>Language</b> legst du fest, welche Sprachen du hören möchtest, die liebste zuoberst.",
        "Under <b>Hardware</b>, Loge has already picked the graphics chip it found. The chip converts films when a device cannot play the original. Under <b>Language</b>, set the languages you want to hear, with your favourite at the top.",
      ),
    },
    {
      id: "profiles",
      title: t("Profile anlegen", "Add profiles"),
      body:
        p(
          "Gib jeder Person ein Profil mit eigenem Verlauf und eigener Liste. PINs und Passwörter setzt du nach der Einrichtung unter <b>Settings → Profiles</b>. Für unterwegs braucht ein Profil mindestens 8 Zeichen.",
          "Give everyone a profile with their own history and list. You set PINs and passwords after setup under <b>Settings → Profiles</b>. To watch away from home, a profile needs at least 8 characters.",
        ) + shot("guide-server-profiles", 656, t("Profile anlegen in Loge", "Adding profiles in Loge")),
    },
    {
      id: "install",
      title: t("Dienste installieren", "Install the services"),
      body:
        p(
          "Klicke auf <b>Install</b>. Loge lädt Jellyfin und die übrigen Dienste, startet sie und verbindet sie miteinander. Das dauert beim ersten Mal einige Minuten.",
          "Click <b>Install</b>. Loge downloads Jellyfin and the other services, starts them and connects them to each other. The first time takes a few minutes.",
        ) +
        p(
          "Laufen auf dem Server schon Jellyfin, Sonarr oder ähnliche Container, erscheint davor der Schritt <b>Existing stack</b>. Dort entscheidest du, ob Loge sie verwendet.",
          "If Jellyfin, Sonarr or similar containers already run on the server, the step <b>Existing stack</b> comes first. There you decide whether Loge uses them.",
        ),
    },
    {
      id: "sources",
      title: t("Debrid-Konto verbinden", "Connect your debrid account"),
      body:
        p(
          "Wähle <b>Yes, I have one</b>, dann deinen Dienst, und füge den API-Schlüssel aus deinem Konto ein. <b>Check key</b> prüft ihn, <b>Continue and set up</b> richtet alles ein.",
          "Choose <b>Yes, I have one</b>, pick your service and paste the API key from your account. <b>Check key</b> checks it, and <b>Continue and set up</b> does the rest.",
        ) +
        shot("guide-server-sources", 976, t("Loge fragt nach dem Debrid-Konto", "Loge asks for your debrid account")) +
        p(
          `Hast du keines, wähle <b>No</b>. Loge lädt dann über deine eigene Internetleitung herunter. Was das bedeutet, steht in den <a href="${url("faq", "without")}">FAQ</a>.`,
          `If you do not have one, choose <b>No</b>. Loge then downloads over your own internet connection. The <a href="${url("faq", "without")}">FAQ</a> explains what that means.`,
        ),
    },
    {
      id: "test",
      title: t("Testen und Fernseher verbinden", "Test and connect your TV"),
      body:
        p(
          "<b>Final test</b> prüft alle Dienste und spielt beim Streaming zur Probe einen gemeinfreien Film ab. Ist alles grün, klicke auf <b>Finish</b>. So kommt Loge auf den Fernseher:",
          "<b>Final test</b> checks every service and, with streaming, plays a public-domain film as a trial. When everything is green, click <b>Finish</b>. To get Loge on your TV:",
        ) +
        `<ol>${[
          [
            "Installiere die App <b>Jellyfin</b> auf Fernseher, Stick oder Handy.",
            "Install the <b>Jellyfin</b> app on your TV, streaming stick or phone.",
          ],
          [
            `Gib als Server <code>http://${ADDRESS}:8096</code> ein.`,
            `Enter <code>http://${ADDRESS}:8096</code> as the server.`,
          ],
          [
            "Wähle <b>Quick Connect</b>. Die App zeigt einen Code.",
            "Choose <b>Quick Connect</b>. The app shows a code.",
          ],
          [
            "Gib den Code im Panel unter <b>Settings → Profiles</b> bei der Person ein, die dort schaut.",
            "In the panel, open <b>Settings → Profiles</b> and enter the code next to the person who watches there.",
          ],
        ]
          .map(([de, eng]) => `<li>${t(de, eng)}</li>`)
          .join("")}</ol>`,
    },
    {
      id: "daily",
      plain: true,
      title: t("Im Alltag", "Everyday use"),
      body: list(
        [
          "<b>Aktualisieren:</b> <b>Updates</b> zeigt neue Versionen, sobald es welche gibt. Das Update startest du dort.",
          "<b>Update:</b> <b>Updates</b> shows new versions once there are any. You start the update there.",
        ],
        [
          "<b>Ändern:</b> Unter <b>Settings</b> findest du alle Schritte wieder.",
          "<b>Change something:</b> All the steps are under <b>Settings</b>.",
        ],
        [
          "<b>Überblick:</b> <b>Services</b> zeigt den Zustand jedes Dienstes und das Login für die Apps.",
          "<b>Overview:</b> <b>Services</b> shows the state of every service and the login for apps.",
        ],
      ),
    },
    {
      id: "help",
      plain: true,
      title: t("Wenn etwas nicht klappt", "If something goes wrong"),
      body:
        p(
          "Die Seite <b>Doctor</b> im Panel prüft Docker, Ordner und Dienste und sagt dir, was zu tun ist. Öffnet sich das Panel nicht, zeigt dir dieser Befehl auf dem Server die letzten Meldungen:",
          "The <b>Doctor</b> page in the panel checks Docker, folders and services and tells you what to do. If the panel does not open, this command on the server shows the latest messages:",
        ) +
        code("docker logs --tail 50 loge") +
        facts(
          [
            t("Port belegt", "Port in use"),
            t(
              "Loge nennt den Container, der den Port benutzt. Stoppe ihn und starte den Schritt noch einmal.",
              "Loge names the container that uses the port. Stop it and run the step again.",
            ),
          ],
          [
            t("Passwort vergessen", "Forgot your password"),
            t(
              "Dieser Befehl auf dem Server setzt ein neues, zeigt es einmal an und meldet alle Browser ab:",
              "This command on the server sets a new one, shows it once and signs every browser out:",
            ),
          ],
        ) +
        code(`docker run --rm --volumes-from loge \\\n  "$(docker inspect -f '{{.Image}}' loge)" password`),
    },
  ],
};

const guide = { "guide-desktop": desktopGuide, "guide-server": serverGuide }[page];
let count = 0;
const steps = guide
  ? guide.steps.map((s) => ({ ...s, n: s.plain ? "" : ++count }))
  : faq.map((g, i) => ({ id: "group-" + i, n: "", title: g.title, body: questions(g.items) }));
const title = guide ? guide.title : t("Fragen und Antworten", "Questions and answers"),
  lead = guide
    ? guide.lead
    : t("Alles, was du vor dem ersten Film wissen willst.", "Everything you want to know before your first film.");
document.title = title + " — Loge";
const pages = [
  ["guide-desktop", "Loge Desktop", "laptop"],
  ["guide-server", "Loge Server", "server"],
  ["faq", "FAQ", "plus"],
];
const onPage = `<ul>${steps.map((s) => `<li><a href="#${s.id}">${s.n ? `<i>${s.n}</i>` : ""}${s.title}</a></li>`).join("")}</ul>`;
const further = pages.filter(([id]) => id !== page);
document.querySelector("#site").innerHTML = `${header}
<main class="docs"><aside><nav aria-label="${t("Anleitungen", "Guides")}">${pages
  .map(
    ([id, l]) =>
      `<a href="${url(id)}"${id === page ? ' aria-current="page"' : ""}>${l}</a>${id === page ? onPage : ""}`,
  )
  .join("")}</nav></aside>
<div class="text"><h1>${title}</h1><p class="lead">${lead}</p>${guide ? guide.intro : ""}
${steps.map((s) => `<section id="${s.id}"><h2>${s.n ? `<i>${s.n}</i>` : ""}${s.title}</h2>${s.body}</section>`).join("")}
<div class="further">${further.map(([id, l, i]) => `<a href="${url(id)}">${id === "faq" ? "" : icon(i)}<span>${id === "faq" ? t("Fragen und Antworten", "Questions and answers") : l + t(" einrichten", " setup")}</span>${icon("next")}</a>`).join("")}</div></div></main>
${footer}`;
wire();
all("[data-copy]").forEach((b) => {
  b.onclick = async () => {
    try {
      await navigator.clipboard.writeText(b.previousElementSibling.textContent);
      b.innerHTML = icon("check");
      setTimeout(() => (b.innerHTML = icon("copy")), 1600);
    } catch {
      getSelection().selectAllChildren(b.previousElementSibling);
    }
  };
});
// A link to one question opens it; the page is written by this script, so the browser has not scrolled there yet
function jump() {
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (!target) return;
  if (target.matches("details")) target.open = true;
  target.scrollIntoView();
}
addEventListener("hashchange", jump);
jump();
