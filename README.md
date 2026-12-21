# Suwatte MangaDex (test release)
An independent, noncommercial Suwatte source derived from the MIT-licensed
[Archettu6755/manga-source](https://github.com/Archettu6755/manga-source).
Original copyright and MIT notice retained in LICENSE. MangaDex and scanlation
groups are credited; group names are shown in chapter titles. Content requests
remain on-device and no manga or credentials are hosted. Use only authorized
content. We honor MangaDex's API terms including removal requests; report such
requests through GitHub Issues. This is not affiliated with MangaDex or Suwatte.

## Candidate fix
Version 6 preserves the original source ID and Japanese-original filter. It
adds an explicit identifying User-Agent to JSON and custom image requests.
No anti-bot or access-control bypass and no automatic retries.
The exact reason for the user's device failure is unconfirmed; this is a
testable compatibility change, not a confirmed iOS repair.

## Build
Node 24: npm ci; npm run check; npm test; npm run build.
The built catalog is in sources/suwatte/dist.
Enable GitHub Pages using GitHub Actions in repository Settings > Pages to
publish the site via the included workflow. Use a public repository for free
Pages hosting. The app requires Suwatte 7.0 or later.

## Device test
In Suwatte Settings > Sources > Manage Sources, add the published Pages URL.
Update MangaDex (version 6) and try popular, search, chapter list, reading and
offline downloads. If it fails, use Settings > Advanced > Logs and share only
the non-sensitive error text. No physical iPhone test has been run.

## API constraints
https://api.mangadex.org/docs/ — public, noncommercial API.
Stop on access restrictions or rate limiting. No mirrors, proxies, or CAPTCHA
automation. This repository is source code only.
