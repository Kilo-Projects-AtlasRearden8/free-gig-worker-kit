import { strict as assert } from "node:assert";
import { test } from "node:test";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const HTML_DIR = join(ROOT, "html");
const MD_DIR = join(ROOT, "worksheets");

const worksheets = [
  "mileage-log",
  "earnings-tracker",
  "expense-log",
  "tax-savings-worksheet",
];

function read(rel) {
  return readFileSync(join(ROOT, rel), "utf8");
}

function html(name) {
  return readFileSync(join(HTML_DIR, `${name}.html`), "utf8");
}

function md(name) {
  return readFileSync(join(MD_DIR, `${name}.md`), "utf8");
}

test("LICENSE exists with the exact Asdale Dynamics copyright line", () => {
  const license = read("LICENSE");
  assert.ok(license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"));
});

test("README exists, credits Asdale Dynamics, LLC, and has a Usage section", () => {
  const readme = read("README.md");
  assert.ok(/^## Usage/m.test(readme), "README must have a Usage section");
  assert.ok(readme.includes("Asdale Dynamics, LLC"));
  assert.ok(readme.includes("open ") || readme.includes("html/"));
});

test("no stubs, TODOs, or placeholder content in worksheets", () => {
  for (const name of worksheets) {
    const mdContent = md(name);
    assert.ok(!/TODO|FIXME|placeholder|lorem ipsum/gi.test(mdContent), `${name}.md has placeholder content`);
    const htmlContent = html(name);
    assert.ok(!/TODO|FIXME|placeholder|lorem ipsum/gi.test(htmlContent), `${name}.html has placeholder content`);
  }
});

test("every worksheet has a Markdown and an HTML version", () => {
  for (const name of worksheets) {
    assert.ok(existsSync(join(MD_DIR, `${name}.md`)), `missing worksheets/${name}.md`);
    assert.ok(existsSync(join(HTML_DIR, `${name}.html`)), `missing html/${name}.html`);
  }
});

test("each HTML worksheet is fillable, printable, self-contained, and credited", () => {
  for (const name of worksheets) {
    const h = html(name);
    assert.ok(h.includes("<form"), `${name}.html must be a fillable form`);
    assert.ok(h.includes("<input"), `${name}.html must have input fields`);
    assert.ok(h.includes("@media print"), `${name}.html must have print styles`);
    assert.ok(!h.includes("http://") && !h.includes("https://"), `${name}.html must load no external resources`);
    assert.ok(h.includes("Asdale Dynamics, LLC"), `${name}.html must credit Asdale Dynamics, LLC`);
  }
});

test("each Markdown worksheet contains usable tables and instructions", () => {
  for (const name of worksheets) {
    const m = md(name);
    assert.ok(m.includes("|"), `${name}.md should contain tables`);
    assert.ok(m.includes("Asdale Dynamics, LLC"), `${name}.md should credit Asdale Dynamics, LLC`);
  }
});
