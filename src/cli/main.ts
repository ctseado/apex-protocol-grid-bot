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
    const key = arg.slice(2);
    const next = argv[index + 1];
    if (next !== undefined && !next.startsWith("--")) {
      flags[key] = next;
      index += 1;
    } else {
      flags[key] = true;
    }
  }
  return flags;
};

const readNumber = (flags: ParsedFlags, key: string, fallback: number): number => {
  const raw = flags[key];
  if (typeof raw !== "string") {
    return fallback;
  }
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
};

const readString = (flags: ParsedFlags, key: string, fallback: string): string => {
  const raw = flags[key];
  return typeof raw === "string" ? raw : fallback;
};

const usage = (): string =>
  [
    "apex-protocol-grid [options]",
    "  --symbol <asset>        trading pair symbol (default BTCUSDT)",
    "  --lower <price>         lower grid bound",
    "  --upper <price>         upper grid bound",
    "  --levels <count>        number of grid levels",
    "  --size <quantity>       order size per level",
    "  --capital <amount>      available capital",
    "  --fee <rate>            fee rate as decimal (default 0.001)",
    "  --json                  print plan as JSON",
  ].join("\n");

const main = (): number => {
  const flags = parseFlags(process.argv.slice(2));
  if (flags.help === true) {
    process.stdout.write(`${usage()}\n`);
    return 0;
  }

  const config: GridConfig = {
    symbol: readString(flags, "symbol", "BTCUSDT"),
    lowerPrice: readNumber(flags, "lower", 90000),
    upperPrice: readNumber(flags, "upper", 110000),
    levels: readNumber(flags, "levels", 10),
    orderSize: readNumber(flags, "size", 0.001),
    capital: readNumber(flags, "capital", 1000),
    feeRate: readNumber(flags, "fee", 0.001),
  };

  try {
    const plan = buildGridPlan(config);
    if (flags.json === true) {
      process.stdout.write(`${JSON.stringify(plan, null, 2)}\n`);
    } else {
      process.stdout.write(`${summarizePlan(plan)}\n`);
      process.stdout.write(
        `capital_ok=${planFitsCapital(plan, config.capital)}\n`,
      );
    }
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    process.stderr.write(`error: ${message}\n`);
    return 1;
  }
};

process.exitCode = main();
