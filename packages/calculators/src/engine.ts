/**
 * Safe formula engine for Zen Calculator.
 *
 * Parses and evaluates small arithmetic expressions from calculator JSON
 * definitions. There is NO eval() and NO Function() constructor anywhere:
 * input comes only from the definition's own expression string and the
 * user's numeric/select/date values, and only a fixed allow-list of
 * functions and operators is supported.
 *
 * Supported:
 *  - numbers, string literals ('male'), identifiers (input ids)
 *  - operators: + - * / % ^ ( ) , unary minus
 *  - comparisons: == != < <= > >=  and logic: && ||
 *  - functions: if(cond, a, b) [lazy], sqrt, pow, log (base 10), ln, exp,
 *    abs, min, max, round, floor, ceil, sum, count,
 *    mean, median, mode, stdev, stdev_sample (list inputs),
 *    age_years, age_months, age_days (date inputs, "YYYY-MM-DD")
 */

import type {
  CalculatorDefinition,
  EvaluationResult,
  InputValues,
} from "./types";

export class FormulaError extends Error {}

type Value = number | string | number[];

interface Token {
  kind: "number" | "string" | "ident" | "op" | "lparen" | "rparen" | "comma" | "eof";
  text: string;
}

function tokenize(src: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < src.length && /[0-9.]/.test(src[j])) j++;
      const text = src.slice(i, j);
      if (!/^\d+(\.\d+)?$/.test(text)) {
        throw new FormulaError(`Invalid number "${text}"`);
      }
      tokens.push({ kind: "number", text });
      i = j;
      continue;
    }
    if (ch === "'") {
      const j = src.indexOf("'", i + 1);
      if (j === -1) throw new FormulaError("Unterminated string literal");
      tokens.push({ kind: "string", text: src.slice(i + 1, j) });
      i = j + 1;
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < src.length && /[A-Za-z0-9_]/.test(src[j])) j++;
      tokens.push({ kind: "ident", text: src.slice(i, j) });
      i = j;
      continue;
    }
    const two = src.slice(i, i + 2);
    if (["==", "!=", "<=", ">=", "&&", "||"].includes(two)) {
      tokens.push({ kind: "op", text: two });
      i += 2;
      continue;
    }
    if ("+-*/%^(),<>".includes(ch)) {
      if (ch === "(") tokens.push({ kind: "lparen", text: ch });
      else if (ch === ")") tokens.push({ kind: "rparen", text: ch });
      else if (ch === ",") tokens.push({ kind: "comma", text: ch });
      else tokens.push({ kind: "op", text: ch });
      i++;
      continue;
    }
    throw new FormulaError(`Unexpected character "${ch}"`);
  }
  tokens.push({ kind: "eof", text: "" });
  return tokens;
}

type AstNode =
  | { type: "num"; value: number }
  | { type: "str"; value: string }
  | { type: "ident"; name: string }
  | { type: "unary"; op: string; arg: AstNode }
  | { type: "binary"; op: string; left: AstNode; right: AstNode }
  | { type: "call"; name: string; args: AstNode[] };

class Parser {
  private pos = 0;
  constructor(private tokens: Token[]) {}

  private peek(): Token {
    return this.tokens[this.pos];
  }
  private next(): Token {
    return this.tokens[this.pos++];
  }
  private expect(kind: Token["kind"], text?: string): Token {
    const t = this.next();
    if (t.kind !== kind || (text !== undefined && t.text !== text)) {
      throw new FormulaError(`Expected ${text ?? kind} but got "${t.text}"`);
    }
    return t;
  }

  parse(): AstNode {
    const node = this.parseOr();
    if (this.peek().kind !== "eof") {
      throw new FormulaError(`Unexpected token "${this.peek().text}"`);
    }
    return node;
  }

  private parseOr(): AstNode {
    let left = this.parseAnd();
    while (this.peek().kind === "op" && this.peek().text === "||") {
      this.next();
      left = { type: "binary", op: "||", left, right: this.parseAnd() };
    }
    return left;
  }
  private parseAnd(): AstNode {
    let left = this.parseCompare();
    while (this.peek().kind === "op" && this.peek().text === "&&") {
      this.next();
      left = { type: "binary", op: "&&", left, right: this.parseCompare() };
    }
    return left;
  }
  private parseCompare(): AstNode {
    let left = this.parseAdd();
    while (
      this.peek().kind === "op" &&
      ["==", "!=", "<", "<=", ">", ">="].includes(this.peek().text)
    ) {
      const op = this.next().text;
      left = { type: "binary", op, left, right: this.parseAdd() };
    }
    return left;
  }
  private parseAdd(): AstNode {
    let left = this.parseMul();
    while (
      this.peek().kind === "op" &&
      (this.peek().text === "+" || this.peek().text === "-")
    ) {
      const op = this.next().text;
      left = { type: "binary", op, left, right: this.parseMul() };
    }
    return left;
  }
  private parseMul(): AstNode {
    let left = this.parsePow();
    while (
      this.peek().kind === "op" &&
      ["*", "/", "%"].includes(this.peek().text)
    ) {
      const op = this.next().text;
      left = { type: "binary", op, left, right: this.parsePow() };
    }
    return left;
  }
  private parsePow(): AstNode {
    const base = this.parseUnary();
    if (this.peek().kind === "op" && this.peek().text === "^") {
      this.next();
      return { type: "binary", op: "^", left: base, right: this.parsePow() };
    }
    return base;
  }
  private parseUnary(): AstNode {
    if (this.peek().kind === "op" && this.peek().text === "-") {
      this.next();
      return { type: "unary", op: "-", arg: this.parseUnary() };
    }
    return this.parsePrimary();
  }
  private parsePrimary(): AstNode {
    const t = this.next();
    if (t.kind === "number") return { type: "num", value: parseFloat(t.text) };
    if (t.kind === "string") return { type: "str", value: t.text };
    if (t.kind === "lparen") {
      const inner = this.parseOr();
      this.expect("rparen");
      return inner;
    }
    if (t.kind === "ident") {
      if (this.peek().kind === "lparen") {
        this.next();
        const args: AstNode[] = [];
        if (this.peek().kind !== "rparen") {
          args.push(this.parseOr());
          while (this.peek().kind === "comma") {
            this.next();
            args.push(this.parseOr());
          }
        }
        this.expect("rparen");
        return { type: "call", name: t.text, args };
      }
      return { type: "ident", name: t.text };
    }
    throw new FormulaError(`Unexpected token "${t.text}"`);
  }
}

function asNumber(v: Value, what: string): number {
  if (typeof v !== "number" || !Number.isFinite(v)) {
    throw new FormulaError(`Expected a number for ${what}`);
  }
  return v;
}

function asList(v: Value, what: string): number[] {
  if (Array.isArray(v)) {
    if (v.length === 0) throw new FormulaError(`${what} is empty`);
    return v;
  }
  if (typeof v === "number") return [v];
  throw new FormulaError(`Expected a list of numbers for ${what}`);
}

function meanOf(list: number[]): number {
  return list.reduce((a, b) => a + b, 0) / list.length;
}

function parseDate(value: Value): Date {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new FormulaError(`Expected a date (YYYY-MM-DD), got "${String(value)}"`);
  }
  const d = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) throw new FormulaError(`Invalid date "${value}"`);
  return d;
}

function evalNode(node: AstNode, env: InputValues): Value {
  switch (node.type) {
    case "num":
      return node.value;
    case "str":
      return node.value;
    case "ident": {
      if (!(node.name in env)) {
        throw new FormulaError(`Unknown input "${node.name}"`);
      }
      return env[node.name];
    }
    case "unary":
      return -asNumber(evalNode(node.arg, env), "unary minus");
    case "binary": {
      const op = node.op;
      if (op === "&&") {
        const l = evalNode(node.left, env);
        if (!l) return 0;
        return evalNode(node.right, env) ? 1 : 0;
      }
      if (op === "||") {
        const l = evalNode(node.left, env);
        if (l) return 1;
        return evalNode(node.right, env) ? 1 : 0;
      }
      const l = evalNode(node.left, env);
      const r = evalNode(node.right, env);
      if (op === "==") return l === r ? 1 : 0;
      if (op === "!=") return l !== r ? 1 : 0;
      const ln = asNumber(l, "left side");
      const rn = asNumber(r, "right side");
      switch (op) {
        case "+": return ln + rn;
        case "-": return ln - rn;
        case "*": return ln * rn;
        case "/":
          if (rn === 0) throw new FormulaError("Division by zero");
          return ln / rn;
        case "%":
          if (rn === 0) throw new FormulaError("Division by zero");
          return ln % rn;
        case "^": return Math.pow(ln, rn);
        case "<": return ln < rn ? 1 : 0;
        case "<=": return ln <= rn ? 1 : 0;
        case ">": return ln > rn ? 1 : 0;
        case ">=": return ln >= rn ? 1 : 0;
        default: throw new FormulaError(`Unknown operator "${op}"`);
      }
    }
    case "call": {
      const name = node.name;
      if (name === "if") {
        if (node.args.length !== 3) throw new FormulaError("if() needs 3 arguments");
        const cond = evalNode(node.args[0], env);
        return evalNode(cond ? node.args[1] : node.args[2], env);
      }
      const args = node.args.map((a) => evalNode(a, env));
      const nums = (what: string) => args.map((a) => asNumber(a, what));
      switch (name) {
        case "sqrt": return Math.sqrt(asNumber(args[0], "sqrt"));
        case "pow": return Math.pow(asNumber(args[0], "pow"), asNumber(args[1], "pow"));
        case "log": return Math.log10(asNumber(args[0], "log"));
        case "ln": return Math.log(asNumber(args[0], "ln"));
        case "exp": return Math.exp(asNumber(args[0], "exp"));
        case "abs": return Math.abs(asNumber(args[0], "abs"));
        case "round": return Math.round(asNumber(args[0], "round"));
        case "floor": return Math.floor(asNumber(args[0], "floor"));
        case "ceil": return Math.ceil(asNumber(args[0], "ceil"));
        case "min": return Math.min(...nums("min"));
        case "max": return Math.max(...nums("max"));
        case "sum": return asList(args[0], "sum").reduce((a, b) => a + b, 0);
        case "count": return asList(args[0], "count").length;
        case "mean": return meanOf(asList(args[0], "mean"));
        case "median": {
          const list = [...asList(args[0], "median")].sort((a, b) => a - b);
          const mid = Math.floor(list.length / 2);
          return list.length % 2 ? list[mid] : (list[mid - 1] + list[mid]) / 2;
        }
        case "mode": {
          const list = asList(args[0], "mode");
          const freq = new Map<number, number>();
          for (const v of list) freq.set(v, (freq.get(v) ?? 0) + 1);
          let best = list[0];
          let bestCount = 0;
          for (const [v, c] of freq) {
            if (c > bestCount) {
              best = v;
              bestCount = c;
            }
          }
          return best;
        }
        case "stdev":
        case "stdev_sample": {
          const list = asList(args[0], name);
          const m = meanOf(list);
          const denom = name === "stdev" ? list.length : list.length - 1;
          if (denom <= 0) throw new FormulaError("Not enough values for standard deviation");
          const variance = list.reduce((acc, v) => acc + (v - m) * (v - m), 0) / denom;
          return Math.sqrt(variance);
        }
        case "age_years":
        case "age_months":
        case "age_days": {
          const birth = parseDate(args[0]);
          const now = new Date();
          const msPerDay = 86_400_000;
          const days = Math.floor((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - birth.getTime()) / msPerDay);
          if (days < 0) throw new FormulaError("Birth date is in the future");
          if (name === "age_days") return days;
          let years = now.getUTCFullYear() - birth.getUTCFullYear();
          const m = now.getUTCMonth() - birth.getUTCMonth();
          if (m < 0 || (m === 0 && now.getUTCDate() < birth.getUTCDate())) years--;
          if (name === "age_years") return years;
          return years * 12 + ((now.getUTCMonth() - birth.getUTCMonth() + 12) % 12);
        }
        default:
          throw new FormulaError(`Unknown function "${name}"`);
      }
    }
  }
}

/** Evaluate one expression string against input values. */
export function evaluateExpression(expression: string, env: InputValues): number {
  const ast = new Parser(tokenize(expression)).parse();
  const value = evalNode(ast, env);
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new FormulaError(`Expression did not produce a number: "${expression}"`);
  }
  return value;
}

/** Parse a comma-separated list input into numbers. */
export function parseList(raw: string): number[] {
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map((s) => {
      const n = Number(s);
      if (!Number.isFinite(n)) throw new FormulaError(`"${s}" is not a number`);
      return n;
    });
}

function coerceInputs(def: CalculatorDefinition, raw: InputValues): InputValues {
  const env: InputValues = {};
  for (const input of def.inputs) {
    let provided = raw[input.id];
    if (provided === undefined || provided === "") {
      if (input.default !== undefined) {
        provided = input.default;
      } else {
        throw new FormulaError(`Missing input "${input.id}"`);
      }
    }
    if (input.type === "list") {
      env[input.id] =
        typeof provided === "string" ? parseList(provided) : provided;
    } else if (input.type === "number") {
      const n = typeof provided === "number" ? provided : Number(provided);
      if (!Number.isFinite(n)) {
        throw new FormulaError(`"${input.label}" must be a number`);
      }
      env[input.id] = n;
    } else {
      env[input.id] = provided;
    }
  }
  return env;
}

function roundTo(value: number, decimals: number): number {
  const f = Math.pow(10, decimals);
  return Math.round(value * f) / f;
}

/** Evaluate a whole calculator definition against raw user inputs. */
export function evaluateCalculator(
  def: CalculatorDefinition,
  rawInputs: InputValues,
): EvaluationResult {
  try {
    const env = coerceInputs(def, rawInputs);
    const values: Record<string, number | string> = {};

    if (def.calculation.type === "unit-conversion") {
      const value = asNumber(env["value"], "value");
      const from = String(env["fromUnit"]);
      const to = String(env["toUnit"]);
      const units = def.calculation.units;
      if (!units[from] || !units[to]) {
        throw new FormulaError("Unknown unit selected");
      }
      const result = (value * units[from].factor) / units[to].factor;
      values["result"] = roundTo(result, 4);
      return { values };
    }

    if (def.calculation.type === "temperature") {
      const value = asNumber(env["value"], "value");
      const from = String(env["fromUnit"]);
      const to = String(env["toUnit"]);
      let celsius: number;
      if (from === "C") celsius = value;
      else if (from === "F") celsius = ((value - 32) * 5) / 9;
      else if (from === "K") celsius = value - 273.15;
      else throw new FormulaError("Unknown temperature unit");
      let result: number;
      if (to === "C") result = celsius;
      else if (to === "F") result = (celsius * 9) / 5 + 32;
      else if (to === "K") result = celsius + 273.15;
      else throw new FormulaError("Unknown temperature unit");
      values["result"] = roundTo(result, 2);
      return { values };
    }

    // formula
    const primary = evaluateExpression(def.calculation.expression, env);
    const calc = def.calculation;
    // First output takes the primary expression result; other outputs may
    // reference earlier outputs by id in their own expressions.
    const extendedEnv: InputValues = { ...env };
    for (const out of calc.outputs) {
      if (out.kind === "band") {
        const sourceVal = values[out.source ?? ""] ?? primary;
        if (typeof sourceVal !== "number") {
          throw new FormulaError(`Band source "${out.source}" is not a number`);
        }
        const band =
          out.bands?.find((b) => b.max === null || sourceVal <= b.max) ??
          out.bands?.[out.bands.length - 1];
        values[out.id] = band ? band.label : "";
        continue;
      }
      const decimals = out.decimals ?? 2;
      let val: number;
      if (out.expression) {
        val = evaluateExpression(out.expression, extendedEnv);
      } else {
        val = primary;
      }
      values[out.id] = roundTo(val, decimals);
      extendedEnv[out.id] = values[out.id] as number;
    }
    return { values };
  } catch (err) {
    return { values: {}, error: err instanceof Error ? err.message : String(err) };
  }
}
