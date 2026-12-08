# Charlotte Crown Realtist Association website

Live site: https://charlotte-crown.netlify.app (Netlify project `charlotte-crown`).

Every change to the website is made **here on GitHub**, through a **pull request**. The `main`
branch is protected: nobody can save straight to it. Each change gets a private preview link first,
and when it is merged into `main` Netlify rebuilds the site and it is live in about a minute. There
is no separate website editor to log in to.

If a change has a mistake in it (a missing comma, a photo that isn't uploaded), the build stops
and the live site **stays on the last good version**. Netlify's deploy log says what to fix.

---

## The 30-second version

1. Open the file you want to change (table below).
2. Click the **pencil icon** (Edit this file) at the top right of the file.
3. Make the change.
4. Click **Commit changes…**, write a short note like "Add January meeting". GitHub picks
   **"Create a new branch for this commit and start a pull request"** for you. Click **Propose changes**,
   then **Create pull request**.
5. In about a minute Netlify adds a comment with a **Deploy Preview** link. Open it and check the change.
6. If it looks right, click **Merge pull request → Confirm merge**. The live site updates about a
   minute later.

> Need another fix on the same change? Edit the file again **on that same branch** (switch to it with
> the branch menu at the top left). The pull request and its preview update automatically.
>
> If the preview shows a red ✗ "Deploy failed", open **Details** to see the reason (usually a missing
> comma or photo). Nothing reaches the live site until the pull request is merged.

---

## Where everything lives

| To change… | Edit this file |
|---|---|
| Phone, email, address, social links, Join form link, header buttons | `src/data/site.json` |
| Menu (navigation) | `src/data/nav.json` |
| Executive board | `src/data/board.json` |
| Member directory (everyone, all professions) | `src/data/members.json` |
| Profession groups (names, order, descriptions) | `src/data/member-categories.json` |
| Committees and chairs | `src/data/committees.json` |
| Mission, purpose, member benefits | `src/data/about.json` |
| Sponsors (logos, pages) | `src/data/sponsors.json` |
| FAQ on the home page | `src/data/faq.json` |
| Testimonials (section appears once there is at least one) | `src/data/testimonials.json` |
| Gallery photos and videos | `src/data/gallery.json` |
| **Events** | one file per event in `src/content/events/` |
| Photos, flyers, logos | upload to `public/images/...` |

---

## Add an event

1. Go to `src/content/events/` and open `_TEMPLATE.md`. Copy everything in it.
2. Go back to `src/content/events/`, click **Add file → Create new file**.
3. Name it with the date first, e.g. `2027-01-15-january-business-meeting.md`.
4. Paste the template and fill it in. Keep the quotes around text.
5. Commit.

Events sort themselves. Once an event's date has passed it automatically moves to "Past events",
loses its Register button, and the home page countdown moves to the next one — no edit needed.

## Add or update a person

Each person in a directory file looks like this:

```json
{"name": "Jane Doe", "categories": ["real-estate"], "designation": "Real Estate Broker", "company": "Example Realty", "phone": "704-555-0100", "email": "jane@example.com", "website": "https://example.com", "photo": "/images/people/jane-doe.png", "sortName": "Doe"},
```

- **categories** decides which section(s) of the Members page the person appears in. Use one or more of:
  `real-estate`, `mortgage`, `service`, `attorney`, `contractor`, `insurance`, `title-investor`.
  Example for a broker who is also a contractor: `["real-estate", "contractor"]`.
- **sortName** is the last name, used to sort A–Z.
- The board (`board.json`) is separate: people on the board are listed in both files.

- Every entry is wrapped in `{ }` and separated from the next one by a **comma**. The last entry has no comma after it.
- Leave a field empty with `""` if you don't have it. No photo? Use `"photo": ""` and the card shows their initials.
- Websites must start with `https://` or `http://`.

## Upload a photo or flyer

1. Go to the folder (`public/images/people/`, `public/images/events/`, `public/images/sponsors/`).
2. **Add file → Upload files**, drag the image in, commit.
3. Use the path starting at `/images/...` in the data file, e.g. `/images/people/jane-doe.png`.

Use simple file names: lowercase, dashes instead of spaces.

---

## Forms

The **Contact**, **Become a Sponsor** and **Mailing list** forms are collected by Netlify Forms.
See submissions in Netlify → the site → **Forms**. Set up email notifications there
(Forms → Form notifications) so new messages go to Info@CharlotteCrown.Org.

The **Join or Renew** page shows the membership form from AssociationSphere
(`joinForm` in `src/data/site.json`).

---

## For developers

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # checks data files, then builds to dist/
```

Built with [Astro](https://astro.build). Hosted on Netlify, deployed from the `main` branch.
`scripts/check-data.mjs` runs before every build and stops it on broken data or missing images.
Old Squarespace URLs redirect to the new pages via `netlify.toml`.
