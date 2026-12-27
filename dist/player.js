/* Adapted from Loge for the interactive website demo, December 2026. AGPL-3.0-only.
   Source: https://github.com/loge-media/website/tree/main/dist */
// The demo in the laptop: Loge's own player with fictional titles. Pages, sizes, wording and keys follow player/src in
// the loge repository (start-page.tsx, library-page.tsx, search.tsx, item.$id.tsx, watch.$id.tsx, controls.tsx).
// Uses en, t, $, all, read and save from app.js.
{
  const screen = $(".screen");
  // Lucide icons (ISC), the player's set
  const shapes = {
    back: "m12 19-7-7 7-7M19 12H5",
    check: "M20 6 9 17l-5-5",
    chevron: "m6 9 6 6 6-6",
    exitFull:
      "M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3",
    films:
      "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM7 3v18M3 7.5h4M3 12h18M3 16.5h4M17 3v18M17 7.5h4M17 16.5h4",
    full: "M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3",
    heart:
      "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
    info: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM12 16v-4M12 8h.01",
    layers:
      "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83zM2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
    loader: "M21 12a9 9 0 1 1-6.219-8.56",
    mute: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298zM22 9l-6 6M16 9l6 6",
    pause:
      "M15 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM6 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z",
    play: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
    search: "m21 21-4.34-4.34M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z",
    seekBack: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5",
    seekForward: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5",
    series:
      "m17 2-5 5-5-5M4 7h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z",
    star: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
    start:
      "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
    stop: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
    tracks: "m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6",
    volume:
      "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298zM16 9a5 5 0 0 1 0 6M19.364 18.364a9 9 0 0 0 0-12.728",
  };
  const glyph = (name, size = 20, weight = 2) =>
    `<svg class="i-${name}" aria-hidden="true" data-style="width:${size}px;height:${size}px" viewBox="0 0 24 24" fill="${["pause", "play", "star", "stop"].includes(name) ? "currentColor" : "none"}" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="${weight}"><path d="${shapes[name]}"/></svg>`;

  /** Put HTML in place. The site's CSP refuses style attributes, so `data-style` is applied from here. */
  const draw = (box, html) => {
    box.innerHTML = html;
    for (const el of box.querySelectorAll("[data-style]"))
      el.style.cssText = el.dataset.style;
  };

  // ---------------------------------------------------------------- titles
  // The numbers are the media files' names. `lines`: subtitles, evenly spread over the clip.
  const sciFi = t("Science-Fiction", "Science fiction");
  const titles = {
    0: {
      name: "Orbit",
      year: 2026,
      genre: sciFi,
      rating: 8.1,
      versions: ["4K HDR10", "1080p"],
      text: t(
        "Allein am Rand eines glühenden Planeten wartet Ada Voss auf das Signal zur Rückkehr. Die nächste Finsternis dauert nur fünfzehn Sekunden.",
        "Alone at the edge of a burning planet, Ada Voss waits for the signal to come home. The next eclipse lasts just fifteen seconds.",
      ),
      lines: [
        ["Station, hört ihr mich?", "Station, do you read me?"],
        ["Der Schatten kommt näher.", "The shadow is getting closer."],
        ["Jetzt. Genau jetzt.", "Now. Right now."],
      ],
    },
    1: {
      name: "Neon Rain",
      year: 2025,
      genre: "Neo-Noir",
      rating: 7.6,
      text: t(
        "Eine Taxifahrt durch eine Stadt, die nie schläft. Und ein Fahrgast, der nicht sagt, wohin.",
        "A taxi ride through a city that never sleeps. And a passenger who won't say where to.",
      ),
      lines: [
        ["Wohin soll's gehen?", "Where to?"],
        ["Einfach geradeaus.", "Just keep going straight."],
        ["Bis die Lichter aufhören.", "Until the lights end."],
      ],
    },
    2: {
      name: "Valle Verde",
      year: 2024,
      genre: "Drama",
      rating: 7.9,
      still: true,
      text: t(
        "Ein Sommer auf der Alp, in dem nichts passiert und trotzdem alles anders wird.",
        "A summer on the alp where nothing happens, and still everything changes.",
      ),
      lines: [
        ["Hörst du das?", "Do you hear that?"],
        ["Nein. Nichts.", "No. Nothing."],
        ["Eben.", "Exactly."],
      ],
    },
    3: {
      name: "Northwatch",
      year: 2026,
      genre: "Mystery",
      rating: 8.4,
      episodes: [3, 5],
      text: t(
        "Seit Wochen sendet der Leuchtturm ein Zeichen, das niemand bestellt hat. Jemand auf dem Festland antwortet.",
        "For weeks the lighthouse has been sending a signal nobody asked for. Someone on the mainland answers.",
      ),
    },
    4: {
      name: "Dust Run",
      year: 2023,
      genre: "Action",
      rating: 7.2,
      still: true,
      text: t(
        "Ein altes Rennauto, eine lange Strasse und genau ein Versuch.",
        "An old race car, a long road and exactly one attempt.",
      ),
      lines: [
        ["Noch eine Kurve.", "One more bend."],
        ["Das hast du vorhin auch gesagt.", "That's what you said before."],
        ["Diesmal stimmt es.", "This time it's true."],
      ],
    },
  };
  const episodes = {
    3: {
      name: t("Das Signal", "The Signal"),
      lines: [
        ["Da ist es wieder.", "There it is again."],
        ["Dreimal kurz, einmal lang.", "Three short, one long."],
        ["Das ist kein Code von uns.", "That's not one of our codes."],
      ],
    },
    5: {
      name: t("Morgenrot", "First Light"),
      lines: [
        ["Es wird hell.", "It's getting light."],
        ["Und sie antworten immer noch.", "And they're still answering."],
        ["Mach das Licht aus.", "Turn off the light."],
      ],
    },
  };
  const films = [0, 1, 2, 4];
  const seriesId = 3;
  const isEpisode = (id) => id in episodes;
  // Clip 3 is episode 1 of title 3: a clip's title is the film itself or the series.
  const titleOf = (id) => titles[isEpisode(id) ? seriesId : id];
  const art = (id) => (isEpisode(id) ? seriesId : id) + ".webp";
  const seconds = (id) => (id === 0 ? 15 : 16);
  const episodeLabel = (id) =>
    t("S1 · F", "S1 · E") + (titles[seriesId].episodes.indexOf(id) + 1);
  const library = t("Bibliothek", "Library");
  const versionsOf = (title) => title.versions ?? ["1080p"];
  const decimal = (n) => (en ? String(n) : String(n).replace(".", ","));

  // ---------------------------------------------------------------- state
  const progress = read("progress", {});
  const favourites = new Set(read("saved", []).filter((id) => titles[id]));
  let view = { page: "start" };
  let sort = "added";
  let version = 0;
  let subtitle = "";
  let player = null;
  let openMenu = null;

  // ---------------------------------------------------------------- pieces
  const words = {
    play: t("Abspielen", "Play"),
    resume: t("Fortsetzen", "Resume"),
    favourite: t("Favorit", "Favourite"),
    subtitles: t("Untertitel", "Subtitles"),
    search: t("Suche", "Search"),
    searchLabel: t("Filme und Serien suchen", "Search films and series"),
    nav: t("Hauptnavigation", "Main navigation"),
  };
  const pages = [
    ["start", "Start"],
    ["films", t("Filme", "Films")],
    ["series", t("Serien", "Series")],
  ];
  const link = (page, cls, body, extra = "") =>
    `<button type="button" class="${cls}" data-go="${page}" ${view.page === page ? 'aria-current="page"' : ""} ${extra}>${body}</button>`;
  const heading = (text, cls, level = 4) =>
    `<div class="${cls}" role="heading" aria-level="${level}">${text}</div>`;
  const bar = (id) =>
    progress[id]
      ? `<span class="ap-progress"><i data-style="width:${Math.round((100 * progress[id]) / seconds(id))}%"></i></span>`
      : "";
  const poster = (id) =>
    `<button type="button" class="ap-poster" data-item="${id}"><span class="ap-art"><img src="${id}.webp" alt="" ${id === 0 ? 'data-style="object-position:78%"' : ""}>${favourites.has(id) ? `<span class="ap-fav">${glyph("heart", 14)}</span>` : ""}${titles[id].episodes ? "" : bar(id)}</span><b>${titles[id].name}</b><small>${titles[id].year}</small></button>`;
  const wide = (id, inSeries) => {
    const label = isEpisode(id)
      ? inSeries
        ? [episodes[id].name, episodeLabel(id)]
        : [titleOf(id).name, `${episodeLabel(id)} · ${episodes[id].name}`]
      : [titleOf(id).name, titleOf(id).year];
    return `<button type="button" class="ap-wide" data-watch="${id}"><span class="ap-art"><img src="${art(id)}" alt=""><span class="ap-over"><span>${glyph("play")}</span></span>${bar(id)}</span><b>${label[0]}</b><small>${label[1]}</small></button>`;
  };
  const row = (title, cards, all = "") =>
    `<div class="ap-row"><div class="ap-row-head">${heading(title, "ap-h2")}${all ? `<button type="button" data-go="${all}" aria-label="${title}: ${t("Alle", "All")}">${t("Alle", "All")}</button>` : ""}</div><div class="ap-cards">${cards.join("")}</div></div>`;
  const playButton = (id, small = "") =>
    `<button type="button" class="ap-btn ap-primary ap-hero-btn" data-watch="${id}">${glyph("play", 21)}<span>${progress[id] && small !== episodeLabel(id) ? words.resume : words.play}${small ? `<small>${small}</small>` : ""}</span></button>`;
  const choice = (kind, value, checked, body) =>
    `<button type="button" role="menuitemradio" tabindex="-1" aria-checked="${checked}" data-${kind}="${value}">${glyph("check", 16)}<span>${body}</span></button>`;
  const versionMenu = (title) =>
    versionsOf(title)
      .map((v, i) => choice("version", i, i === version, `${library} · ${v}`))
      .join("");

  // ---------------------------------------------------------------- pages
  const views = {
    start() {
      const started = [0, 1, 3, 5, 2, 4].filter((id) => progress[id]);
      const id = started[0] ?? 0;
      const title = titleOf(id);
      return `<div class="ap-hero ap-hero-start"><img src="${art(id)}" alt=""><div>
        <span class="ap-eyebrow">${started.length ? t("Weiterschauen", "Continue watching") : t("Neu in der Bibliothek", "New in the library")}</span>
        ${heading(title.name, "ap-display", 3)}
        <span class="ap-meta">${isEpisode(id) ? `${episodeLabel(id)} · ${episodes[id].name}` : title.year}</span>
        <span class="ap-text">${title.text}</span>
        <div class="ap-actions">${playButton(id)}<button type="button" class="ap-btn ap-glass ap-stretch" data-item="${isEpisode(id) ? seriesId : id}">${glyph("info", 21)}Details</button></div>
      </div></div>
      <div class="ap-rows">
        ${
          started.length
            ? row(
                t("Weiterschauen", "Continue watching"),
                started.map((i) => wide(i)),
              )
            : ""
        }
        ${row(t("Neue Filme", "New films"), films.map(poster), "films")}
        ${row(t("Neue Serien", "New series"), [poster(seriesId)], "series")}
      </div>`;
    },
    films: () => libraryPage(pages[1][1], films),
    series: () => libraryPage(pages[2][1], [seriesId]),
    search: () => `<div class="ap-head">${heading(words.search, "ap-h1", 3)}
      <label class="ap-search ap-glass">${glyph("search", 20, 1.8)}<input type="search" maxlength="60" aria-label="${t("Suchbegriff", "Search term")}" placeholder="${t("Filme und Serien", "Films and series")}"></label></div>
      <div class="ap-results" aria-live="polite"></div>`,
    item() {
      const { id } = view;
      const title = titles[id];
      const next =
        title.episodes?.find((e) => progress[e]) ?? title.episodes?.[0];
      const versions = versionsOf(title);
      const on = favourites.has(id);
      return `<div class="ap-hero"><img src="${id}.webp" alt=""><div>
        ${heading(title.name, "ap-display", 3)}
        <span class="ap-meta"><span>${title.year}${title.episodes ? " · " + t("Serie", "Series") : ""}</span><span class="ap-rating">${glyph("star", 14)}${decimal(title.rating)}</span><span class="ap-dim">${title.genre}</span></span>
        <span class="ap-text">${title.text}</span>
        <div class="ap-actions">
          ${title.episodes ? playButton(next, episodeLabel(next)) : playButton(id, `${library} · <span data-version-name>${versions[version]}</span>`)}
          ${versions.length > 1 ? `<div class="ap-anchor"><button type="button" class="ap-btn ap-glass" aria-haspopup="menu" aria-expanded="false" aria-label="Version: ${versions.length} ${t("Versionen", "versions")}">Version <span class="ap-dim">${versions.length}</span>${glyph("chevron", 16)}</button><div class="ap-menu ap-menu-start" role="menu" aria-label="Version" hidden>${versionMenu(title)}</div></div>` : ""}
          <button type="button" class="ap-btn ap-glass" data-favourite="${id}" aria-pressed="${on}">${glyph("heart", 16)}${words.favourite}</button>
        </div>
        ${title.episodes ? "" : `<span class="ap-meta">${words.subtitles}: ${t("Deutsch, Englisch", "German, English")}</span>`}
      </div></div>
      <div class="ap-rows">${
        title.episodes
          ? `<div class="ap-row"><div class="ap-season"><span class="ap-btn ap-small ap-primary">${t("Staffel", "Season")} 1</span></div><div class="ap-cards">${title.episodes.map((e) => wide(e, true)).join("")}</div></div>`
          : row(
              t("Ähnliche Titel", "More like this"),
              films.filter((f) => f !== id).map(poster),
            )
      }</div>`;
    },
  };

  function libraryPage(name, ids) {
    const by = {
      added: () => 0,
      name: (a, b) => titles[a].name.localeCompare(titles[b].name),
      year: (a, b) => titles[b].year - titles[a].year,
      rating: (a, b) => titles[b].rating - titles[a].rating,
    };
    const sorts = [
      ["added", t("Neueste", "Newest")],
      ["name", "A–Z"],
      ["year", t("Jahr", "Year")],
      ["rating", t("Bewertung", "Rating")],
    ];
    return `<div class="ap-head">${heading(name, "ap-h1", 3)}
      <div class="ap-sorts" role="group" aria-label="${t("Sortieren nach", "Sort by")}">${sorts.map(([key, label]) => `<button type="button" class="ap-btn ap-small ${key === sort ? "ap-primary" : "ap-glass"}" data-sort="${key}" aria-pressed="${key === sort}">${label}</button>`).join("")}<span>${ids.length} ${t("Titel", ids.length === 1 ? "title" : "titles")}</span></div></div>
      <div class="ap-grid">${[...ids].sort(by[sort]).map(poster).join("")}</div>`;
  }

  function showResults(query) {
    const q = query.trim().toLowerCase();
    const box = screen.querySelector(".ap-results");
    const found = [...films, seriesId].filter((id) =>
      [titles[id].name, titles[id].genre].join(" ").toLowerCase().includes(q),
    );
    if (q.length >= 2 && found.length) {
      draw(
        box,
        heading(t("In deiner Bibliothek", "In your library"), "ap-h2") +
          `<div class="ap-grid">${found.map(poster).join("")}</div>`,
      );
    } else {
      box.textContent =
        q.length < 2
          ? t(
              "Mindestens zwei Buchstaben eingeben.",
              "Type at least two letters.",
            )
          : t(
              `Nichts gefunden für «${query.trim()}».`,
              `Nothing found for “${query.trim()}”.`,
            );
    }
  }

  /** Draw a page; with `keep`, the same page again: scroll position and focus stay. */
  function show(next, keep) {
    const before = screen.querySelector(".ap-scroll")?.scrollTop ?? 0;
    openMenu = null;
    view = next;
    const account = `<span class="ap-avatar" aria-hidden="true">M</span>`;
    draw(
      screen,
      `<div class="ap-scroll" tabindex="-1">${views[view.page]()}</div>
      <div class="ap-bar"><button type="button" class="ap-brand" data-go="start" aria-label="Loge – Start"><span class="ap-mark"></span>Loge</button>
        <div class="ap-nav ap-glass" role="navigation" aria-label="${words.nav}">${pages.map(([page, name]) => link(page, "", name)).join("")}</div>
        <div class="ap-tools">${link("search", "ap-round ap-glass", glyph("search", 17, 1.8), `aria-label="${words.searchLabel}"`)}${account}</div></div>
      <div class="ap-tabs" role="navigation" aria-label="${words.nav}">${[...pages, ["search", words.search]].map(([page, name]) => link(page, "", glyph(page, 23, 1.8) + name)).join("")}</div>`,
    );
    const scroll = screen.querySelector(".ap-scroll");
    const top = screen.querySelector(".ap-bar");
    scroll.onscroll = () =>
      top.classList.toggle("scrolled", scroll.scrollTop > 8);
    if (keep) scroll.scrollTop = before;
    if (view.page === "search") {
      const input = scroll.querySelector("input");
      input.value = view.query ?? "";
      input.oninput = () => {
        view.query = input.value;
        showResults(input.value);
      };
      showResults(input.value);
    }
  }

  function go(next) {
    show(next);
    (
      screen.querySelector(".ap-search input") ??
      screen.querySelector(".ap-scroll")
    ).focus({ preventScroll: true });
  }

  // ---------------------------------------------------------------- watch
  // 152 → "2:32"
  const clock = (s) =>
    `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  function subtitleUrl(lines, lang, length) {
    const at = (s) => `00:${s.toFixed(3).padStart(6, "0")}`;
    const part = length / lines.length;
    // Above the controls, about 100px high, also on a small screen
    const height = Math.min(76, Math.floor(92 - 10000 / screen.clientHeight));
    const cues = lines.map(
      (line, i) =>
        `${at(i * part + 0.5)} --> ${at((i + 1) * part - 0.5)} line:${height}%\n${line[lang]}`,
    );
    return URL.createObjectURL(
      new Blob(["WEBVTT\n\n" + cues.join("\n\n")], { type: "text/vtt" }),
    );
  }

  function watch(id) {
    player?.close();
    const from = view.page === "watch" ? view.from : view;
    const title = titleOf(id);
    const versions = isEpisode(id) ? ["1080p"] : versionsOf(title);
    if (!versions[version]) version = 0;
    view = { page: "watch", id, from };
    openMenu = null;
    const name = isEpisode(id)
      ? `${title.name} · ${episodeLabel(id)} · ${episodes[id].name}`
      : title.name;
    const lines = (isEpisode(id) ? episodes[id] : title).lines;
    const tracks = ["de", "en"].map((lang, i) => [
      lang,
      subtitleUrl(lines, i, seconds(id)),
    ]);
    const control = (key, label, icons, extra = "") =>
      `<button type="button" class="ap-ctl" data-ctl="${key}" aria-label="${label}" title="${label}" ${extra}>${icons}</button>`;
    const menu = (key, label, icons, body) =>
      `<div class="ap-anchor">${control(key, label, icons, 'aria-haspopup="menu" aria-expanded="false"')}<div class="ap-menu" role="menu" aria-label="${label}" hidden>${body}</div></div>`;
    const clip = id || "orbit";
    const file = title.still
      ? `<source src="${id}.mp3" type="audio/mpeg">`
      : `<source src="${clip}.mp4" type="video/mp4"><source src="${clip}.webm" type="video/webm">`;

    draw(
      screen,
      `<div class="ap-watch paused" tabindex="-1" ${title.still ? `data-style="background-image:url(${id}.webp)"` : ""}>
      <video playsinline>${file}${tracks.map(([lang, url]) => `<track kind="subtitles" srclang="${lang}" src="${url}">`).join("")}</video>
      <div class="ap-tap"></div>
      <div class="ap-big">${glyph("play", 36)}</div>
      <div class="ap-top ap-ui">
        <button type="button" data-ctl="back" aria-label="${t("Zurück", "Back")}">${glyph("back")}</button>
        <div><b>${name}</b><small>${library} · <span data-version-name>${versions[version]}</span> · ${t("Direkt", "Direct")}</small></div>
      </div>
      <div class="ap-bottom ap-ui">
        <div class="ap-seek"><span>0:00</span><input type="range" min="0" max="${seconds(id)}" step="0.1" value="0" aria-label="Position"><span></span></div>
        <div class="ap-controls">
          ${control("seekBack", t("10 Sekunden zurück", "10 seconds back"), glyph("seekBack"))}
          <button type="button" class="ap-play" data-ctl="play" aria-label="${words.play}">${glyph("play") + glyph("pause")}</button>
          ${control("seekForward", t("10 Sekunden vor", "10 seconds forward"), glyph("seekForward"))}
          ${control("back", t("Stopp", "Stop"), glyph("stop", 18))}
          <div class="ap-volume">${control("mute", t("Stumm", "Mute"), glyph("volume") + glyph("mute"))}<input type="range" min="0" max="100" value="100" aria-label="${t("Lautstärke", "Volume")}"></div>
          <span class="ap-space"></span>
          ${menu(
            "tracks",
            t("Ton und Untertitel", "Audio and subtitles"),
            glyph("tracks"),
            `<div class="ap-label">${words.subtitles}</div>` +
              [
                ["", t("Aus", "Off")],
                ["de", t("Deutsch", "German")],
                ["en", t("Englisch", "English")],
              ]
                .map(([lang, label]) =>
                  choice("subtitle", lang, lang === subtitle, label),
                )
                .join(""),
          )}
          ${versions.length > 1 ? menu("version", "Version", glyph("layers"), versionMenu(title)) : ""}
          ${control("full", t("Vollbild", "Full screen"), glyph("full") + glyph("exitFull"))}
        </div>
      </div>
      <div class="ap-status" role="status"></div>
    </div>`,
    );

    const box = screen.firstElementChild;
    const video = box.querySelector("video");
    const [seek, volume] = box.querySelectorAll("input");
    const [elapsed, left] = box.querySelectorAll(".ap-seek span");
    const status = box.querySelector(".ap-status");
    const button = (key) => box.querySelector(`[data-ctl="${key}"]`);
    let hideTimer;
    let waitTimer;
    let switching = false;
    let scrubbing = false;
    let closed = false;

    const label = (el, text) => {
      el.setAttribute("aria-label", text);
      if (el.title) el.title = text;
    };
    const say = (text) => {
      clearTimeout(waitTimer);
      box.classList.toggle("waiting", Boolean(text));
      draw(status, text ? glyph("loader") + text : "");
    };
    // Controls: shown on every sign of life, gone after 3 s of playback
    function poke() {
      box.classList.remove("idle");
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (!video.paused && !openMenu) box.classList.add("idle");
      }, 3000);
    }
    function sync() {
      const length = video.duration || seconds(id);
      if (!scrubbing) {
        seek.max = length;
        seek.value = video.currentTime;
      }
      const now = Number(seek.value);
      elapsed.textContent = clock(now);
      left.textContent = "-" + clock(Math.ceil(Math.max(0, length - now)));
      seek.setAttribute("aria-valuetext", clock(now));
      box.classList.toggle("paused", video.paused);
      label(button("play"), video.paused ? words.play : "Pause");
      const silent = video.muted || video.volume === 0;
      volume.value = silent ? 0 : video.volume * 100;
      button("mute").classList.toggle("on", silent);
      label(
        button("mute"),
        video.muted ? t("Ton an", "Unmute") : t("Stumm", "Mute"),
      );
    }
    function remember() {
      if (closed || switching || !video.readyState) return;
      const at = video.currentTime;
      if (video.ended || at < 0.4 || at > video.duration - 0.4)
        delete progress[id];
      else progress[id] = at;
      save("progress", progress);
    }
    const start = () => video.play().catch(sync);
    function toggle() {
      if (switching) return;
      video.paused ? start() : video.pause();
      poke();
    }
    function seekBy(delta) {
      const end = (video.duration || seconds(id)) - 0.1;
      video.currentTime = Math.max(0, Math.min(end, video.currentTime + delta));
      poke();
    }
    function setVolume(value) {
      video.volume = Math.max(0, Math.min(1, value));
      poke();
    }
    function toggleFull() {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (screen.requestFullscreen)
        screen.requestFullscreen().catch(() => {});
      else video.webkitEnterFullscreen?.();
      poke();
    }
    function showSubtitle() {
      for (const track of video.textTracks)
        track.mode = track.language === subtitle ? "showing" : "disabled";
    }
    const actions = {
      play: toggle,
      seekBack: () => seekBy(-10),
      seekForward: () => seekBy(10),
      back: leave,
      full: toggleFull,
      mute() {
        video.muted = !video.muted;
        poke();
      },
    };

    video.addEventListener(
      "loadedmetadata",
      () => {
        if (progress[id]) video.currentTime = progress[id];
        say("");
        sync();
      },
      { once: true },
    );
    for (const event of ["play", "playing", "durationchange", "volumechange"])
      video.addEventListener(event, sync);
    video.addEventListener("timeupdate", () => {
      if (!switching) say("");
      sync();
      remember();
    });
    video.addEventListener("pause", () => {
      sync();
      poke();
    });
    video.addEventListener("ended", remember);
    video.addEventListener("waiting", () => {
      clearTimeout(waitTimer);
      waitTimer = setTimeout(() => say(t("Lädt …", "Loading …")), 2500);
    });
    // The last <source> failing means that none can be played.
    video.querySelector("source:last-of-type").addEventListener("error", () => {
      say("");
      status.textContent = t(
        "Das lässt sich nicht abspielen.",
        "This can't be played.",
      );
    });

    // Scrubbing shows the time and seeks on release.
    seek.addEventListener("input", () => {
      scrubbing = true;
      sync();
      poke();
    });
    seek.addEventListener("change", () => {
      video.currentTime = Number(seek.value);
      scrubbing = false;
      sync();
    });
    volume.addEventListener("input", () => {
      video.volume = volume.value / 100;
      video.muted = video.volume === 0;
      poke();
    });
    const tap = box.querySelector(".ap-tap");
    tap.addEventListener("click", (e) => {
      // A tap on a phone shows or hides the controls; a click on the picture plays or pauses.
      if (e.pointerType !== "touch") toggle();
      else if (video.paused || box.classList.contains("idle")) poke();
      else box.classList.add("idle");
    });
    tap.addEventListener("dblclick", toggleFull);
    box.querySelector(".ap-big").addEventListener("click", toggle);
    box.addEventListener("click", (e) => {
      actions[e.target.closest("[data-ctl]")?.dataset.ctl]?.();
    });
    box.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse") poke();
    });
    box.addEventListener("focusin", poke);
    // The player's keys, only while the demo has the focus: the page keeps its own scrolling.
    box.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (openMenu || e.target.matches("input")) return;
      const keys = {
        k: toggle,
        j: actions.seekBack,
        l: actions.seekForward,
        arrowleft: actions.seekBack,
        arrowright: actions.seekForward,
        arrowup: () => setVolume(video.volume + 0.1),
        arrowdown: () => setVolume(video.volume - 0.1),
        m: actions.mute,
        f: toggleFull,
        escape: leave,
      };
      // Space presses the focused button, as everywhere on the page; on the picture it plays or pauses.
      if (e.target === box) keys[" "] = toggle;
      const action = keys[e.key.toLowerCase()];
      if (!action || (e.key === "Escape" && document.fullscreenElement)) return;
      e.preventDefault();
      action();
    });

    player = {
      poke,
      remember,
      showSubtitle,
      syncFull() {
        const on = document.fullscreenElement === screen;
        button("full").classList.toggle("on", on);
        label(
          button("full"),
          on
            ? t("Vollbild beenden", "Exit full screen")
            : t("Vollbild", "Full screen"),
        );
        poke();
      },
      // Another version is a new stream: a short wait, then on from the same position.
      switchStream() {
        remember();
        switching = true;
        video.pause();
        say(t("Wird vorbereitet …", "Getting ready …"));
        setTimeout(() => {
          switching = false;
          if (closed) return;
          say("");
          start();
        }, 900);
      },
      close() {
        remember();
        closed = true;
        clearTimeout(hideTimer);
        clearTimeout(waitTimer);
        video.pause();
        video.querySelectorAll("source").forEach((s) => s.remove());
        video.load();
        tracks.forEach(([, url]) => URL.revokeObjectURL(url));
        if (document.fullscreenElement === screen) document.exitFullscreen();
        player = null;
      },
    };
    say(t("Wird vorbereitet …", "Getting ready …"));
    showSubtitle();
    sync();
    poke();
    box.focus({ preventScroll: true });
    start();
  }

  // Back and Stop lead to where the player was opened, now with the new position.
  function leave() {
    const { id, from } = view;
    player.close();
    show(from);
    (
      screen.querySelector(`[data-watch="${id}"]`) ??
      screen.querySelector(".ap-scroll")
    ).focus({ preventScroll: true });
  }

  // ---------------------------------------------------------------- menus
  function closeMenu(refocus) {
    if (!openMenu) return;
    const { menu, button } = openMenu;
    openMenu = null;
    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
    if (refocus) button.focus({ preventScroll: true });
    player?.poke();
  }

  screen.addEventListener("click", (e) => {
    const el = e.target.closest("button");
    if (!el || !screen.contains(el)) return;
    const { go: page, item, watch: clip, sort: by, favourite } = el.dataset;
    if (page) go({ page });
    else if (item) {
      version = 0;
      go({ page: "item", id: Number(item) });
    } else if (clip) watch(Number(clip));
    else if (by) {
      sort = by;
      show(view, true);
      screen.querySelector(`[data-sort="${by}"]`).focus();
    } else if (favourite) {
      const id = Number(favourite);
      favourites.has(id) ? favourites.delete(id) : favourites.add(id);
      save("saved", [...favourites]);
      el.setAttribute("aria-pressed", String(favourites.has(id)));
    } else if (el.getAttribute("aria-haspopup")) {
      const menu = el.nextElementSibling;
      if (openMenu?.menu === menu) return closeMenu(true);
      closeMenu(false);
      openMenu = { menu, button: el };
      menu.hidden = false;
      el.setAttribute("aria-expanded", "true");
      menu.querySelector("button").focus({ preventScroll: true });
      player?.poke();
    } else if (el.getAttribute("role") === "menuitemradio") {
      const changed = el.getAttribute("aria-checked") === "false";
      el.parentElement
        .querySelectorAll("button")
        .forEach((b) => b.setAttribute("aria-checked", String(b === el)));
      closeMenu(true);
      if (!changed) return;
      if ("subtitle" in el.dataset) {
        subtitle = el.dataset.subtitle;
        player.showSubtitle();
      } else {
        version = Number(el.dataset.version);
        const title = titles[view.id];
        screen.querySelector("[data-version-name]").textContent =
          versionsOf(title)[version];
        player?.switchStream();
      }
    }
  });
  screen.addEventListener(
    "keydown",
    (e) => {
      if (!openMenu) return;
      const items = [...openMenu.menu.querySelectorAll("button")];
      const at = items.indexOf(document.activeElement);
      const next = {
        ArrowDown: (at + 1) % items.length,
        ArrowUp: (at - 1 + items.length) % items.length,
        Home: 0,
        End: items.length - 1,
      }[e.key];
      if (next !== undefined) {
        e.preventDefault();
        items[next].focus();
      } else if (e.key === "Escape" || e.key === "Tab") {
        // Closing the menu is all this key does: the player's own Escape would leave the film.
        e.stopPropagation();
        closeMenu(true);
      }
    },
    true,
  );
  document.addEventListener("pointerdown", (e) => {
    if (openMenu && !openMenu.menu.parentElement.contains(e.target))
      closeMenu(false);
  });
  document.addEventListener("fullscreenchange", () => player?.syncFull());
  window.addEventListener("pagehide", () => player?.remember());

  $("[data-demo]").onclick = () => {
    player?.close();
    show({ page: "start" });
    watch(0);
    screen.scrollIntoView({ block: "center" });
  };
  show(view);
}
