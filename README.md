# Loge website

The German and English pages for [loge-media.com](https://loge-media.com), including the interactive player demo, the Desktop and Server guides, and the FAQ. The [Loge application](https://github.com/loge-media/loge) lives in a separate repository.

## Preview

Open [dist/index.html](dist/index.html) directly in a browser. The files in `dist/` are the editable source. No bundler, account, application server or media library is required.

A web host should resolve extensionless URLs to the matching HTML files, serve `404.html` for unknown paths and support byte ranges for media playback. [worker.js](worker.js) provides range handling for the small demo clips on a Workers deployment with an `ASSETS` binding. Hosting configuration is separate. [dist/_headers](dist/_headers) sets the security headers, in the format Cloudflare reads. Its content security policy allows no inline scripts or styles, so keep both in files. Another host needs the same headers in its own configuration.

## Editing

- [site.js](dist/site.js) defines shared navigation, theme and language selection. [theme.js](dist/theme.js) applies the saved theme before the page appears.
- [app.js](dist/app.js) builds the homepage. [player.js](dist/player.js) and [player.css](dist/player.css) implement the in-page demo.
- [docs.js](dist/docs.js) and [faq.js](dist/faq.js) contain the guides and answers.
- [app-privacy.html](dist/app-privacy.html), [app-datenschutz.html](dist/app-datenschutz.html) (the apps), [privacy.html](dist/privacy.html), [datenschutz.html](dist/datenschutz.html) (this website) and [imprint.html](dist/imprint.html), [impressum.html](dist/impressum.html) hold their text in the page itself, so they can be read without JavaScript. The address `/app-privacy` must not change: the apps link to it. `[NAME]`, `[ADRESSE]`, `[E-MAIL]` and `[DATUM]` are placeholders, filled in only when the site is published. [support.html](dist/support.html) and [hilfe.html](dist/hilfe.html) are the support pages the app stores link to. Never commit the real details. The website's privacy page describes what the site and its host do: update it when the site starts to store, load or count something new.
- [release.js](dist/release.js) names the test version and its Desktop packages. Do not edit it: after a release is published, `node release.mjs v0.3.0-rc.1` writes it from that release's manifest and refuses anything that is not published or does not fit. Until then the Desktop guide says that there is no download yet.
- [security.txt](dist/.well-known/security.txt) says where to report a vulnerability. Renew its `Expires` date before it passes.

Check changes in both languages and themes, including the player controls on a narrow screen. The demo uses fictional titles, generated artwork and short synthetic clips. The guide screenshots show the Loge setup wizard with example data.

## Credits and licenses

The player demo adapts the [Loge player](https://github.com/loge-media/loge/tree/8a45718/player/src) for a smaller, embedded screen with a fictional catalogue. Its editable JavaScript and CSS are included here, under the [GNU AGPL version 3](dist/AGPL-3.0.txt). The guides illustrate the same project's setup interface.

- [Lucide and Feather icons](dist/lucide-LICENSE.txt) (ISC and MIT)
- [Geist](dist/geist-LICENSE.txt) and [Geist Mono](dist/geist-mono-LICENSE.txt) (SIL Open Font License 1.1)

These notices apply to their respective components. No additional license is granted here for other material.
