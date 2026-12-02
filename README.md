<<<<<<< HEAD
# Nguyễn Tiến & Phương Hoa — Thiệp cưới online

An online wedding invitation for Nguyễn Tiến and Phương Hoa. Guests open a red-and-gold invitation card, which starts gentle background music and reveals the couple, both families, the wedding date with a live countdown, and the details of each ceremony.

## Features

- **Opening card** ("Mở thiệp") that starts the music on tap, with an option to view silently
- **Background music** — an original music-box waltz played in the browser, with a floating play/pause button
- **Couple & families** — Nhà trai / Nhà gái
- **Save the date** — weekday, date, countdown timer, and a month calendar with the day marked
- **Ceremonies** — Lễ Vu Quy, Lễ Thành Hôn, Tiệc Cưới, each with time, venue, directions, and "add to calendar"
- Watercolor peach-blossom and lotus artwork, served from the public assets

## Updating the details

Everything shown on the page is in **`src/lib/wedding.ts`**: names, parents, hometowns, the wedding date, the lunar date, each event's time, venue and address, and the music. Anything still set to `TBA` is shown as "Đang cập nhật" (being updated).

To use your own song instead of the built-in waltz, put an audio file in `public/music/` (for example `public/music/our-song.mp3`) and set `music.src` to `'/music/our-song.mp3'`. Only use music you have the rights to.

## Tech

TanStack Start (React 19), Tailwind CSS 4, Web Audio API, statically prerendered for GitHub Pages.

## Running locally

```bash
npm install
npm run dev
```

## Deploying to GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy-pages.yml` builds and publishes the static site whenever code is pushed to `main`.

1. Push this project to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Push to `main` or run **Deploy wedding invitation to GitHub Pages** from the **Actions** tab.
5. Once the workflow succeeds, open the Pages URL shown in the workflow run or in **Settings → Pages**.

The workflow configures the correct base path for both project repositories (`owner.github.io/repository/`) and user repositories (`owner.github.io/`).

## Still to do

- Fill in the real date, lunar date, parents' names, and venue addresses
- Optional: photo gallery, RSVP form, gift / bank-transfer section
=======
# WEDDING
>>>>>>> 7a4126e04e5df9800d7dbae1248bca141bdb36c8
