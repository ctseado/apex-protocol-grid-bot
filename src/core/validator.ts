export type GridConfig = {
  symbol: string;
  lowerPrice: number;
  upperPrice: number;
  levels: number;
  orderSize: number;
  capital: number;
  feeRate: number;
};

export type GridLevel = {
  index: number;
  price: number;
  side: "buy" | "sell";
  quantity: number;
  notional: number;
};

export type GridPlan = {
  symbol: string;
  levels: GridLevel[];
  totalNotional: number;
  estimatedFees: number;
  spacingPercent: number;
};

export type ValidationResult = {
  ok: boolean;
  errors: string[];
};

const isFinitePositive = (value: number): boolean =>
  Number.isFinite(value) && value > 0;

export const validateGridConfig = (config: GridConfig): ValidationResult => {
  const errors: string[] = [];

  if (config.symbol.trim().length === 0) {
    errors.push("symbol must not be empty");
  }
  if (!isFinitePositive(config.lowerPrice)) {
    errors.push("lowerPrice must be a positive finite number");
  }
  if (!isFinitePositive(config.upperPrice)) {
    errors.push("upperPrice must be a positive finite number");
  }
  if (
    isFinitePositive(config.lowerPrice) &&
    isFinitePositive(config.upperPrice) &&
    config.upperPrice <= config.lowerPrice
  ) {
    errors.push("upperPrice must be greater than lowerPrice");
  }
  if (!Number.isInteger(config.levels) || config.levels < 2) {
    errors.push("levels must be an integer of at least 2");
  }
  if (!isFinitePositive(config.orderSize)) {
    errors.push("orderSize must be a positive finite number");
  }
  if (!isFinitePositive(config.capital)) {
    errors.push("capital must be a positive finite number");
  }
  if (
    !Number.isFinite(config.feeRate) ||
    config.feeRate < 0 ||
    config.feeRate >= 1
  ) {
    errors.push("feeRate must be a finite number between 0 and 1");
  }

  return { ok: errors.length === 0, errors };
};
