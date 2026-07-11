# Empty Chair

A one-way journal. You write to someone — living, gone, or just out of reach —
and there's no reply box, no chat thread. Once left, an entry can be read
again, but never edited. That's the whole idea.

This is a Progressive Web App (PWA): a website that installs to your home
screen like a native app on both Android and iOS, works offline, and
auto-updates itself every time you open it — no app store, no rebuilding, no
fees, ever.

## Try it locally right now

No install needed, just open a local server (browsers block some PWA features
on plain `file://`):

```
cd empty-chair
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Put it on your phone (free, permanent)

You need it hosted somewhere with `https://` for install-to-home-screen and
offline mode to work. Easiest free options, pick one:

**GitHub Pages** (free forever)
1. Create a new GitHub repo, push these files to it.
2. Repo Settings → Pages → set source to your main branch.
3. You'll get a URL like `https://yourname.github.io/empty-chair/`.

**Netlify / Vercel** (free tier, drag-and-drop)
1. Go to netlify.com (or vercel.com) → sign up free.
2. Drag the `empty-chair` folder onto the deploy page.
3. You get a live `https://...` URL in about 10 seconds.

Once it's live:
- **Android (Chrome)**: open the URL → tap the menu (⋮) → "Add to Home
  screen" / "Install app".
- **iOS (Safari)**: open the URL → tap the Share icon → "Add to Home Screen".

It'll now open full-screen from your home screen like any other app.

## How auto-updates work

The service worker (`service-worker.js`) always checks the network first for
your app files. Every time you open the app with a connection, it silently
fetches the latest version in the background — so if you ever update the code
and redeploy, everyone's app updates itself next time they open it. No store
review, no manual reinstall.

## Where your entries live

Everything is stored in `localStorage`, directly on your device — nothing is
sent to a server, because there is no server. That also means entries don't
sync across devices; each install has its own private set of letters.

## Customizing

- Change the palette in `style.css` (`:root` variables at the top).
- Change `GLOW_SPOTS` in `app.js` to reposition how the light gathers near the
  chair as entries accumulate.
- Bump `CACHE_VERSION` in `service-worker.js` any time you change files and
  redeploy, so the update propagates cleanly.
