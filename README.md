# Christina Metcalf: Essayist, Author & Ghostwriter

A static, single-page author site hosted on GitHub Pages. It has no build step: edit `index.html` and push.

## Structure
- `index.html`: all content (essays, anthologies, books, ghostwriting, about, contact)
- `assets/css/styles.css`: design system (colors and fonts are in `:root`)
- `assets/js/main.js`: mobile menu, essay filter, inquiry form
- `assets/img/`: headshot and book covers

## Common edits
- **Add an essay:** copy an `<li>` inside `.essay-list`. Set `data-type` to `magazine`, `medium` or `substack`.
- **Add an anthology story:** copy an `<li class="anthology">`.
- **Inquiry form:** it currently opens the visitor's email app, addressed to christina@christinametcalf.com. To have submissions delivered directly, create a free [Formspree](https://formspree.io) form. Then add `action="https://formspree.io/f/XXXX" method="POST"` to `<form id="inquiry">` and remove the form handler in `main.js`.

## Custom domain
In the repo, go to Settings → Pages → Custom domain and enter the domain. Then, at the domain registrar:
- point the domain's `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
- point `www` with a `CNAME` record to `haydensmith8923.github.io`
