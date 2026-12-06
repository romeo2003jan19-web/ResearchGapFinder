import {readFileSync} from "node:fs";
import {parseCSV,parseRIS,normalizeRecord,deduplicate,recovery,matchISSN} from "./core.mjs";
const read=p=>JSON.parse(readFileSync(p,"utf8"));
const [cmd,...args]=process.argv.slice(2);
try{
 let result;
 if(cmd==="import"&&args.length){const [file,source=file,delimiter=","]=args;const data=readFileSync(file,"utf8");const rows=/\.ris$/i.test(file)?parseRIS(data):parseCSV(data,delimiter);result=rows.map(r=>normalizeRecord(r,source));}
 else if(cmd==="dedup"&&args.length){result=deduplicate(args.flatMap(p=>{const r=read(p);if(!Array.isArray(r))throw Error("Expected array: "+p);return r;}));}
 else if(cmd==="recovery"&&args.length===2){result=recovery(read(args[0]),read(args[1]));}
 else if(cmd==="issn"&&args.length===4){result=matchISSN(read(args[0]),read(args[1]),args[2],args[3]);}
 else throw Error("Usage: data.mjs import FILE [SOURCE] [DELIMITER] | dedup RECORDS.json ... | recovery SEEDS.json RECORDS.json | issn JOURNALS.json RANKINGS.json YEAR CATEGORY");
 console.log(JSON.stringify(result,null,2));
}catch(e){console.error(e.message);process.exitCode=1;}
