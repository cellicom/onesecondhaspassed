# One Second Has Passed - Useless Web

**Live: https://onesecondhaspassed.vercel.app**

## What it is
A deliberately useless web app, inspired by Dio Brando's time counting in *JoJo's Bizarre Adventure*.

## What it is for
Nothing. Open it and it tells you, in English words, how many seconds have passed since you arrived:
*"one second has passed."*, *"two seconds have passed."*, and so on.

You can also:
- turn the floating "menacing" symbols on and off
- share the link with your friends (or copy it, if the browser has no share menu)
- read the disclaimer, privacy notes and licenses in the About dialog

## Built with
[Vue 3](https://vuejs.org), [Quasar 2](https://quasar.dev) (Vite), [number-to-words](https://www.npmjs.com/package/number-to-words),
Apache Cordova for the Android app, hosted on Vercel with Vercel Web Analytics.

## Development
Requires Node.js 22.22 or newer.

```bash
npm install     # install dependencies
npm run dev     # development server on http://localhost:8080
npm run lint    # lint
npm run build   # production build in dist/spa
```

See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-file).

## License
The project is free to use as is; a credit is appreciated. See [LICENSE](LICENSE).

## Disclaimer
Unofficial, non-commercial fan project. *JoJo's Bizarre Adventure* and its characters and artwork belong to
Hirohiko Araki / Lucky Land Communications, Shueisha and the JoJo's animation production committee
(animation by David Production). Not affiliated with or endorsed by them.
Full disclaimer and third-party licenses are in the app's About dialog ([AboutDialog.vue](src/components/AboutDialog.vue)).
