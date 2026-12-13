# Recon is the bug — bug bounty recon toolkit

Static, self-contained page that collects **100 bug bounty recon tools** in the order you actually use them — from an org name to a list of findings.

- 100 tools · 16 stages · 71 commands · 78 open source
- 6-step pipeline (scope → subdomains → resolve → probe → crawl → scan)
- Copy-ready commands, stage filter + search, live target substitution
- Dark recon UI (Tailwind CDN + Google Fonts), no build step

Curated by [@MAXdeg0](https://t.me/MAXdeg0). Field manual checked 8 Dec 2026.

## Use

Open `index.html` in a browser. No build.

```sh
xdg-open index.html
```

> Note: the page loads Tailwind CDN, Google Fonts and Material Symbols from the web for styling. The content and interactions work from the local files.

## Notes

- `target.com` is a placeholder. Only test assets listed in a program's written scope.
- Stars and last-commit dates were read from GitHub on 8 Dec 2026; they change.
- Agent-readable summary: [`llms.txt`](llms.txt).

## License

Content curated by @MAXdeg0. This repo packages the content as a static reference page.
