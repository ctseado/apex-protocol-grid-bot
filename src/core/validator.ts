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
