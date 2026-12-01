# CyberSafe — Online Safety Guide

A static educational website with practical pages about phishing, password security, malware, and safer browsing.

## Pages
- `index.html` — homepage
- `phishing.html` — phishing awareness
- `passwords.html` — password security
- `malware.html` — malware awareness
- `safety.html` — safety tips

## Run locally
Open `index.html` in a browser, or use a local static-file server:

```bash
python -m http.server 8080
```

Visit http://localhost:8080. No database or API credentials are required for these static pages.

## Publishing
Deploy the root directory on a static host, retaining the relative CSS and HTML paths. Review page content and links before making a public release.
