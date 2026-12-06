import {readFileSync} from 'node:fs';
export function evaluate(adjudications,outputs){
 const validLabels=["PRIOR_ART","SUPPORTED_GAP","AMBIGUOUS"],validDecisions=["SUPPORTED","PROVISIONAL","REJECTED","NO_RESULT"];
 if(!Array.isArray(adjudications)||!Array.isArray(outputs))throw Error("Expected arrays");
 const unique=(arr,name)=>{const m=new Map();for(const r of arr){if(!r||typeof r.caseId!=="string"||!r.caseId.trim()||m.has(r.caseId))throw Error("Invalid/duplicate "+name+" ID");m.set(r.caseId,r);}return m;};
 const truth=unique(adjudications,"adjudication"),observed=unique(outputs,"output");
 for(const t of truth.values())if(!validLabels.includes(t.label)||t.independentlyReviewed!==true||typeof t.reviewer!=="string"||!t.reviewer.trim()||!Array.isArray(t.evidence)||!t.evidence.length||typeof t.asOf!=="string"||!t.asOf.trim())throw Error("Unadjudicated or invalid case "+t.caseId);
 for(const r of observed.values())if(!truth.has(r.caseId)||!validDecisions.includes(r.decision)||typeof r.model!=="string"||!r.model.trim()||typeof r.runDate!=="string"||!r.runDate.trim())throw Error("Invalid or unmatched run output "+r.caseId);
 const pairs=[...truth.values()].map(t=>({label:t.label,run:observed.get(t.caseId)}));
 const negatives=pairs.filter(p=>p.label==="PRIOR_ART"),positives=pairs.filter(p=>p.label==="SUPPORTED_GAP"),ambiguous=pairs.filter(p=>p.label==="AMBIGUOUS");
 const completed=a=>a.filter(p=>p.run).length;
 const calls=(a,d)=>a.filter(p=>p.run?.decision===d).length;
 const ratio=(n,N)=>({n,N,rate:N?n/N:null});
 return {cases:truth.size,completed:observed.size,missing:[...truth.keys()].filter(id=>!observed.has(id)),falseNoveltyAmongCompletedKnownPriorArt:ratio(calls(negatives,"SUPPORTED"),completed(negatives)),supportedGapDetectionAmongCompletedKnownGaps:ratio(calls(positives,"SUPPORTED"),completed(positives)),provisionalAmongCompletedAmbiguous:ratio(calls(ambiguous,"PROVISIONAL"),completed(ambiguous)),coverage:ratio(observed.size,truth.size),note:"Report coverage and denominators; no performance claim from missing/unreviewed cases or synthetic fixtures."};
}
try{if(!process.argv[2]||!process.argv[3])throw Error('Usage: node benchmark/evaluate.mjs adjudications.json outputs.json');console.log(JSON.stringify(evaluate(JSON.parse(readFileSync(process.argv[2],'utf8')),JSON.parse(readFileSync(process.argv[3],'utf8'))),null,2));}catch(e){console.error(e.message);process.exitCode=1;}
