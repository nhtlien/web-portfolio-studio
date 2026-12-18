#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const identifier = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const projectTypes = new Set(["marketing","design","ux","web","data-ai","automation","ai-skill","concept","other"]);
const statuses = new Set(["concept","prototype","in-progress","completed","published","archived"]);
const sectionTypes = new Set(["context","research","benchmark","strategy","approach","workflow","resources","deliverables","validation","results","kpi","promotion","limitations","links"]);
const visibilityTypes = new Set(["public","private","redacted"]);
const evidenceStatuses = new Set(["planned","passed","failed","blocked","not-run"]);
const isObject = x => x !== null && typeof x === "object" && !Array.isArray(x);
const nonEmpty = x => typeof x === "string" && x.trim().length > 0;
const arr = x => Array.isArray(x) ? x : [];

export function validatePortfolio(data) {
  const errors = [], warnings = [];
  const fail = (path, message) => errors.push(path + ": " + message);
  const warn = (path, message) => warnings.push(path + ": " + message);
  if (!isObject(data)) return { errors:["manifest: expected an object"], warnings };
  if (data.version !== 1) fail("version","expected 1");
  if (!nonEmpty(data.title)) fail("title","required");
  if (!nonEmpty(data.language)) fail("language","required");
  if (!Array.isArray(data.categories) || !data.categories.length) fail("categories","at least one category is required");
  if (!Array.isArray(data.projects) || !data.projects.length) fail("projects","at least one project is required");
  const categoryIds = new Set(), projectIds = new Set(), assigned = new Map();
  for (const [i,p] of arr(data.projects).entries()) {
    const at = "projects[" + i + "]";
    if (!isObject(p)) { fail(at,"expected an object"); continue; }
    if (!nonEmpty(p.id) || !identifier.test(p.id)) fail(at+".id","use a lowercase hyphenated identifier");
    else if (projectIds.has(p.id)) fail(at+".id","duplicate project ID");
    else projectIds.add(p.id);
    for (const name of ["title","role","summary"]) if (!nonEmpty(p[name])) fail(at+"."+name,"required");
    if (!projectTypes.has(p.type)) fail(at+".type","unsupported project type");
    if (!statuses.has(p.status)) fail(at+".status","unsupported project status");
    if (!visibilityTypes.has(p.visibility)) fail(at+".visibility","expected public, private, or redacted");
    if (p.visibility === "private") warn(at+".visibility","exclude this entire record from any public export");
    if (!Array.isArray(p.sections) || !p.sections.length) fail(at+".sections","at least one relevant section is required");
    const seen = new Set();
    for (const section of arr(p.sections)) {
      if (!sectionTypes.has(section)) fail(at+".sections","unsupported section " + String(section));
      else if (seen.has(section)) fail(at+".sections","duplicate section " + section);
      seen.add(section);
    }
    const metrics = arr(p.metrics), benchmarks = arr(p.benchmarks), tests = arr(p.tests);
    for (const field of ["metrics","benchmarks","tests","deliverables","links"]) {
      if (p[field] !== undefined && !Array.isArray(p[field])) fail(at+"."+field,"expected an array");
    }
    if (seen.has("kpi") && !metrics.length) fail(at+".metrics","omit the KPI section if no measurement exists");
    if (metrics.length && !seen.has("kpi") && !seen.has("results")) warn(at+".metrics","measurements exist but no KPI/results section is selected");
    for (const [j,m] of metrics.entries()) {
      const q = at+".metrics["+j+"]";
      if (!isObject(m)) { fail(q,"expected an object"); continue; }
      for (const f of ["name","definition","unit","period","source"]) if (!nonEmpty(m[f])) fail(q+"."+f,"required for a measured KPI");
      if (typeof m.value !== "number" || !Number.isFinite(m.value)) fail(q+".value","must be a finite measured number");
      if (m.status !== "measured") fail(q+".status","only measured KPIs are permitted here; keep targets separate");
      if (m.denominator !== undefined && (typeof m.denominator !== "number" || !Number.isFinite(m.denominator) || m.denominator <= 0)) fail(q+".denominator","must be positive when supplied");
    }
    if (seen.has("benchmark") && !benchmarks.length) fail(at+".benchmarks","omit the benchmark section if no meaningful comparison exists");
    if (benchmarks.length && !seen.has("benchmark")) warn(at+".benchmarks","comparison exists but no benchmark section is selected");
    for (const [j,b] of benchmarks.entries()) {
      const q=at+".benchmarks["+j+"]";
      if (!isObject(b)) {fail(q,"expected an object"); continue;}
      for (const f of ["comparison","source","date","relevance"]) if (!nonEmpty(b[f])) fail(q+"."+f,"required for an evidence-based comparison");
    }
    if (seen.has("validation") && !tests.length) warn(at+".tests","select representative tests and record whether planned or executed");
    for (const [j,t] of tests.entries()) {
      const q=at+".tests["+j+"]";
      if (!isObject(t)) {fail(q,"expected an object"); continue;}
      if (!nonEmpty(t.name)) fail(q+".name","required");
      if (!evidenceStatuses.has(t.status)) fail(q+".status","unsupported test status");
      if (["passed","failed"].includes(t.status)) {
        for (const f of ["expected","actual","environment","date"]) if (!nonEmpty(t[f])) fail(q+"."+f,"required for an executed test");
      }
    }
    for (const [j,l] of arr(p.links).entries()) {
      const q=at+".links["+j+"]";
      if (!isObject(l)) {fail(q,"expected an object"); continue;}
      if (!nonEmpty(l.label)) fail(q+".label","required");
      try { const u=new URL(l.url); if (!["https:","http:"].includes(u.protocol)) throw new Error(); }
      catch {fail(q+".url","an absolute HTTP(S) URL is required");}
    }
  }
  for (const [i,c] of arr(data.categories).entries()) {
    const at="categories["+i+"]";
    if (!isObject(c)) {fail(at,"expected an object"); continue;}
    if (!nonEmpty(c.id) || !identifier.test(c.id)) fail(at+".id","use a lowercase hyphenated identifier");
    else if (categoryIds.has(c.id)) fail(at+".id","duplicate category ID");
    else categoryIds.add(c.id);
    if (!nonEmpty(c.title)) fail(at+".title","required");
    if (!Array.isArray(c.projectIds) || !c.projectIds.length) fail(at+".projectIds","at least one project is required");
    const local=new Set();
    for (const id of arr(c.projectIds)) {
      if (!projectIds.has(id)) fail(at+".projectIds","unknown project ID " + String(id));
      if (local.has(id)) fail(at+".projectIds","duplicate project ID " + String(id));
      local.add(id);
      assigned.set(id,(assigned.get(id)||0)+1);
    }
  }
  for (const id of projectIds) if (!assigned.has(id)) fail("projects","unassigned project "+id);
  return { errors, warnings };
}

async function main() {
  const path=process.argv[2];
  if (!path) {
    console.error("Usage: node scripts/validate-portfolio.mjs <manifest.json>");
    process.exitCode=2;
    return;
  }
  try {
    const data=JSON.parse(await readFile(path,"utf8"));
    const result=validatePortfolio(data);
    for (const message of result.errors) console.error("ERROR:",message);
    for (const message of result.warnings) console.warn("WARNING:",message);
    console.log("Structure checks:",result.errors.length,"errors;",result.warnings.length,"warnings.");
    if (!result.errors.length) console.log("This does not verify claims, asset rights, links, or browser behavior.");
    process.exitCode=result.errors.length ? 1 : 0;
  } catch (error) {
    console.error("Cannot read manifest:",error.message);
    process.exitCode=2;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
