# Autoglass Clinic — local website redesign

Faithful French recreation of [autoglassclinic.be](https://www.autoglassclinic.be/fr) and [quote.autoglassclinic.be](https://quote.autoglassclinic.be/?lng=fr), with only the UX improvements we care about.

## Run locally

```bash
cd "Website-redesign"
python3 -m http.server 8765
```

Then open:

- http://localhost:8765/ — main page  
- http://localhost:8765/quote.html — quote / plate funnel  

## Improvements (vs live site)

1. **Fixed repair price** — large `79 €` (was `99 €`) in the top campaign banner, hero “strength” card, and repair service card.  
2. **Quote page pricing** — live quote funnel shows no price; local `quote.html` adds a clear strip (repair 79 €, insured 0 €, −22 % replacement).  
3. **Customer rating** — larger hero badge with stars and score.  
4. **Promo (−20 € / 22 %)** — structured price cards instead of one dense line of small text.  
5. **Language fix** — hero was `Noté 4.8 by our customers.` → `Noté 4,8/5 par nos clients`.

Brand colours/logo/hero image taken from the live site (Sanity CDN + quote assets).
