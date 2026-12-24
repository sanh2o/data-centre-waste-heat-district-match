# Data-Centre Waste-Heat Homes Match

**Question:** How many winter apartments can one 50 MW AI data centre heat instead of venting warm air to the sky?

> Energy-balance coupling of server load (≈98% converts to low-grade heat) + heat-pump boost COP across apartment heating loads.

Part of the open-calculation Tier 3 series (`#351`, `Energy exotics & grid underbelly`). Parent scaffold: `GridAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/data-centre-waste-heat-district-match/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Liquid-to-chip cooling delivers ~55 °C water directly, whereas air-cooled halls need bigger heat-pump lifts.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
