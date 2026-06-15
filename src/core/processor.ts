import { validateGridConfig } from "./validator.ts";
import type { GridConfig, GridLevel, GridPlan } from "./validator.ts";

const round = (value: number, digits: number): number => {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
