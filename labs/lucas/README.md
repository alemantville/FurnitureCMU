# Lucas's labs

Work from the class build labs. Each folder is one lab.

| Lab | Folder | The rule | Notes |
| --- | --- | --- | --- |
| 01 · Ideate on a rule | `01-lab-exercise-1-ideate-on-a-rule/letting-go-of-furniture/` | A fair asking price (`letting_go_price.py`): ask the middle of the team's expected range | [[Notes/Labs/Lab 01 - A fair asking price (Lucas)]] |
| 02 · Bring in real data | `02-lab-exercise-2-bring-in-real-data/letting-go-of-furniture/` | The pickup area on a listing (`letting-go/index.html`), with Mapbox for the map and addresses ([cheat sheet](02-lab-exercise-2-bring-in-real-data/letting-go-of-furniture/cheat-sheets/mapbox.md)) | — |

Also in Lab 01: `01-lab-exercise-1-ideate-on-a-rule/price-screens/`, the PRICE screens built from this rule in Figma (page "Lucas") and their audit.

## Idea log

One line per idea: idea → what changed → keep or drop.

- Ask the middle of the team's expected range → asking price = (lowest + highest) / 2, rounded to €5; 9/9 expectations hold → _keep / drop_
- Show where a price sits in the range → Range meter in Figma: sells fast / €150–220 fair / may sit unsold, marker for the suggestion or the seller's own price → _keep / drop_
- No expectation, no guess → if the team has no range for the item, the assistant says it can't suggest a price yet and asks the seller to type one → _keep / drop_
- Use Mapbox for the map and addresses → real map behind Way B and Mapbox geocoding first, Nominatim and Photon as backups, sketch if there's no key or it fails (Lab 02) → _keep / drop_
