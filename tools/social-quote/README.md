# social-quote render tool

Renders the "Quote on paper" card from `templates/social-quote/SocialQuote.dc.html`
to a 1080x1350 JPG, pixel-matched to the design system (Caveat quote, Space Mono
byline, orange accent, headshot signature chip). No job-title/eyebrow line and no
footer URLs — just the quote and the signature, per Daniel's latest revision.

## Usage (from a Claude Code web session)

```
cd tools/social-quote
npm install playwright   # first time only; PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 not needed,
                          # the pre-installed Chromium at /opt/pw-browsers is used directly
node render.js --quote "Your quote line." --out /tmp/out.jpg [--handle @danielcorsen]
```

Then commit the output into `renders/social-quote/` and push — use the
**commit-pinned** raw URL (`.../raw.githubusercontent.com/<owner>/<repo>/<commit-sha>/...`,
not `/main/...`) as the image source for Buffer, since GitHub's raw CDN caches
branch-ref URLs for a few minutes and will serve stale bytes right after a push.

Fonts are pre-fetched into `fonts-embedded.css` (Latin-only subset — this repo's
copy of Google Fonts CSS with every `url(https://fonts.gstatic.com/...)` inlined
as base64 `data:` URIs) so rendering needs zero network access and sidesteps a
proxy quirk in this environment where Chromium's own network stack can't reach
fonts.googleapis.com even though curl/Node can. Don't try to link Google Fonts
live in the template again — regenerate `fonts-embedded.css` only if the font
stack changes (see the fetch script preserved in git history, commit that added
this file, if you need to redo it for a new font family).
