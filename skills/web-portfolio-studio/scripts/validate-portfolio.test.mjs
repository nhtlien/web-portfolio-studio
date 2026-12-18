import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validatePortfolio } from "./validate-portfolio.mjs";

const example=JSON.parse(await readFile(new URL("../assets/portfolio-manifest.example.json",import.meta.url),"utf8"));
const fixture = () => structuredClone(example);
const has = (result,fragment) => result.errors.some(s=>s.includes(fragment));
test("valid fictional multi-category portfolio has no errors or warnings",()=>{
  assert.deepEqual(validatePortfolio(fixture()),{errors:[],warnings:[]});
});
test("no KPI or benchmark is required for an AI skill",()=>{
  const data=fixture();
  const skill=data.projects.find(p=>p.type==="ai-skill");
  assert.ok(!skill.sections.includes("kpi")&&!skill.sections.includes("benchmark"));
  assert.equal(validatePortfolio(data).errors.length,0);
});
test("reject empty KPI and benchmark sections",()=>{
  const data=fixture();
  data.projects[0].sections.push("kpi","benchmark");
  const r=validatePortfolio(data);
  assert.ok(has(r,"omit the KPI section"));
  assert.ok(has(r,"omit the benchmark section"));
});
test("reject non-measured metrics, incomplete evidence and invalid values",()=>{
  const data=fixture(),p=data.projects[0];
  p.sections.push("kpi");
  p.metrics=[{name:"Signups",value:"100",status:"target"}];
  const r=validatePortfolio(data);
  assert.ok(has(r,"finite measured number"));
  assert.ok(has(r,"only measured KPIs"));
  assert.ok(has(r,".source"));
});
test("accept a structurally complete measured KPI (does not verify its truth)",()=>{
  const data=fixture(),p=data.projects[0];
  p.sections.push("kpi");
  p.metrics=[{name:"Completed tasks",definition:"Tasks finished by test users",value:0,unit:"tasks",period:"Example test session",source:"Fictional test fixture",status:"measured"}];
  assert.equal(validatePortfolio(data).errors.length,0);
});
test("reject unassigned projects, unknown references and duplicate IDs",()=>{
  const data=fixture();
  data.categories[0].projectIds=["unknown-project"];
  data.projects[1].id=data.projects[0].id;
  const r=validatePortfolio(data);
  assert.ok(has(r,"duplicate project ID"));
  assert.ok(has(r,"unknown project ID"));
  assert.ok(has(r,"unassigned project"));
});
test("executed tests require evidence and environment",()=>{
  const data=fixture();
  data.projects[1].tests[0].status="passed";
  assert.ok(has(validatePortfolio(data),"required for an executed test"));
  Object.assign(data.projects[1].tests[0],{expected:"Focus moves",actual:"Focus moved",environment:"Fictional test fixture",date:"Example date"});
  assert.equal(validatePortfolio(data).errors.length,0);
});
test("warn about private records before a public export",()=>{
  const data=fixture();
  data.projects[0].visibility="private";
  assert.ok(validatePortfolio(data).warnings.some(s=>s.includes("exclude this entire record")));
});
test("reject unsafe schemes and malformed records",()=>{
  const data=fixture();
  data.projects[0].links=[{label:"Unsafe",url:"javascript:alert(1)"}];
  data.projects.push(null);
  const r=validatePortfolio(data);
  assert.ok(has(r,"absolute HTTP(S) URL"));
  assert.ok(has(r,"expected an object"));
});
