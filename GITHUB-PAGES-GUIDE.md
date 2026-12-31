# Maison Lujain — Visual Studio Code and GitHub guide

This six-page website uses plain HTML, CSS, and JavaScript. No install or build step is needed.

## Open the website in Visual Studio Code

1. Download and unzip `maison-lujain-website-v2.zip`.
2. In Visual Studio Code, choose **File → Open Folder…** and select the unzipped `maison-lujain-website-v2` folder.
3. Open `index.html` in the file list. To view it in a browser, double-click `index.html` on your computer, or use the optional **Live Server** extension.

## Upload the website to GitHub without terminal commands

1. Sign in at [GitHub](https://github.com). Click **+ → New repository**, name it `maison-lujain`, then choose **Create repository**.
2. On the new repository page, choose **Add file → Upload files**.
3. Open the unzipped `maison-lujain-website-v2` folder on your computer. Select everything inside it, including `index.html`, all the other `.html` pages, `style.css`, `app.js`, and the `assets` folder. Drag the selection to GitHub's upload area. Upload the contents, not the ZIP or the outer folder, so `index.html` is at the repository's top level.
4. Scroll down, enter a note such as `Add Maison Lujain website`, and click **Commit changes**.
5. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
6. After GitHub finishes publishing, the Pages screen shows the website address, usually `https://YOUR-USERNAME.github.io/maison-lujain/`.

You can also open the folder in VS Code and use Git if you already have it installed. The steps above use GitHub's upload screen and need no commands. GitHub Pages availability for private repositories depends on your GitHub plan.

## Included pages and files

- `index.html` — home
- `about.html` — Lujain's welcome and the bakery story
- `menu.html` — products and category filters
- `gallery.html` — bakery photos
- `testimonials.html` — customer reviews
- `contact.html` — browser-side form validation
- `style.css` — shared layout and styling
- `app.js` — mobile menu, product filters, and form checks
- `assets/` — included photos and favicon

The contact form is a demo and does not send messages. Prices, reviews, and business contact details are sample content; replace them with confirmed information before using the site for a real bakery.
