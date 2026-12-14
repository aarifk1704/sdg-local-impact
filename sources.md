# Sources and data provenance

**Study area:** Balkawa, Golbazar Municipality, Ward No. 11, Siraha, Madhesh Province, Nepal  
**Topic:** Groundwater-level monitoring (UN Sustainable Development Goal 6 — Clean Water and Sanitation)

## Primary dataset used

**Groundwater Monitoring System — Golbazaar & Karjanha Municipalities, Siraha; Balkawa Ward 11, Tubewell TW-01.**

- Source page: https://nrm.com.np/golbazaar/tubewell/14
- Monitoring page identifies the point as Balkawa, Ward 11, Tubewell 01.
- The public page describes a monitoring programme in Golbazar and Karjanha implemented by CSDS for Welthungerhilfe and SABAL Nepal.
- The page publishes a dated log of groundwater depth readings. The 33 records in `data.json` are transcribed from the visible log entries dated 2025-04-09 through 2026-08-16.
- Fields transcribed: recorded date, ground-to-water depth (m), raw device reading (m), and fixed opening-to-ground offset (0.22 m).
- Accessed: 14 December 2026.
- Data type: **published secondary monitoring data**, not measurements personally taken by the student.
- Scope limitation: all 33 rows refer to the same monitoring point (TW-01). They are repeated measurements over time, not 33 different locations, households, or independent wells.

## How to interpret the measurements

“Ground to water” is the reported depth in metres below ground level. A larger number means the measured water surface is farther below the ground at that monitoring point; it does not by itself establish water quality, potability, household access, or water availability. The raw device reading and fixed opening offset are retained separately in the JSON for transparency. Do not treat these as a water-quality test.

The public page describes seasonal fluctuation in this shallow aquifer. The website presents the source's measured values and dates without claiming that this single monitoring point represents all of Ward 11.

## Official administrative reference

**Golbazar Municipality — Ward directory**

- URL: https://www.golbazarmun.gov.np/list-all-ward/
- Use: Confirms Ward No. 11 is named Balkawa.
- Accessed: 14 December 2026.

## United Nations SDG reference

- United Nations, Goal 6 — Clean Water and Sanitation: https://sdgs.un.org/goals/goal6
- Use: Explains the global goal context; it is not a source of local measurements.

## Data integrity and assignment note

The records in `data.json` are genuine, publicly published measurements from the cited monitoring page, with source attribution. They were transcribed for this student project; the student did not personally visit the well or operate the monitoring equipment. If the assignment specifically requires 15 records personally collected by the student, this public dataset does **not** satisfy that separate fieldwork requirement. Ask the instructor whether a cited secondary dataset is acceptable, or collect the required primary observations independently.

No readings, dates, sites, or water-quality results have been invented. The contribution form saves new entries only in the visitor's own browser and does not publish them to the shared dataset.

## Dataset inventory

There are 33 dated readings in `data.json`, all from Balkawa monitoring point TW-01. Each record includes a stable ID, location, ward, category, date, depth, raw reading, fixed offset, explanatory note, and source URL.


## Official local contact details displayed on the website

These contacts are reproduced from Golbazar Municipality's public website. They are municipal office contacts, not a helpdesk operated by this student website.

- **Ward No. 11 office:** +977 9852837013; golbazarmun11@gmail.com. Source: municipality elected officials listing: https://golbazarmun.gov.np/en/elected-officials
- **Golbazar Municipality office:** +977 9852837117; info@golbazarmun.gov.np. Source: official municipal contact page: https://www.golbazarmun.gov.np/contact-us/
- Accessed: 14 December 2026.

The built-in chatbot is a local rule-based FAQ helper. It does not contact municipal staff, receive live support requests, or use an external AI service.
