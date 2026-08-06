import { buildGridPlan, planFitsCapital, summarizePlan } from "../core/processor.ts";
import type { GridConfig } from "../core/validator.ts";

type ParsedFlags = Record<string, string | boolean>;

const parseFlags = (argv: string[]): ParsedFlags => {
  const flags: ParsedFlags = {};
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (!arg.startsWith("--")) {
      continue;
    }
