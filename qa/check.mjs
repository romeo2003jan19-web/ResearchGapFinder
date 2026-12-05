import {readFileSync} from "node:fs";
import {validateBatch} from "./validate.mjs";
if(!process.argv[2]) { console.error("Usage: node qa/check.mjs batch.json [previous-gaps.json]"); process.exit(2); }
const batch=JSON.parse(readFileSync(process.argv[2],"utf8"));
const previous=process.argv[3]?JSON.parse(readFileSync(process.argv[3],"utf8")):[];
const issues=validateBatch(batch,previous);
console.log(JSON.stringify({passed:issues.length===0,issues},null,2));
if(issues.length) process.exitCode=1;
