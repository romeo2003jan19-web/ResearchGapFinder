import {readFileSync} from "node:fs";
import {validateBatch} from "./validate.mjs";
try {
 if(!process.argv[2]) throw new Error("Usage: node qa/check.mjs batch.json [previous-ledger.json]");
 const batch=JSON.parse(readFileSync(process.argv[2],"utf8"));
 const ledger=process.argv[3]?JSON.parse(readFileSync(process.argv[3],"utf8")):null;
 const issues=validateBatch(batch,ledger);
 console.log(JSON.stringify({passed:issues.length===0,issues},null,2));
 if(issues.length)process.exitCode=1;
} catch(e){console.error(e.message);process.exitCode=2;}
