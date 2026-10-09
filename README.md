# Apex Protocol Grid Bot

Apex Protocol Grid Bot is a deterministic, offline-safe grid strategy planner for exchange-style trading symbols. It builds arithmetic and geometric grid ladders from a price range, validates every parameter before execution, and reports projected fills, exposure, and fee-adjusted outcomes without contacting any external service.

The tool is written in TypeScript and runs on a plain Node.js runtime, so a single checkout is enough to plan, simulate, and review grid configurations on any desktop operating system. All state is kept in local files, which makes runs reproducible and easy to audit.

## Download

[Latest release](../../releases/latest)

Supports Windows, macOS, and Linux.

<img src="assets/apex-protocol-windows-44a1dc.png" width="600" alt="Apex Protocol Grid Bot Windows">

<img src="assets/apex-protocol-linux-75e7ac.png" width="670" alt="Apex Protocol Grid Bot Linux">

<img src="assets/apex-protocol-macos-6646b2.webp" width="600" alt="Apex Protocol Grid Bot macOS">

## Result

![Apex Protocol Grid Bot result view](assets/apex-protocol-view1-aebf40.webp)

The result view summarizes the generated ladder: grid count, step size, capital allocation per level, projected round-trip profit, and the worst-case exposure at the lower bound. Validation warnings are printed alongside the summary so a misconfigured range is caught before any simulation runs.

## Source Layout

```text
package.json
src/cli/main.ts
src/core/processor.ts
src/core/validator.ts
tests/processor.test.ts
```

- `src/cli/main.ts` parses command-line options and prints the planning report.
- `src/core/processor.ts` builds the grid ladder and computes projected outcomes.
- `src/core/validator.ts` rejects invalid ranges, step sizes, and allocation values.
- `tests/processor.test.ts` covers ladder generation and boundary validation.

Run the local checks with `node --experimental-strip-types --check src/cli/main.ts` and `node --experimental-strip-types --test`.

Licensed under the MIT License.
