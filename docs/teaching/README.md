# Teaching library

The Workshops & Talks page is a compact public teaching overview. It no longer links its titles or details to the slides.

During `npm run dev`, a collapsed **Teaching library** appears at the bottom of that page. It contains all existing workshop and Computational Journalism session links. The server omits this library from production page data; it is not merely hidden with CSS. The catalogue is maintained in `src/lib/server/teaching.ts`.

## Materials

- [Designing for Small Screens](../../static/viz-slides/index.html) — website route `/viz-slides/#01`
- Climate Data Journalism — `/climate-slides/#01`
- Visual + Interactive Journalism — `/visual-interactive-slides_/#0`
- Computational Journalism — `/computational-journalism/#01`, followed by `/computational-journalism/session-2/#01`, `session-3`, `session-8`, `session-9`, `session-10`, `session-11` and `session-12`.

All existing slide files and routes remain intact. Direct URLs are still publicly accessible after deployment; removing discovery links is not password protection. No authentication has been added without a decision on the intended access model.

The former small-screen PDF and climate ZIP download placeholders did not correspond to files and are not offered in the library.
