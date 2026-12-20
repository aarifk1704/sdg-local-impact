# AI usage and learning log

I used ChatGPT as a coding assistant while developing this assignment. I am responsible for checking the information, testing the website and understanding the code I submit. This log records that assistance rather than claiming that every part was written without help.

## How AI assistance was used

| Task | Assistance used | What I need to understand or check |
|---|---|---|
| Planning the website | Helped organise the pages and features around UN Sustainable Development Goal 6. | Explain why groundwater monitoring is relevant to the goal. |
| HTML and CSS | Helped create the page structure, responsive layout, form and theme styles. | Identify the main sections, form fields, CSS layout rules and responsive breakpoints. |
| JavaScript | Helped implement JSON loading, search, filtering, sorting, favourites and form validation. | Explain the event listeners, functions and how the page updates after user actions. |
| Data display | Helped connect the website to the published monitoring records and show their source links. | Check each value against its linked source and explain the limits of the dataset. |
| Chart and FAQ | Helped implement a depth-distribution chart and a rule-based FAQ assistant. | Explain how the chart groups values and why the FAQ is not a live AI chatbot. |
| Debugging and documentation | Helped identify inconsistent descriptions and update project documentation. | Check that the documentation matches the current files and the deployed website. |

## Dataset and limitations

The current `data.json` file contains **nine published readings from nine separately identified monitoring wells** in Golbazar Municipality. The readings are secondary data from the Groundwater Monitoring System. They were not personally measured or collected by me. The individual source pages and the data limitations are listed in `sources.md`.

The dataset is small and does not represent every well or household in the municipality. Ground-to-water depth is not a water-quality test and cannot show whether water is safe to drink.

If the assignment requires a minimum number of observations collected personally, I need to ask my teacher whether published secondary data is acceptable or collect the required primary data myself. I must not describe these nine published readings as my own field measurements.

## Features in the current version

- Loads the published records from `data.json` using the Fetch API.
- Searches, filters and sorts the displayed records.
- Calculates summary values using JavaScript array methods, including `reduce()`.
- Lets visitors save favourite records in their browser using `localStorage`.
- Provides eight colour themes.
- Shows a pie chart based on the currently visible depth readings.
- Includes a contribution form. Entries are saved only in the visitor's browser and are not sent to a server.
- Includes a rule-based FAQ assistant. It is not connected to an AI service or a live support agent.

## My testing checklist

I should complete these checks on the deployed site and record the actual results:

- [ ] Open the website on a laptop and a mobile phone.
- [ ] Check that all nine published records load.
- [ ] Search for a monitoring point and clear the search.
- [ ] Try each sorting option and the category filter.
- [ ] Save and remove a favourite, then refresh the page.
- [ ] Change the theme, then refresh the page.
- [ ] Submit the contribution form with missing and invalid values.
- [ ] Check that a valid local contribution is saved only in the current browser.
- [ ] Try the chart and the FAQ assistant.
- [ ] Check the browser console for errors.
- [ ] Capture real Network-panel evidence and run Lighthouse if required by the assignment.

I have not recorded Lighthouse scores, browser test results or network measurements in this file because those checks must be run in a real browser. I should only add results after I have actually completed them.

## What I need to be able to explain

Before submitting, I should practise explaining:

1. What HTML, CSS and JavaScript each do in this project.
2. How `fetch()` reads the JSON file.
3. How `filter()` and sorting are used to find records.
4. How `reduce()` calculates the average depth.
5. How event listeners respond to clicks and form submissions.
6. How `localStorage` saves favourites and theme preferences in one browser.
7. Why this is a static website and why the contribution form does not publish data online.
8. What ground-to-water depth means and why it is not the same as water quality.

## My own contribution and reflection

Complete this section in my own words after I have personally tested the site and made a small change that I understand.

- A change I made myself:
- Why I made the change:
- How I checked that it worked:
- One thing I learned:
- One limitation I would improve with more time:


## Interface redesign record

The interface was reorganised into a civic data layout rather than a promotional landing page. The current page uses a compact introduction, a horizontal summary strip, a searchable monitoring table, a horizontal depth comparison chart, methodology notes, a short contribution form and a small FAQ panel.

The table keeps the monitoring point, ward, depth, measurement date and original source link together. The chart is generated from the records currently visible after search and filtering. The eight theme choices remain available and are stored in the browser.

This redesign was implemented with AI assistance. I should inspect the HTML, CSS and JavaScript, understand the changes, and make sure the published page behaves correctly before submitting.

## Responsive and interaction checks

The CSS includes responsive rules for small screens and reduced-motion preferences. The source files were checked for the expected table, chart, form, theme and FAQ element IDs. The deployed page still needs a real browser check at 375px, 768px, 1024px and 1440px. I have not claimed those viewport tests, keyboard tests or Lighthouse results as completed.

After testing, record the actual browser, viewport sizes, issues found and corrections below:
- Browser and date:
- 375px:
- 768px:
- 1024px:
- 1440px:
- Keyboard and form checks:
- Problems found and fixed:


## Browser smoke test notes — 20 December 2026

The deployed page was opened in a hosted Chromium browser after the redesign.

Checks completed:
- The published dataset loaded and displayed nine table rows with individual source links.
- Searching for “Balkawa” narrowed the register to its single matching record.
- Sorting by highest depth placed Danda Tol (31.42 m) first.
- Saving a record changed its saved state.
- The theme selector and FAQ panel responded to interaction.
- The main heading, table, chart and contribution form were present.
- The form was not submitted during testing.

Responsive measurements:
- 768px: no document-level horizontal overflow observed.
- 1024px: no document-level horizontal overflow observed.
- 1440px: no document-level horizontal overflow observed.
- 375px: an off-screen visually hidden table-header label caused the document scroll width to exceed the viewport. The label was removed and a page overflow containment rule was added. The 375px check should be repeated after the final stylesheet update before marking this test complete.

The records table is intentionally horizontally scrollable inside its own wrapper on narrow screens. The rest of the page should remain within the viewport.

No Lighthouse score, full accessibility audit, or contribution-form submission test has been claimed.
