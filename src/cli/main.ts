import { buildGridPlan, planFitsCapital, summarizePlan } from "../core/processor.ts";
import type { GridConfig } from "../core/validator.ts";

type ParsedFlags = Record<string, string | boolean>;

const parseFlags = (argv: string[]): ParsedFlags => {
