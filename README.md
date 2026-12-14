# Golbazar Municipality — Groundwater Watch

A student-built local information site presenting published groundwater-level readings from separately identified monitoring wells across Golbazar Municipality, Siraha, Madhesh Province, Nepal. The project is framed around **UN SDG 6: Clean Water and Sanitation**.

## Project goal

Make a dated local groundwater monitoring series easier to explore. This is a student information project, not an official municipal monitoring service and not a water-quality certification.

## Dataset and source attribution

- `data.json` contains **9 published readings from 9 separately identified monitoring wells** across Golbazar Municipality.
- Each record links to its own monitoring-point page in the Groundwater Monitoring System.
- The readings include ground-to-water depth and the opening-to-ground offset reported by the source system.
- These are one reading per identified well in this project dataset; they are not nine households and should not be treated as a complete municipal survey.
- These are published secondary measurements, not observations personally collected by the student. See `sources.md` for full provenance and limitations.

## Features

- Loads JSON records using the Fetch API.
- Search, category filtering and date/depth sorting.
- Summary values (including average depth) calculated with `reduce()`.
- Favourite records stored in browser `localStorage`.
- Eight selectable colour themes stored in `localStorage`.
- Validated contribution form; new entries remain local to the submitting browser.
- Responsive layout using CSS Grid and Flexbox, semantic HTML and keyboard focus styles.

## Measurement interpretation

Ground-to-water depth is measured in metres below ground level. A larger depth means the water surface is farther below the ground at the monitoring point. This measurement alone does not establish water quality, drinking safety, household access, or conditions at every well in Golbazar Municipality.

## Technologies

HTML5, CSS3 and plain JavaScript (ES6+). No frameworks or external JavaScript libraries.

## Run locally

Because the page uses `fetch()` to load JSON, do not open `index.html` directly with a `file://` URL. Start a local server, for example with the VS Code Live Server extension.

## Deploy with GitHub Pages

1. Open this repository's **Settings → Pages**.
2. Choose **Deploy from a branch**, branch `main`, folder `/(root)`.
3. Live site: https://aarifk1704.github.io/sdg-local-impact/

## Assignment integrity

If the assignment requires 15 records personally collected by the student, the 9 published monitoring-point records do not replace that fieldwork. They are authentic published measurements, but the student did not collect them personally. Confirm with the instructor whether a secondary-data source is permitted. Do not describe these as personal field observations.

## Evidence still to complete

- Capture actual browser DevTools Network screenshots and DNS output in `NETWORK.md`.
- Run Lighthouse on the deployed website and save the genuine report.
- Update `AI_LOG.md` with your own code change and truthful reflection.
- Build a meaningful Git history across at least five different days if the rubric requires it. Do not backdate commits.

## Links

- SDG 6: https://sdgs.un.org/goals/goal6
- Official Golbazar Ward directory: https://www.golbazarmun.gov.np/list-all-ward/
- Monitoring data: https://nrm.com.np/golbazaar/tubewell/14
- Repository: https://github.com/aarifk1704/sdg-local-impact


## Additional user-friendly features

- **Eight colour themes:** Light, Dark, Ocean, Forest, Sunset, Lavender, Rose and High contrast. The selected theme is remembered in this browser.
- **Interactive pie chart:** the chart compares the 9 published readings by depth range and updates when search or filters change.
- **FAQ chatbot:** a small rule-based assistant explains the measurement, data source, chart, themes and official contact details. It is not a generative-AI service or a live agent.
- **Public municipal contacts:** Ward 11 office phone +977 9852837013 and golbazarmun11@gmail.com; municipal office +977 9852837117 and info@golbazarmun.gov.np. These are official public municipal contacts, not a dedicated helpdesk for this student website.

The pie chart shows only the distribution of measured depth values. It must not be interpreted as a water-quality result or a percentage of safe/unsafe water.
