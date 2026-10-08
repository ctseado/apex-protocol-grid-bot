import test from "node:test";
import assert from "node:assert/strict";
import { buildGridPlan, planFitsCapital, summarizePlan } from "../src/core/processor.ts";
import type { GridConfig } from "../src/core/validator.ts";

const baseConfig: GridConfig = {
  symbol: "btcusdt",
  lowerPrice: 100,
  upperPrice: 200,
  levels: 5,
  orderSize: 1,
  capital: 1000,
  feeRate: 0.01,
};

test("buildGridPlan produces evenly spaced buy and sell levels", () => {
  const plan = buildGridPlan(baseConfig);

  assert.equal(plan.symbol, "BTCUSDT");
  assert.equal(plan.levels.length, 5);
  assert.deepEqual(
    plan.levels.map((level) => level.price),
    [100, 125, 150, 175, 200],
  );
  assert.deepEqual(
    plan.levels.map((level) => level.side),
    ["buy", "buy", "buy", "sell", "sell"],
  );
  assert.equal(plan.totalNotional, 750);
  assert.equal(plan.estimatedFees, 7.5);
  assert.equal(plan.spacingPercent, 25);
  assert.equal(
    summarizePlan(plan),
    "symbol=BTCUSDT levels=5 buy=3 sell=2 spacing=25% notional=750 fees=7.5",
  );
});

test("planFitsCapital accounts for buy notional and fees", () => {
  const plan = buildGridPlan(baseConfig);

  assert.equal(planFitsCapital(plan, 1000), true);
  assert.equal(planFitsCapital(plan, 382), false);
});

test("buildGridPlan rejects invalid bounds", () => {
  assert.throws(
    () => buildGridPlan({ ...baseConfig, upperPrice: 50 }),
    /upperPrice must be greater than lowerPrice/,
  );
});
