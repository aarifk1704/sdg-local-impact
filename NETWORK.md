# Unit 1 — Network analysis

**Live site:** https://aarifk1704.github.io/sdg-local-impact/  
**Repository:** https://github.com/aarifk1704/sdg-local-impact

> Complete this worksheet after GitHub Pages is published. The values below are intentionally left blank: capture them from your own browser and terminal rather than inventing network evidence.

## 1. Page request

1. Open the live site in Chrome or Edge.
2. Press F12 and select **Network**.
3. Reload the page.
4. Select the document request (usually the site URL).

| Item | Observed result |
|---|---|
| Request URL | To be recorded |
| Request method | To be recorded |
| Status code | To be recorded |
| Screenshot | Add your own screenshot: `images/network-page.png` |

## 2. data.json request

Find `data.json` in the Network list and record:

| Item | Observed result |
|---|---|
| Request URL | To be recorded |
| Request method | To be recorded |
| Status code | To be recorded |
| Screenshot | Add your own screenshot: `images/network-data.png` |

## 3. Three response headers

Copy three headers from the actual response and explain them in your own words.

| Header | Actual value from DevTools | Meaning |
|---|---|---|
| Content-Type | To be recorded | Describes the type of content returned. |
| Cache-Control | To be recorded | Gives browser/cache instructions, if present. |
| ETag | To be recorded | A validator that can help the browser check whether a cached response changed, if present. |

Do not claim a header exists unless it appears in your response.

## 4. Second page load

Clear neither the cache nor browser data, reload once more, and inspect the document and data requests. Record whether you see a 304 response, a memory/disk cache indication, or a normal 200 response.

**My observation:** To be completed from DevTools.

## 5. URL anatomy

For the published address `https://aarifk1704.github.io/sdg-local-impact/`:

- Scheme: `https`
- Host: `aarifk1704.github.io`
- Path: `/sdg-local-impact/`

## 6. DNS lookup

Run this in Command Prompt or a terminal:

```bash
nslookup aarifk1704.github.io
```

Paste your actual output below and explain which DNS records / addresses were returned.

**My nslookup result:** To be added.

## 7. Static or dynamic?

This is a **static website** hosted as files (HTML, CSS, JavaScript and JSON) on GitHub Pages. JavaScript creates interactive behaviour in the browser, and user-submitted observations are stored in that browser's localStorage. There is no server-side application or shared database in this project. Each visitor's browser-local submissions are not automatically visible to other visitors.
