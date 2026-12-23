# Case study diagrams

Every case study page has a tappable "How it works" diagram: one street cross-section, drawn in the same style for every city, that switches between two or three states. The diagram lives in the case study's own frontmatter under `diagram:`, so a new case study needs no code to get one.

The drawing kit is `src/lib/diagram-kit.mjs`, the renderer is `src/components/CaseDiagram.astro`, and the schema (which enforces the limits below) is `diagramSchema` in `src/content.config.ts`. The build prints a warning for any case study without a diagram.

## The drawing

One fixed 800 × 340 cross-section, read left to right:

| Zone | x range | What sits there |
|---|---|---|
| Homes | 20–170 | One building with a basement |
| Street | 170–390 | Road, people, cars, street trees |
| Verge | 390–490 | Rain gardens, paving |
| Open ground | 490–800 | Park, water, coast, forest |

Ground level is y = 200; the sewer pipe runs under the street.

Things are placed only by name. Pick features from `FEATURES` in the kit (for example `rain`, `green-roof`, `flood-street`, `park-basin`, `sea-wall`) and put labels and numbered spots on `ANCHORS`: `sky`, `roof`, `homes`, `basement`, `street`, `pipe`, `ground`, `verge`, `open`, `water`, `far`, `deep` (under the open ground, for tanks and aquifers). Never add colours, coordinates or one-off SVG in a case study. If a city needs something the kit does not have, add one feature to the kit in the same style (thin outline strokes, the shared fills, water in the water blue, heat in the accent orange) so every page can use it.

## Writing rules

1. **Two states** for most cities: before and after, or problem and response. Use **three** only when the city really compared options (Copenhagen); then add `compare` bars.
2. **Tab labels** are what the state *is*, in title case, at most 22 characters: "Bigger Sewers", "Sponge City". Not "Option B" or a bare year.
3. **Status pill** says when or whether it is real: "What happened in July 2011", "Not chosen: the most expensive", "Target for 2030", "Modelled, not yet measured". Pick the `kind` that matches: `past`, `problem`, `rejected`, `chosen`, `now`, `goal`. Targets and models are `goal` and show a dashed pill, so they never read as results.
4. **Figure + caption**: one headline number from the page's own text and its Sources list, then one sentence that says what it counts. No number that is not already on the page.
5. **Labels**: at most 4 per state, 24 characters each, plain words ("Flooded street", "Park holds water"). Tone `water` for water, `hot` for heat.
6. **Spots**: 2–4 numbered points in every state, each a short title and one sentence, placed on the thing they describe. They appear as tappable numbers on the drawing and as a list beside it, so every view has something to explore. Use them for how it works, and for honest caveats ("Not yet measured", "Repealed in 2025"). Each fact must come from the page's own text.
7. Keep the city's uncertainty visible. If the page says a result is modelled, unverified or disputed, the diagram says so too.

## Example

```yaml
diagram:
  title: A square that becomes a pond
  intro: Benthemplein water square (2013) stores stormwater in public space instead of hiding it underground.
  states:
  - id: dry
    label: Dry Day
    kind: now
    status: Most days
    caption: The three sunken basins are places to play basketball, skate and gather.
    show: [sun, water-square-dry, pipe]
    labels:
    - { at: open, text: Sunken basins }
  - id: wet
    label: Heavy Rain
    kind: now
    status: In a storm
    figure: 1.7M L
    caption: of stormwater the square can hold, keeping it out of the sewers.
    show: [rain, water-square, water-steered, pipe]
    labels:
    - { at: water, text: Basins fill, tone: water }
    spots:
    - { at: street, title: Water led in, text: Rain from surrounding streets is directed into the basins. }
```

On desktop the drawing sits beside the explanation, at most about 700 px wide, so labels stay at reading size; on phones it runs full width with larger labels. Check the result at both phone and desktop width (`npm run dev`, then the case study page in a narrow window) before opening the pull request.
