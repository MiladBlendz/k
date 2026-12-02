# MiladBlendz

Staattinen sivu GitHub Pagesiin. Ei build-vaihetta.

## Julkaisu
1. Korvaa repon (`MiladBlendz`) sisältö näillä tiedostoilla (poista vanhat `kuva*.jpg`, `video*.mp4` ja `index.html`).
2. Commit + push `main`-haaraan.
3. GitHub: Settings → Pages → Source: Deploy from a branch → `main` / `(root)`. Ota käyttöön **Enforce HTTPS**.
4. Sivu avautuu osoitteessa https://miladblendz.github.io/MiladBlendz/

Oma verkkotunnus: lisää `CNAME`-tiedosto ja päivitä osoitteet `index.html`, `robots.txt` ja `sitemap.xml` -tiedostoissa.

## Varaus
Kaikki "Varaa aika" -painikkeet (`data-book`) avaavat Calendly-ikkunan: https://calendly.com/miladblendz/haircut
Jos Calendlyn skripti on estetty, painike avaa saman sivun suoraan.

## Tietoturva
- Content-Security-Policy `<meta>`-tagissa sallii vain tarvittavat lähteet (omat tiedostot, cdnjs/GSAP, Calendly, Google Fonts, Google Maps).
- Ulkoiset linkit: `rel="noopener noreferrer"`. Referrer-policy asetettu.
- Google Maps ladataan vasta painikkeesta (ei kolmannen osapuolen pyyntöä ilman valintaa).
- Ei lomakkeita, evästeitä, seurantaa tai omaa palvelinkoodia.
- GitHub Pages ei salli omia HTTP-otsakkeita (esim. `X-Frame-Options`). Jos haluat ne, aseta sivu Cloudflaren taakse.
