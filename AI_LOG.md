# AI usage log

This project used ChatGPT as a coding and learning assistant. I must review, test, understand and personalise every part before submission.

## Important prompts and how the answers were used

| Prompt / request | How it was used and what must be checked |
|---|---|
| Plan a one-page SDG local impact website using HTML, CSS and plain JavaScript. | Used to plan the original project structure and page sections. |
| Explain loading JSON with `fetch()`, rendering cards, filtering and sorting. | Used to implement the data loading and client-side exploration features. |
| Explain `map()`, `filter()`, `reduce()`, event delegation and `localStorage`. | Used in the record list, summary calculation and favourites feature. |
| Improve the visual design and add a theme toggle. | Used to add responsive theme styling and a saved light/dark preference. |
| Find genuine published information for Golbazar Ward 11. | A public groundwater monitoring log for Balkawa Ward 11, Tubewell TW-01 was located and its dated readings transcribed to `data.json`. The source and limitations are documented in `sources.md`. |

## Data provenance and limitations

The 33 entries in `data.json` are published monitoring readings from one monitoring point, Balkawa TW-01. They are not 33 different locations, not household surveys, and not measurements personally collected by the student. The source URL and the fields transcribed are documented in `sources.md`.

Ground-to-water depth is not a water-quality result and does not prove that water is safe to drink. The project was refocused from SDG 11 waste management to SDG 6 clean water and sanitation so the published dataset and project topic match.

If the assignment requires 15 records personally collected by the student, this secondary dataset does not satisfy that separate requirement. I must confirm with my instructor or conduct the required primary fieldwork.

## Work completed with AI assistance

- Built the HTML, CSS and JavaScript static website.
- Implemented JSON loading, search, filtering, sorting, favourites and a validated contribution form.
- Added a light/dark theme toggle.
- Transcribed and attributed 33 published water-level measurements for Balkawa TW-01.
- Updated project documentation to distinguish published secondary data from personal fieldwork.

## Work I must still do and verify myself

- Open the live website and test it on a phone and laptop.
- Test search, depth sorting, favourites, theme persistence and invalid/valid form inputs.
- Capture actual Chrome/Edge DevTools Network screenshots and record real response headers and cache behaviour in `NETWORK.md`.
- Run `nslookup aarifk1704.github.io` on my computer and paste the actual output into `NETWORK.md`.
- Run Lighthouse on the deployed website and save the genuine report; do not invent scores.
- Make at least one code change independently and write what I changed and understood.
- If required by the rubric, make meaningful commits on at least five separate days without backdating.

## One limitation / potentially unhelpful AI output

AI-generated code and transcribed public data can contain mistakes. I must compare the JSON values against the source page, test the website in a browser, and be able to explain the code during the viva.

## My own code change

To be completed by me after I make and understand an independent change.

## Viva preparation

I should be able to explain `fetch()`, JSON, `map()`, `filter()`, `reduce()`, DOM rendering, event delegation, form validation, `localStorage`, responsive CSS, Git commits, groundwater depth units, and the difference between a static site and a server-backed dynamic site.


## Additional interface work

- Added eight user-selectable colour themes and saved the preference in browser storage.
- Added a pie chart that recalculates from the currently visible depth records.
- Added a rule-based FAQ chatbot. It does not connect to a live agent or an AI API.
- Added official public contact details for Golbazar Municipality and Ward 11. These are municipal contacts, not support staff for this student website.
- Added a high-contrast theme, visible keyboard focus, responsive chart/chat layouts and reduced-motion support.

## Verification still required

The source files were reviewed for element IDs, theme options, chart hooks, and chatbot hooks. I have not run a real browser automation, cross-device test, or Lighthouse audit in this editing environment. The student must test the deployed site and record actual results rather than claiming unperformed tests.


## Correction after user testing

The previous version mistakenly displayed 33 dated readings from only one well as though they were a broad local dataset. Replaced that file with nine independently identified Golbazar monitoring wells, each linked to its own published source page. Updated cards to show the correct ward for each point, not a hard-coded Ward 11.

Also added cache-busting query strings to the CSS and JavaScript references, made the theme selector more visible, and added explicit chart/theme CSS overrides. The website now includes eight palette options and a depth-distribution pie chart for the visible records.

**Current limitation:** nine verified distinct monitoring points are included, not 15. The official directory lists additional points, but their measurement values were not included without source verification. The user should not present this as 15 distinct wells or as personal fieldwork.
