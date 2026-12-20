# Groundwater Monitoring in Golbazar

A student information project presenting published groundwater-level readings from monitoring wells in Golbazar Municipality, Siraha, Madhesh Province, Nepal. The topic is connected to **United Nations Sustainable Development Goal 6: Clean Water and Sanitation**.

## Project purpose

The site brings a small set of published groundwater measurements into a searchable register. It lets a visitor compare ground-to-water depth across the listed monitoring points and open the original source page for each published record.

This is not an official municipal monitoring service, a complete groundwater survey, or a drinking-water quality assessment.

## Dataset

- `data.json` contains **9 published readings from 9 separately identified monitoring wells**.
- Each published record links to an individual page in the Groundwater Monitoring System.
- Ground-to-water depth is recorded in metres.
- These are secondary published measurements, not field measurements collected by the student.
- The dataset is limited and does not represent every well or household in Golbazar.

See [sources.md](sources.md) for the record list, links and data limitations.

## Main features

- Search records by monitoring point, area, ward, date or text.
- Filter by record type and sort by date, depth or name.
- View the records in a responsive, horizontally scrollable data table.
- Compare the currently visible readings in a horizontal bar chart.
- View a compact summary of visible readings, monitoring wells and average depth.
- Save favourite records in browser `localStorage`.
- Choose from eight colour themes: Light, Dark, Ocean, Forest, Sunset, Lavender, Rose and High contrast.
- Submit a local contribution with field validation. It remains in the current browser and is not uploaded to the public dataset.
- Use the small FAQ panel for basic project information.

## Measurement interpretation

Ground-to-water depth is the distance from the ground reference to the water surface inside the monitored well. A larger value means the water surface is farther below ground at that monitoring point.

Water depth does not establish water quality, potability, household access or conditions at every well in the municipality. Use appropriate laboratory testing to assess drinking-water safety.

## Technology

HTML5, CSS3 and plain JavaScript (ES6+). There are no frontend frameworks or third-party libraries: no Bootstrap, Tailwind, jQuery, React or charting library. The horizontal bar chart is rendered with ordinary HTML elements and CSS. The page loads `data.json` with the browser Fetch API. Search, filtering, sorting, summary calculations, chart rendering, form validation and browser storage are handled in the project's own JavaScript.

## Run locally

Because the page uses `fetch()` to load JSON, do not open `index.html` directly with a `file://` URL. Start a local web server, for example with the VS Code Live Server extension.

## GitHub Pages

Repository: https://github.com/aarifk1704/sdg-local-impact  
Live website: https://aarifk1704.github.io/sdg-local-impact/

To deploy from GitHub Pages, open **Settings → Pages**, choose **Deploy from a branch**, then select the `main` branch and `/(root)` folder.

## Assignment notes

If the assignment requires a minimum number of observations personally collected by the student, this nine-record secondary dataset does not meet that requirement. Confirm with the instructor whether secondary data is allowed, or collect the required primary observations separately. Do not describe the published readings as personal fieldwork.

## Project references

- United Nations SDG 6: https://sdgs.un.org/goals/goal6
- Golbazar Municipality ward directory: https://www.golbazarmun.gov.np/list-all-ward/
- Groundwater Monitoring System: https://nrm.com.np/golbazaar/tubewell/14
