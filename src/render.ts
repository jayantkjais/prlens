import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { analyze } from "./engine";
export type Report = ReturnType<typeof analyze> & {
  base: string;
  head: string;
};
export function summary(r: Report) {
  const safe = (s: string) =>
    "    " + s.replace(/[\r\n\u0000-\u001f]/g, " ").slice(0, 300);
  return [
    "## PRLens · " +
      (r.reasons.length ? "Review recommended" : "Impact overview"),
    "",
    r.changed.length +
      " changed files · " +
      r.impacts.filter((i) => !i.test).length +
      " dependent modules · " +
      r.tests.length +
      " recommended tests",
    "",
    ...Object.entries({
      "Review signals": r.reasons,
      "Recommended tests": r.tests,
      "Import evidence": r.impacts.map(
        (i) =>
          i.snapshot +
          " · " +
          i.path
            .map((e) => e.from + ":" + e.line + " imports " + e.to)
            .join(" / "),
      ),
    }).flatMap(([name, items]) => [
      "### " + name,
      "",
      ...items.slice(0, 30).map(safe),
      ...(!items.length ? ["None found."] : []),
      "",
    ]),
    "Download the prlens artifact for all paths. Static dependencies indicate possible impact only.",
    "",
  ].join("\n");
}
export function render(r: Report) {
  const asset = (ext: string) =>
    readFileSync(join(__dirname, "view." + ext), "utf8");
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PRLens · Impact report</title><style>${asset("css")}</style><body><div id="root"></div><script id="data" type="application/json">${JSON.stringify(r).replaceAll("<", "\\u003c")}</script><script>${asset("js").replace(/<\/script/gi, "<\\/script")}</script></body></html>`;
}
