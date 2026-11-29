# Matthew I. Grace · Symplectic Camel

I work in symplectic geometry, machine learning, and computer music. This portfolio brings together research papers, experiments you can inspect, and software you can run.

**[Open the interactive portfolio](https://dattthrace.github.io/symplecticcamel/)**

## Selected work

| Project | What to inspect |
| --- | --- |
| [Exact symplectic capacity solver](https://github.com/dattThrace/EHZ_capacity_port) | A Rust implementation of Pazit Haim-Kislev’s formula with an independent Python verifier. A four-dimensional simplex and its symplectic shear both have capacity 25/4. [Recorded benchmark](https://github.com/dattThrace/EHZ_capacity_port/blob/main/validation/rational-results.json) |
| [Rotary attention under training](https://github.com/dattThrace/Arnold-diffusion-RoPE-probe-) | A browser experiment comparing two starting frequency schedules against the same synthetic attention target. [Numerical engine](https://github.com/dattThrace/Arnold-diffusion-RoPE-probe-/blob/main/lib/engine.ts) |
| [REPULSOR](https://github.com/dattThrace/REPULSOR) | A performance interface that maps sixteen MIDI knobs to live musical prompt weights. [Mixer implementation](https://github.com/dattThrace/REPULSOR/blob/main/index.tsx) |

## Research papers

- [On an Extension of the Mean Index to the Lagrangian Grassmannian](https://escholarship.org/uc/item/0qz6v0h6). Doctoral dissertation, UC Santa Cruz, 2020.
- [On an Extension of the Mean Index to a Large Subset of Linear Canonical Relations](https://arxiv.org/abs/1811.02776). With Yusuf Gören, 2018.

## Editing and publishing

The site is plain HTML, CSS, and JavaScript. Edit `index.html` for content, `styles.css` for layout, and `camel.js` for the two interactive figures. Preview locally with `python3 -m http.server 8000`, then open <http://localhost:8000/>.

GitHub Pages publishes the root of the `gh-pages` branch. To release an update from an up-to-date local `main`, push your committed changes with `git push origin main` and `git push origin main:gh-pages`.

## Figures and sources

- The opening figure applies the map `(r, θ) ↦ (r, θ + τr²)` to a unit disk centered at `(q, p) = (1, 0)`. The area form `r dr ∧ dθ` is invariant, so the deformed disk has area π at every slider value.
- The attention images reproduce the [rotary-attention engine](https://github.com/dattThrace/Arnold-diffusion-RoPE-probe-/blob/main/lib/engine.ts) at initialization with 24 positions, dimension 8, and temperature 1. Both use the same color scale.
- The capacity table draws from the solver’s [recorded rational benchmark](https://github.com/dattThrace/EHZ_capacity_port/blob/main/validation/rational-results.json). The four-dimensional simplex is specified by the [input fixture](https://github.com/dattThrace/EHZ_capacity_port/blob/main/examples/exact/simplex_r4.json). The [truncated fixture](https://github.com/dattThrace/EHZ_capacity_port/blob/main/examples/exact/truncated_simplex_r4_3_2.json) adds one facet.
- The MIDI panel applies the [instrument’s softmax mixing rule](https://github.com/dattThrace/REPULSOR/blob/main/index.tsx) to three illustrative weights. It runs entirely in the browser.

Baskervville and Instrument Sans are distributed with their SIL Open Font Licenses in `assets/fonts/`.
