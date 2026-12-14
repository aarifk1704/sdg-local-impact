# Golbazar Ward 11 — Local Impact Tracker

A student-built SDG 11 community information site focused on waste management, sanitation and public cleanliness in Golbazar Municipality, Ward No. 11, Siraha, Madhesh Province, Nepal.

## Project goal

Organise observations that the student personally collects in Ward 11 and help local people explore information by location and category. This is a student research project, not an official municipal monitoring system.

## Features

- Loads the records from `data.json` with the Fetch API.
- Search, category filtering and sorting.
- Summary values calculated from the currently visible records with `reduce()`.
- Favourite records stored in browser `localStorage`.
- Optional light/dark theme preference stored in `localStorage`.
- Official municipal ward-directory context identifies Ward 11 as Balkawa.
- Validated contribution form; new records are stored locally in the submitting browser.
- Responsive layout using CSS Grid and Flexbox, with semantic HTML and keyboard focus styles.

## Technologies

HTML5, CSS3 and plain JavaScript (ES6+). No frameworks or external JavaScript libraries.

## Run locally

Because the page uses `fetch()` to load JSON, do not open `index.html` directly with a `file://` URL. Start a local server, for example with the VS Code Live Server extension, then open the local HTTP address it provides.

## Deploy with GitHub Pages

1. Open this repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`, then save.
4. Wait for the deployment and open: https://aarifk1704.github.io/sdg-local-impact/

## Data integrity — important

The assignment requires at least 15 genuine local records collected by the student. The current `data.json` is deliberately an empty array. Public reference links and a possible published groundwater dataset are documented separately in `sources.md`; these have not been mislabelled as personal field observations. Add only observations personally checked in Ward 11, with at least five fields including a number and category. Document the source and collection date for every record in `sources.md`. Do not submit invented data as field research.

Submissions made through the website are saved only in the visitor's own browser using `localStorage`; they are not sent to GitHub or shared with other visitors. Transfer verified records into `data.json` yourself before final submission.

## Assignment evidence still to complete

- Collect and document 15+ genuine records.
- Capture your own DevTools screenshots and DNS output in `NETWORK.md`.
- Run Lighthouse on the deployed site and save the actual report as `lighthouse.png`.
- Update `AI_LOG.md` with your own code change and truthful reflections.
- Build a meaningful Git history over at least five different days, as required by the assignment.

## Links

- SDG 11: https://sdgs.un.org/goals/goal11
- Repository: https://github.com/aarifk1704/sdg-local-impact
- Live site (after Pages deployment): https://aarifk1704.github.io/sdg-local-impact/
