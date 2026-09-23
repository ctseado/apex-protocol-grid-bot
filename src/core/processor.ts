import { validateGridConfig } from "./validator.ts";
import type { GridConfig, GridLevel, GridPlan } from "./validator.ts";

const round = (value: number, digits: number): number => {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};

export const buildGridPlan = (config: GridConfig): GridPlan => {
  const validation = validateGridConfig(config);
  if (!validation.ok) {
    throw new Error(`invalid grid config: ${validation.errors.join("; ")}`);
  }

  const step = (config.upperPrice - config.lowerPrice) / (config.levels - 1);
  const levels: GridLevel[] = [];

  for (let index = 0; index < config.levels; index += 1) {
    const price = round(config.lowerPrice + step * index, 8);
    const side = index < config.levels / 2 ? "buy" : "sell";
    const notional = round(price * config.orderSize, 8);
    levels.push({
      index,
      price,
      side,
      quantity: config.orderSize,
      notional,
    });
  }

  const totalNotional = round(
    levels.reduce((sum, level) => sum + level.notional, 0),
    8,
  );
  const estimatedFees = round(totalNotional * config.feeRate, 8);
  const spacingPercent = round((step / config.lowerPrice) * 100, 6);

  return {
    symbol: config.symbol.trim().toUpperCase(),
    levels,
    totalNotional,
    estimatedFees,
    spacingPercent,
  };
};

export const summarizePlan = (plan: GridPlan): string => {
  const buyCount = plan.levels.filter((level) => level.side === "buy").length;
  const sellCount = plan.levels.length - buyCount;
  return [
    `symbol=${plan.symbol}`,
    `levels=${plan.levels.length}`,
    `buy=${buyCount}`,
    `sell=${sellCount}`,
    `spacing=${plan.spacingPercent}%`,
    `notional=${plan.totalNotional}`,
    `fees=${plan.estimatedFees}`,
  ].join(" ");
};

export const planFitsCapital = (plan: GridPlan, capital: number): boolean => {
  const buyNotional = plan.levels
    .filter((level) => level.side === "buy")
    .reduce((sum, level) => sum + level.notional, 0);
  return buyNotional + plan.estimatedFees <= capital;
};
