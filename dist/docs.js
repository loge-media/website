// The guides (guide-desktop.html, guide-server.html) and the FAQ page: one layout, the page's name is in <html data-page>.
// A tap opens the picture alone, where it can be enlarged
const shot = (name, height, alt) =>
  `<a class="full" href="${name}.webp" title="${t("Bild in voller Grösse", "Full-size picture")}"><img class="shot" src="${name}.webp" width="1520" height="${height}" loading="lazy" alt="${alt}"></a>`;
const p = (de, eng) => `<p>${t(de, eng)}</p>`;
const tip = (de, eng) => `<p class="tip">${t(de, eng)}</p>`;
const list = (...rows) => `<ul>${rows.map(([de, eng]) => `<li>${t(de, eng)}</li>`).join("")}</ul>`;
const facts = (...rows) =>
  `<dl>${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
const code = (text, label = t("Befehl kopieren", "Copy command")) =>
  `<div class="code"><pre tabindex="0">${text.replace(/</g, "&lt;")}</pre><button type="button" data-copy aria-label="${label}">${icon("copy")}</button></div>`;

const ENGLISH = [
  "Das Panel von Loge ist vorerst auf Englisch. Die Namen der Schaltflächen stehen deshalb hier so, wie du sie dort siehst.",
  "Button and page names are written here exactly as you see them in Loge.",
];

// The Desktop packages of the release in release.js: a button for each one that exists, and what the system says about it
const SYSTEMS = [
  [
    "macos-arm64",
    t("Mac mit Apple Silicon", "Mac with Apple Silicon"),
    t("Für Mac laden", "Download for Mac"),
    t(
      "Öffne die .dmg-Datei und zieh Loge in den Ordner „Programme“.",
      "Open the .dmg file and drag Loge to Applications.",
    ),
    t(
      "Die App ist signiert und von Apple beglaubigt. Beim ersten Start fragt macOS einmal nach, klicke auf „Öffnen“.",
      "The app is signed and notarised by Apple. macOS asks once when you first open it: click “Open”.",
    ),
    t(
      "Die App ist nicht von Apple beglaubigt, darum blockiert macOS sie beim ersten Start. Öffne dann Systemeinstellungen → Datenschutz &amp; Sicherheit und klicke auf „Dennoch öffnen“.",
      "The app is not notarised by Apple, so macOS blocks it on first launch. Go to System Settings → Privacy &amp; Security and click “Open Anyway”.",
    ),
  ],
  [
    "windows-x64",
    "Windows",
    t("Für Windows laden", "Download for Windows"),
    t(
      "Starte die Setup-Datei. Administratorrechte brauchst du nicht.",
      "Run the setup file. You do not need administrator rights.",
    ),
    "",
    t(
      "Die Datei ist nicht signiert, darum meldet Windows „Der Computer wurde durch Windows geschützt“. Klicke auf „Weitere Informationen“ und dann auf „Trotzdem ausführen“.",
      "The file is not signed, so Windows says “Windows protected your PC”. Click “More info”, then “Run anyway”.",
    ),
  ],
  [
    "linux-x64",
    "Linux",
    t("Für Linux laden", "Download for Linux"),
    t(
      "Öffne das .deb-Paket mit einem Doppelklick, installiere es und starte Loge aus dem Anwendungsmenü. Die Einrichtung öffnet sich im Browser.",
      "Double-click the .deb package, install it and start Loge from the applications menu. Setup opens in your browser.",
    ),
    "",
    "",
  ],
];
const RELEASE_PAGE = `${REPO}/releases/tag/v${RELEASE.version}`;
const downloads = () => {
  const found = SYSTEMS.filter(([id]) => RELEASE.packages?.[id]);
  return (
    (RELEASE.packages
      ? ""
      : tip(
          `<b>Noch nicht veröffentlicht:</b> Die Testversion ${RELEASE.version} kannst du noch nicht laden.`,
          `<b>Not published yet:</b> You cannot download the test version ${RELEASE.version} yet.`,
        )) +
    facts(
      ...SYSTEMS.map(([id, name, label, how, signed, unsigned]) => {
        const file = RELEASE.packages?.[id];
        if (!file)
          return [
            name,
            RELEASE.packages
              ? t("In dieser Testversion gibt es dafür kein Paket.", "This test version has no package for it.")
              : t("Noch kein Download.", "No download yet."),
          ];
        return [
          name,
          `<p class="get"><a class="pill" href="${file.url}">${label}</a> <span>${Math.round(file.size / 1e6)} MB</span></p>${how} ${file.signed ? signed : unsigned}`,
        ];
      }),
    ) +
    (found.length
      ? p(
          `Lade Loge nur hier oder von der <a href="${RELEASE_PAGE}">Release-Seite auf GitHub</a>. Dort steht auch, was neu ist. Mit den Prüfsummen (SHA-256) kannst du kontrollieren, ob eine Datei unverändert angekommen ist:`,
          `Only download Loge here or from the <a href="${RELEASE_PAGE}">release page on GitHub</a>, which also says what is new. With the checksums (SHA-256) you can check that a file arrived unchanged:`,
        ) +
        `<ul class="sums">${found.map(([id, name]) => `<li>${name}: <code>${RELEASE.packages[id].sha256}</code></li>`).join("")}</ul>`
      : "")
  );
};

const desktopGuide = {
  title: t("Loge Desktop einrichten", "Set up Loge Desktop"),
  lead: t(
    "Vom Download bis zum ersten Film. Für dich allein an einem Rechner, ohne Docker und ohne Terminal.",
    "From the download to your first film. For one person on one computer, with no Docker and no terminal.",
  ),
  intro:
    tip(
      `<b>Testversion:</b> Loge Desktop ${RELEASE.version} ist zum Ausprobieren gedacht, eine fertige Version gibt es noch nicht. Rechne mit Fehlern und <a href="${url("faq", "contact")}">melde sie uns</a>.`,
      `<b>Test version:</b> Loge Desktop ${RELEASE.version} is for trying out, there is no finished release yet. Expect bugs, and please <a href="${url("faq", "contact")}">report them</a>.`,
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
            "Mac mit Apple Silicon (ab macOS 13.5), Windows 10 oder 11 (x64, ausprobiert nur mit 11) oder Linux x64 (Debian 12, Ubuntu 22.04 oder neuer)",
            "Apple Silicon Mac (macOS 13.5 or later), Windows 10 or 11 (x64, tried on 11 only) or Linux x64 (Debian 12, Ubuntu 22.04 or later)",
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
          "Unterstützt werden AllDebrid, Debrid-Link, Premiumize, Real-Debrid und TorBox. Kopiere in deinem Konto beim Dienst den API-Schlüssel (englisch „API key“). Das ist ein langes Passwort für Programme, du brauchst es in Schritt 5.",
          "AllDebrid, Debrid-Link, Premiumize, Real-Debrid and TorBox are supported. In your account with the service, copy the API key. It is a long password for programs, and you need it in step 5.",
        ),
    },
    {
      id: "install",
      title: t("Loge laden und installieren", "Download and install Loge"),
      body: downloads(),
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
      title: t("Debrid-Konto und Quellen", "Debrid account and sources"),
      body:
        p(
          "Wähle <b>A debrid account I already have</b>, dann deinen Dienst, und füge den API-Schlüssel ein. Hast du noch kein Konto, führt dich <b>A new debrid account</b> Schritt für Schritt hin. Mit <b>Check key</b> fragt Loge beim Dienst nach, ob der Schlüssel gültig und das Konto bezahlt ist.",
          "Choose <b>A debrid account I already have</b>, pick your service and paste the API key. If you have no account yet, <b>A new debrid account</b> takes you there step by step. <b>Check key</b> asks the service whether the key is valid and the account is paid.",
        ) +
        shot(
          "guide-desktop-sources",
          927,
          t("Loge fragt nach dem Debrid-Konto", "Loge asks for your debrid account"),
        ) +
        p(
          "Unter <b>Your sources</b> ist nichts vorausgewählt. Hake an, was du verwenden willst, oder geh mit <b>Continue without a source</b> ohne Quelle weiter. Quellen kannst du später unter <b>Sources</b> ergänzen. Ohne Quelle spielt Loge Desktop noch nichts ab.",
          "Under <b>Your sources</b>, nothing is picked in advance. Tick what you want to use, or go on without a source with <b>Continue without a source</b>. You can add sources later under <b>Sources</b>. Without a source, Loge Desktop does not play anything yet.",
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
        "<b>Final test</b> prüft alle Dienste und spielt zur Probe einen gemeinfreien Film ab. Ohne Quelle entfällt der Film. Ist alles grün, klicke auf <b>Finish</b>. Ab dann öffnet Loge direkt den Player.",
        "<b>Final test</b> checks every service and plays a public-domain film as a trial. Without a source, the film is left out. When everything is green, click <b>Finish</b>. From now on, Loge opens straight into the player.",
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
          "<b>Aktualisieren:</b> Loge sucht selbst nach neuen Versionen, auch nach Testversionen. Installiert wird erst, wenn du unter <b>Settings → Updates</b> auf <b>Restart and install</b> klickst. Deine Einstellungen bleiben.",
          "<b>Update:</b> Loge looks for new versions by itself, test versions included. It only installs one when you click <b>Restart and install</b> under <b>Settings → Updates</b>. Your settings stay.",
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
            "Öffne <b>Sources</b> und prüfe, ob dein Debrid-Konto eingetragen und mindestens eine Quelle angehakt ist.",
            "Open <b>Sources</b> and check that your debrid account is entered and at least one source is ticked.",
          ),
        ],
      ),
    },
  ],
};

const ADDRESS = t("SERVER-ADRESSE", "SERVER-ADDRESS");
// The same file as in the README of loge-media/loge
const COMPOSE = `services:
  loge:
    image: ghcr.io/loge-media/loge-server:latest
    container_name: loge
    restart: unless-stopped
    ports:
      - "8080:8080"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - loge-data:/data

volumes:
  loge-data:
    name: loge-data
`;
const TUNNEL = `ssh -L 8080:localhost:8080 ${ADDRESS}`;
const FINISHED = RELEASE.version.split("-")[0];
const serverGuide = {
  title: t("Loge Server einrichten", "Set up Loge Server"),
  lead: t(
    "Vom Container bis zum Fernseher im Wohnzimmer. Für mehrere Geräte und den ganzen Haushalt.",
    "From the container to the TV in your living room. For several devices and the whole household.",
  ),
  intro:
    tip(
      `Loge Server ist in einem frühen Stand. ${RELEASE.version} ist eine Testversion, eine fertige Version gibt es noch nicht.`,
      `Loge Server is at an early stage. ${RELEASE.version} is a test version, there is no finished release yet.`,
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
            `Ein Rechner oder NAS mit Intel- oder AMD-Prozessor, das immer läuft. Dazu <a href="https://docs.docker.com/engine/install/">Docker</a> mit Compose, am besten 28 oder neuer. Ab Docker 20.10 geht es auch, aber weniger gut abgeschirmt. Für Synology gibt es <a href="${DOCS}synology.md">eigene Hinweise</a> (Englisch).`,
            `A computer or NAS with an Intel or AMD processor that is always on. Also <a href="https://docs.docker.com/engine/install/">Docker</a> with Compose, best 28 or later. Docker 20.10 and up also works, but is less well shielded. For a Synology there are <a href="${DOCS}synology.md">notes of its own</a>.`,
          ),
        ],
        [
          t("Speicher", "Storage"),
          t(
            "Etwa 5 GB für die Dienste. Dazu ein Ordner auf dem Server oder eine NAS-Freigabe für deine Filme. Viel Platz brauchst du dort nur, wenn Loge herunterlädt.",
            "About 5 GB for the services. Also a folder on the server or a NAS share for your films. You only need a lot of space there if Loge downloads.",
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
          "Loge selbst ist ein einziger Container. Mach auf dem Server einen Ordner und speichere darin diese Datei als <b>compose.yaml</b>:",
          "Loge itself is a single container. Make a folder on the server and save this file in it as <b>compose.yaml</b>:",
        ) +
        code(COMPOSE, t("Datei kopieren", "Copy file")) +
        p(
          `<b>Welche Version du bekommst:</b> Bis zur fertigen ${FINISHED} ist <code>latest</code> der neueste Entwicklungsstand. Möchtest du genau die Testversion, schreib in der Datei <code>${RELEASE.version}</code> statt <code>latest</code>. Dieser Stand ändert sich nicht mehr.`,
          `<b>Which version you get:</b> Until the finished ${FINISHED}, <code>latest</code> is the newest state of development. If you want exactly the test version, write <code>${RELEASE.version}</code> in the file in place of <code>latest</code>. That version never changes.`,
        ) +
        `<div class="warn" role="note"><p><b>${t("Bevor du startest", "Before you start")}</b></p>${list(
          [
            "<b>Der Docker-Socket macht Loge so mächtig wie root.</b> Wer das Panel steuert, steuert den ganzen Rechner. Gib dem Panel darum ein eigenes Passwort, das du sonst nirgends benutzt.",
            "<b>The Docker socket makes Loge as powerful as root.</b> Whoever controls the panel controls the whole computer. So give the panel a password of its own that you use nowhere else.",
          ],
          [
            "<b>Öffne Port 8080 nicht ins Internet.</b> Leite ihn auch im Router nicht weiter.",
            "<b>Do not open port 8080 to the internet.</b> Do not forward it in your router either.",
          ],
          [
            `<b>Gemieteter Server?</b> Schreib in der Datei <code>"127.0.0.1:8080:8080"</code> statt <code>"8080:8080"</code>. Das Panel öffnest du dann von deinem Rechner aus mit <code>${TUNNEL}</code> unter <code>http://localhost:8080</code>. Sperre vor der Einrichtung in der Firewall des Anbieters alle eingehenden Ports ausser SSH, denn auch die Dienste haben eigene Ports. <a href="${DOCS}install.md#a-server-on-the-internet">So geht es genau</a> (Englisch).`,
            `<b>A rented server?</b> Write <code>"127.0.0.1:8080:8080"</code> in the file in place of <code>"8080:8080"</code>. You then open the panel from your own computer with <code>${TUNNEL}</code> at <code>http://localhost:8080</code>. Before the setup, block all incoming ports except SSH in your provider's firewall, because the services have ports of their own too. <a href="${DOCS}install.md#a-server-on-the-internet">The details</a>.`,
          ],
        )}</div>` +
        p(
          "Starte Loge in diesem Ordner. Der zweite Befehl zeigt dir den einmaligen Einrichtungscode, im Panel heisst er <b>Setup token</b>:",
          "Start Loge in that folder. The second command shows the one-time setup token:",
        ) +
        code("docker compose up -d\ndocker compose logs loge") +
        p(
          "Steht dort „permission denied“, setz <code>sudo</code> vor beide Befehle.",
          "If it says “permission denied”, put <code>sudo</code> in front of both commands.",
        ) +
        tip(
          "Loge legt die übrigen Container selbst an und bekommt dafür über den Docker-Socket Zugriff auf Docker. Container, die es nicht erstellt hat, stoppt oder löscht es nie.",
          "Loge creates the other containers itself, so the Docker socket gives it access to Docker. It never stops or removes a container it did not create.",
        ) +
        p(
          `Ohne Compose geht es auch, mit <a href="${DOCS}install.md#docker-run">docker run</a>. Mehr Details stehen in der <a href="${REPO}#run">Beschreibung auf GitHub</a> (beides Englisch).`,
          `It also works without Compose, with <a href="${DOCS}install.md#docker-run">docker run</a>. The <a href="${REPO}#run">README on GitHub</a> has more details.`,
        ),
    },
    {
      id: "account",
      title: t("Panel öffnen und Konto anlegen", "Open the panel and create your account"),
      body:
        p("Öffne im Browser die Adresse deines Servers mit Port 8080:", "In your browser, open your server's address with port 8080:") +
        code(`http://${ADDRESS}:8080`) +
        p(
          "Gib den Einrichtungscode ein und lege Benutzername und Passwort fest (mindestens 10 Zeichen). Mit diesem Konto meldest du dich im Panel und im Loge-Player an. Für die Jellyfin-Apps erstellt Loge ein eigenes Login.",
          "Enter the setup token and choose a user name and password (at least 10 characters). You use this account for the panel and the Loge player. Loge creates a separate login for the Jellyfin apps.",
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
        ) +
        p(
          "Bei <b>Quality</b> passt <b>1080p, sensible sizes</b> für die meisten. Darunter stehen die <b>Extras</b>, zum Beispiel Wünsche und Untertitel. Der Loge-Player aus der Demo ist noch eine Vorschau. In einer neuen Installation ist <b>Player</b> schon angekreuzt, eine bestehende bleibt, wie sie ist. Dort schaltest du ihn unter <b>Settings → What for</b> ein und klickst danach auf <b>Apply</b>.",
          "Under <b>Quality</b>, <b>1080p, sensible sizes</b> suits most people. Below it are the <b>Extras</b>, such as requests and subtitles. The Loge player from the demo is still a preview. In a new installation, <b>Player</b> is already ticked. An existing one stays as it is: there, switch it on under <b>Settings → What for</b> and then press <b>Apply</b>.",
        ) +
        shot("guide-server-extras", 580, t("Die Extras, auch Player ist angekreuzt", "The extras, with Player ticked as well")),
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
        ) + shot("guide-server-profiles", 1073, t("Profile anlegen in Loge", "Adding profiles in Loge")),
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
      title: t("Debrid-Konto und Quellen", "Debrid account and sources"),
      body:
        p(
          "Wähle <b>A debrid account I already have</b>, dann deinen Dienst, und füge den API-Schlüssel aus deinem Konto ein. Hast du noch kein Konto, führt dich <b>A new debrid account</b> Schritt für Schritt hin. <b>Check key</b> prüft den Schlüssel.",
          "Choose <b>A debrid account I already have</b>, pick your service and paste the API key from your account. If you have no account yet, <b>A new debrid account</b> takes you there step by step. <b>Check key</b> checks the key.",
        ) +
        shot("guide-server-sources", 928, t("Loge fragt nach dem Debrid-Konto", "Loge asks for your debrid account")) +
        p(
          `Ohne Debrid wählst du <b>No debrid account</b>. Downloads laufen dann über deine eigene Internetleitung. Was das bedeutet, steht in den <a href="${url("faq", "without")}">FAQ</a>. Es geht auch <a href="${url("faq", "own")}">nur mit eigenen Dateien</a>.`,
          `Without one, choose <b>No debrid account</b>. Downloads then run over your own internet connection. The <a href="${url("faq", "without")}">FAQ</a> explains what that means. You can also use <a href="${url("faq", "own")}">only your own files</a>.`,
        ) +
        p(
          "Unter <b>Your sources</b> ist nichts vorausgewählt. Hake an, was du verwenden willst, oder geh mit <b>Continue without a source</b> ohne Quelle weiter. Quellen kannst du später unter <b>Sources</b> ergänzen. Mit Quelle richtet <b>Continue and set up</b> alles ein.",
          "Under <b>Your sources</b>, nothing is picked in advance. Tick what you want to use, or go on without a source with <b>Continue without a source</b>. You can add sources later under <b>Sources</b>. With a source, <b>Continue and set up</b> does the rest.",
        ),
    },
    {
      id: "test",
      title: t("Testen und Fernseher verbinden", "Test and connect your TV"),
      body:
        p(
          "<b>Final test</b> prüft alle Dienste und spielt beim Streaming zur Probe einen gemeinfreien Film ab. Ohne Quelle entfällt der Film. Ist alles grün, klicke auf <b>Finish</b>. So kommt Loge auf den Fernseher:",
          "<b>Final test</b> checks every service and, with streaming, plays a public-domain film as a trial. Without a source, the film is left out. When everything is green, click <b>Finish</b>. To get Loge on your TV:",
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
          .join("")}</ol>` +
        p(
          `Den Loge-Player öffnest du im Browser unter <code>http://${ADDRESS}:8090</code>, wenn <b>Player</b> in Schritt 3 angekreuzt war.`,
          `Open the Loge player in a browser at <code>http://${ADDRESS}:8090</code>, if <b>Player</b> was ticked in step 3.`,
        ),
    },
    {
      id: "daily",
      plain: true,
      title: t("Im Alltag", "Everyday use"),
      body:
        list(
          [
            "<b>Ändern:</b> Unter <b>Settings</b> findest du alle Schritte wieder.",
            "<b>Change something:</b> All the steps are under <b>Settings</b>.",
          ],
          [
            "<b>Überblick:</b> <b>Services</b> zeigt den Zustand jedes Dienstes und das Login für die Apps.",
            "<b>Overview:</b> <b>Services</b> shows the state of every service and the login for apps.",
          ],
          [
            `<b>Entfernen:</b> Deine Filme bleiben dabei liegen. Die Schritte stehen <a href="${DOCS}uninstall.md">auf GitHub</a> (Englisch).`,
            `<b>Remove:</b> Your films stay where they are. The steps are <a href="${DOCS}uninstall.md">on GitHub</a>.`,
          ],
        ) +
        p(
          "<b>Aktualisieren:</b> Das Panel bietet nur fertige Versionen an. Einen neueren Entwicklungsstand oder eine neuere Testversion holst du selbst. Speichere zuerst eine Sicherung: <b>Updates → Download backup</b>. Steht in deiner Datei eine Testversion, trag dort die neue ein. Dann im Ordner mit der Datei:",
          "<b>Update:</b> The panel only offers finished releases. You fetch a newer state of development or a newer test version yourself. Save a backup first: <b>Updates → Download backup</b>. If your file names a test version, put the new one there. Then, in the folder with the file:",
        ) +
        code("docker compose pull\ndocker compose up -d") +
        p(
          `Klicke danach im Panel unter <b>Settings → Apply</b> auf <b>Apply</b>, damit die Dienste nachziehen. Hast du Loge mit <b>docker run</b> gestartet, gelten <a href="${DOCS}updates.md#updating-by-hand">diese Schritte</a> (Englisch).`,
          `After that, press <b>Apply</b> in the panel under <b>Settings → Apply</b>, so that the services follow. If you started Loge with <b>docker run</b>, use <a href="${DOCS}updates.md#updating-by-hand">these steps</a>.`,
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
  ["guide-server", "Loge Server", "server"],
  ["guide-desktop", "Loge Desktop", "laptop"],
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
