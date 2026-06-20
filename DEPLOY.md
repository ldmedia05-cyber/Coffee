# Brew & Bloom — Edit & Deploy Guide

This is a plain **Vite + React + Tailwind** static website. No server, no database
required. Everything is free.

---

## 1. How to edit your content (no coding)

All editable content lives in two plain files. Change these and the whole site updates.

- **`src/data/content.js`** — all text, links, address, hours, social links, and which
  image each section uses (hero, story, visit, footer, testimonials, headlines, etc.).
- **`src/data/products.js`** — your menu drinks (name, price, note, image).

**Images** live in **`public/images/`**. To change a photo:
1. Put a new image in `public/images/` (e.g. `menu-cortado.jpg`).
2. Either keep the same filename (it just replaces it), or point to the new name in
   the data file (e.g. `img: "/images/my-new-photo.jpg"`).

You never need to touch the files in `src/components/` to change words, prices, or photos.

---

## 2. Run it on your own computer (optional)

```bash
npm install      # one time, downloads dependencies
npm run dev      # starts a local preview at http://localhost:5173
npm run build    # produces the deployable site in /dist
```

---

## 3. Deploy free on Vercel

1. Push this repo to GitHub (already set up).
2. Go to https://vercel.com and sign in with GitHub (free **Hobby** plan).
3. Click **Add New… > Project**, then **Import** the `Coffee` repository.
4. Vercel auto-detects Vite (a `vercel.json` is included to be safe). Just click **Deploy**.
5. You'll get a live URL like `https://coffee-xxxx.vercel.app`.

### If Vercel says "commit author does not have access" (Hobby plan limit)
This happens when the latest commit was authored by someone not on your Vercel account.
Free fixes (pick one):
- **Make the repo public** on GitHub (Settings > General > Danger Zone > Change visibility), or
- **Push a commit authored by your own GitHub account** (even a tiny edit), then redeploy.

---

## 4. The newsletter signup form (free)

The signup box uses **Web3Forms** (free, no backend). To make it actually deliver emails:

1. Go to https://web3forms.com and get a free **Access Key** (just enter your email).
2. Add it as an environment variable named **`VITE_WEB3FORMS_KEY`**:
   - **Locally:** copy `.env.example` to `.env` and paste the key.
   - **On Vercel:** Project > Settings > Environment Variables > add `VITE_WEB3FORMS_KEY`,
     then **Redeploy** (environment variables only apply to new builds).

If you skip this, the form still works — it falls back to opening the visitor's email app.

> Note: variables must start with `VITE_` to be visible to the site, and you should only
> ever use **public** keys here. Never put secret keys in the code or the repo.

---

## 5. Verify your edits went live

1. Open `src/data/products.js` and change one price, e.g. `"$4.50"` to `"$9.99"` for the Cortado.
2. Commit and push to GitHub. Vercel rebuilds automatically (~1 minute).
3. Open your live URL and **hard-refresh** (Ctrl/Cmd + Shift + R).
4. The Cortado price should now read `$9.99`. Change it back the same way.

---

## Want a dashboard to edit content instead of files?

A free **Supabase** database can be added so you edit menu items in a web dashboard,
with automatic fallback to these data files if it's ever unavailable. Just ask and it
will be wired up with copy-paste setup instructions.
