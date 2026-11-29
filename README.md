# Symplectic Camel

Matthew I. Grace’s portfolio in symplectic geometry, machine learning, and computer music. The project entries link to public implementations, worked examples, and research papers.

[Visit the portfolio](https://dattthrace.github.io/symplecticcamel/)

## Editing the site

Edit `index.html` for the portfolio text and links, `styles.css` for the layout, and `camel.js` for the interactive phase-space figure. The site uses relative URLs and plain HTML, CSS, and JavaScript.

To preview locally, run `python3 -m http.server 8000` at the repository root and open <http://localhost:8000/>. GitHub Pages serves the static files at the project URL above.

## Figures and sources

- The opening figure applies the map `(r, θ) ↦ (r, θ + τr²)` to a unit disk centered at `(q, p) = (1, 0)`. The area form `r dr ∧ dθ` is invariant, so the deformed disk has area π at every slider value.
- The attention images reproduce the [rotary-attention engine](https://github.com/dattThrace/Arnold-diffusion-RoPE-probe-/blob/main/lib/engine.ts) at initialization with 24 positions, dimension 8, and temperature 1. Both use the same color scale.
- The capacity table draws from the solver’s [recorded rational benchmark](https://github.com/dattThrace/EHZ_capacity_port/blob/main/validation/rational-results.json). The four-dimensional simplex is specified by the [input fixture](https://github.com/dattThrace/EHZ_capacity_port/blob/main/examples/exact/simplex_r4.json). The [truncated fixture](https://github.com/dattThrace/EHZ_capacity_port/blob/main/examples/exact/truncated_simplex_r4_3_2.json) adds one facet.
- The MIDI panel applies the [instrument’s softmax mixing rule](https://github.com/dattThrace/REPULSOR/blob/main/index.tsx) to three illustrative weights. It runs entirely in the browser.

Baskervville and Instrument Sans are distributed with their SIL Open Font Licenses in `assets/fonts/`.
