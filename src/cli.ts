#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { analyze, Tree } from "./engine";
import { render, summary } from "./render";
function git(args: string[], input = "") {
  return execFileSync("git", args, { input, maxBuffer: 256 * 1024 * 1024 });
}
function snapshot(ref: string) {
  const tree: Tree = new Map();
  const entries = git(["ls-tree", "-rz", "--full-tree", ref])
    .toString()
    .split("\0")
    .filter(Boolean);
  const sources: string[] = [];
  for (const row of entries) {
    const file = row.slice(row.indexOf("\t") + 1);
    const [mode, , id] = row.split("\t")[0].split(" ");
    tree.set(file, id);
    if (mode.startsWith("100") && /\.(?:[cm]?[jt]sx?|json)$/i.test(file))
      sources.push(file);
  }
  if (sources.length) {
    const data = git(
      ["cat-file", "--batch"],
      sources.map((f) => tree.get(f)).join("\n") + "\n",
    );
    let offset = 0;
    for (const f of sources) {
      const end = data.indexOf(10, offset);
      const size = Number(data.toString("ascii", offset, end).split(" ")[2]);
      if (!Number.isInteger(size)) throw Error("Missing Git object");
      tree.set(f, data.toString("utf8", end + 1, end + 1 + size));
      offset = end + size + 2;
    }
  }
  return tree;
}
function demo() {
  const base: Tree = new Map([["auth.ts", "export const ttl = 30"]]);
  for (const [name, target] of Object.entries({
    session: "auth",
    checkout: "session",
    orders: "checkout",
    payments: "checkout",
    "auth.test": "auth",
    "checkout.test": "checkout",
    "orders.test": "orders",
  }))
    base.set(name + ".ts", "import './" + target + "'");
  return analyze(base, new Map(base).set("auth.ts", "export const ttl = 15"));
}
const [start, end = "HEAD", out = "report"] = process.argv.slice(2);
if (!start)
  throw Error(
    "Usage: prlens <base> [head] [output-directory] or prlens --demo",
  );
const resolve = (ref: string) =>
  git(["rev-parse", "--verify", "--end-of-options", ref + "^{commit}"])
    .toString()
    .trim();
function compare() {
  const head = resolve(end);
  const base = git(["merge-base", resolve(start), head])
    .toString()
    .trim();
  return { base, head, ...analyze(snapshot(base), snapshot(head)) };
}
const report =
  start === "--demo" ? { base: "demo", head: "demo", ...demo() } : compare();
mkdirSync(out, { recursive: true });
writeFileSync(out + "/impact.json", JSON.stringify(report, null, 2));
writeFileSync(out + "/summary.md", summary(report));
writeFileSync(out + "/index.html", render(report));
console.log(
  report.changed.length +
    " changed, " +
    report.impacts.filter((i) => !i.test).length +
    " dependent modules, " +
    report.tests.length +
    " recommended tests. " +
    (report.reasons.length ? "Review recommended." : "") +
    " See " +
    out +
    "/index.html",
);
