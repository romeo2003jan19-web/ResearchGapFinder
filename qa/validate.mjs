// Structural validation only; never a novelty oracle.
export function validateBatch(batch,ledger=null){
 const errors=[], fail=(code,where)=>errors.push({code,where});
 const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
 const txt=x=>typeof x==="string"&&!!x.trim();
 const norm=x=>String(x??"").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
 const url=x=>typeof x==="string"&&/^https?:\/\/[^\s/]+(?:[/?#][^\s]*)?$/i.test(x);
 const date=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!isNaN(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
 const gates=["A","B","C","D"], tiers=["A","B","C"], classes=["theoretical","methodological","empirical","computational","implementation"];
 const merit=["STRONG","MODERATE","WEAK"], confidence=["HIGH","MODERATE","LOW"], fit=["CONFIRMED","CONDITIONAL","UNCONFIRMED","INFEASIBLE"];
 if(!obj(batch))return [{code:"INVALID_BATCH",where:"batch"}];
 if(batch.schemaVersion!==3)fail("SCHEMA_VERSION","batch");
 if(!txt(batch.field)||!tiers.includes(batch.tier)||!date(batch.asOf)||!Array.isArray(batch.limitations)||!batch.limitations.every(txt))fail("BATCH_METADATA","batch");
 if(batch.tier==="C"&&!batch.limitations?.length)fail("TIER_LIMITS","batch");
 if(!Array.isArray(batch.gaps))return [...errors,{code:"INVALID_GAPS",where:"batch"}];
 const gs=batch.gaps;
 if(gs.length>10)fail("BATCH_LIMIT","batch");
 if(!["COMPLETE","INCOMPLETE"].includes(batch.batchStatus))fail("BATCH_STATUS","batch");
 if(batch.batchStatus==="COMPLETE"&&gs.length!==10)fail("BATCH_COMPLETENESS","batch");
 if(batch.batchStatus==="INCOMPLETE"&&(gs.length>=10||!txt(batch.shortfallReason)||batch.missingCount!==10-gs.length))fail("SHORTFALL_REASON","batch");
 if(batch.batchStatus==="COMPLETE"&&(batch.shortfallReason!==undefined||batch.missingCount!==undefined))fail("BATCH_STATUS","batch");
 if(batch.theoryOverride===true&&!txt(batch.theoryOverrideReason))fail("THEORY_OVERRIDE","batch");
 if(batch.theoryOverride!==true&&gs.filter(g=>g?.type==="theoretical").length>Math.floor(gs.length*.2))fail("THEORY_MIX","batch");
 let prev=[], rejected=[];
 if(ledger!==null){
  if(!obj(ledger)||ledger.schemaVersion!==3||norm(ledger.field)!==norm(batch.field)||!Array.isArray(ledger.delivered)||!Array.isArray(ledger.rejected)||!date(ledger.asOf)||ledger.asOf>batch.asOf){fail("INVALID_LEDGER","batch");}
  else {
   prev=ledger.delivered; rejected=ledger.rejected;
   if(batch.continuationApproved!==true&&prev.length)fail("CONTINUATION_PERMISSION","batch");
   if(prev.some((g,i)=>!obj(g)||g.number!==i+1||!txt(g.id)||!txt(g.title)||!txt(g.contribution))||rejected.some(g=>!obj(g)||!txt(g.contribution)||!txt(g.reason)))fail("LEDGER_RECORD","batch");
  }
 }
 const ids=new Set(),titles=new Set(),claims=new Set();
 for(const g of prev){if(!obj(g))continue; if(ids.has(g.id)||titles.has(norm(g.title))||claims.has(norm(g.contribution)))fail("LEDGER_DUPLICATE","batch");ids.add(g.id);titles.add(norm(g.title));claims.add(norm(g.contribution));}
 const rejectedClaims=new Set(rejected.map(g=>norm(g?.contribution)));
 let last=null;
 for(let i=0;i<gs.length;i++){
  const g=gs[i],w=`gap ${i+1}`;
  if(!obj(g)){fail("INVALID_GAP",w);continue;}
  if(g.number!==prev.length+i+1)fail("NUMBERING",w);
  if(!txt(g.id)||ids.has(g.id)||titles.has(norm(g.title))||claims.has(norm(g.contribution)))fail("DUPLICATE",w);
  if(rejectedClaims.has(norm(g.contribution))&&!txt(g.reopenedReason))fail("REJECTED_REPEAT",w);
  ids.add(g.id);titles.add(norm(g.title));claims.add(norm(g.contribution));
  for(const k of ["title","contribution","problem","approach","baseline","metric","pilot","falsification","importance","threat","semanticReview"])if(!txt(g[k]))fail("MISSING_"+k.toUpperCase(),w);
  if(!classes.includes(g.type)||!["LOW","MODERATE","HIGH","FRONTIER"].includes(g.difficulty))fail("CLASSIFICATION",w);
  if(g.requiresFoundationalTheory===true&&(g.type!=="theoretical"||!["HIGH","FRONTIER"].includes(g.difficulty)))fail("THEORY_DISGUISE",w);
  if(!merit.includes(g.merit)||!confidence.includes(g.confidence))fail("RANK_LABEL",w);
  if(!obj(g.gates)||!gates.every(k=>["PASS","UNKNOWN","FAIL"].includes(g.gates[k])&&txt(g.gateEvidence?.[k])))fail("GATE_EVIDENCE",w);
  if(gates.some(k=>g.gates?.[k]==="FAIL"))fail("FAILED_GATE",w);
  const unknown=gates.filter(k=>g.gates?.[k]==="UNKNOWN");
  if(!Array.isArray(g.unverifiedGates)||g.unverifiedGates.length!==unknown.length||!unknown.every(k=>g.unverifiedGates.includes(k)))fail("UNKNOWN_GATES",w);
  if(g.priorArtEquivalent===true||![false,null].includes(g.priorArtEquivalent))fail("NOVELTY_EQUIVALENT",w);
  if(g.semanticDuplicate===true)fail("SEMANTIC_DUPLICATE",w);
  const supported=g.status==="SUPPORTED";
  if(!supported&&g.status!=="PROVISIONAL")fail("STATUS",w);
  if(supported&&(batch.tier==="C"||!gates.every(k=>g.gates?.[k]==="PASS")||g.priorArtEquivalent!==false))fail("SUPPORTED_GATE",w);
  if(!supported&&(!unknown.length||g.confidence==="HIGH"||!txt(g.nextCheck)))fail("PROVISIONAL_GATE",w);
  if(batch.tier==="C"&&g.gates?.B==="PASS")fail("TIER_NOVELTY",w);
  if(!obj(g.scooping)||!["LOW","MEDIUM","HIGH","UNKNOWN"].includes(g.scooping.level)||!txt(g.scooping.reason))fail("SCOOPING",w);
  if(!obj(g.fit)||!fit.includes(g.fit.status)||!txt(g.fit.reason)||!Array.isArray(g.fit.access))fail("RESOURCE_FIT",w);
  else {
   const records=g.fit.access;
   if(records.some(x=>!obj(x)||(!url(x.url)&&!txt(x.userConfirmation))||!date(x.checkedDate)||x.checkedDate>batch.asOf||!txt(x.detail)))fail("ACCESS_EVIDENCE",w);
   if(g.fit.status==="CONFIRMED"&&!records.length)fail("CONFIRMED_ACCESS",w);
  }
  if(!Array.isArray(g.papers)||g.papers.length<1||g.papers.length>3)fail("PAPER_COUNT",w);
  let full=0, credible=0;
  const refs=new Set();
  for(const p of Array.isArray(g.papers)?g.papers:[]){
   if(!obj(p)||!txt(p.title)||!url(p.url)||!["FULL_TEXT","ABSTRACT","SNIPPET","METADATA"].includes(p.access)||typeof p.identityVerified!=="boolean"||!["CLEAR","UNKNOWN","RETRACTED"].includes(p.retractionStatus)||!txt(p.evidenceLocation)){fail("PAPER_EVIDENCE",w);continue;}
   if(p.retractionStatus==="RETRACTED")fail("RETRACTED",w);
   const key=norm(p.doi||p.url);if(refs.has(key))fail("DUPLICATE_PAPER",w);refs.add(key);
   if(p.identityVerified&&p.retractionStatus!=="RETRACTED"){credible++;if(p.access==="FULL_TEXT"&&p.retractionStatus==="CLEAR")full++;}
  }
  if(!credible)fail("NO_TRACEABLE_ANCHOR",w);
  const na=g.noveltyAssessment, focused=na?.route==="FOCUSED";
  const nonMaterial=Array.isArray(na?.nonMaterialUnavailable)?na.nonMaterialUnavailable:[];
  if(na!==undefined){
   if(!obj(na)||!["STANDARD","FOCUSED"].includes(na.route)||!["unexplored","incremental improvement","validation/replication","transferability","uncertainty/robustness","other"].includes(na.contributionClass)||!["baseline","residualLimitation","desiredLevel","proposedAdvance","rationale"].every(k=>txt(na[k]))||!Array.isArray(na.nonMaterialUnavailable)||new Set(nonMaterial).size!==nonMaterial.length||nonMaterial.some(k=>!["theses","proceedings","preprints","other"].includes(k)||g.coverage?.[k]!=="UNAVAILABLE"))fail("NOVELTY_ASSESSMENT",w);
   if(g.gates?.B==="PASS"&&na?.materialThreatsResolved!==true)fail("NOVELTY_ASSESSMENT",w);
   if(focused&&(!obj(na.independentRoute)||!["second scholarly source","citation chasing"].includes(na.independentRoute.kind)||!txt(na.independentRoute.detail)||na.contributionClass==="unexplored"))fail("FOCUSED_ROUTE",w);
  }
  if(supported&&full<(focused?1:2))fail("FULL_TEXT_MINIMUM",w);
  if(g.gates?.A==="PASS"&&full<1)fail("PROBLEM_FULL_TEXT",w);
  const qs=Array.isArray(g.counterSearch)?g.counterSearch:[];const queries=new Set(),sources=new Set();
  if(!Array.isArray(g.counterSearch))fail("COUNTER_LOG",w);
  for(const q of qs){if(!obj(q)||!txt(q.source)||!txt(q.query)||!date(q.date)||q.date>batch.asOf||!txt(q.result)){fail("COUNTER_LOG",w);continue;}queries.add(norm(q.query));sources.add(norm(q.source));}
  const coverageKeys=["allYears","recent","theses","proceedings","preprints","other"];
  if(!obj(g.coverage)||!txt(g.coverageNotes)||!coverageKeys.every(k=>["CHECKED","UNAVAILABLE","NOT_APPLICABLE"].includes(g.coverage[k])))fail("COVERAGE",w);
  const diversity=focused?(sources.size>=1&&(sources.size>=2||na?.independentRoute?.kind==="citation chasing")):sources.size>=2;
  if(g.gates?.B==="PASS"&&(queries.size<(focused?2:4)||!diversity||g.coverage?.allYears!=="CHECKED"||g.coverage?.recent!=="CHECKED"||coverageKeys.some(k=>g.coverage?.[k]==="UNAVAILABLE"&&!nonMaterial.includes(k))||full<(focused?1:2)||g.priorArtEquivalent!==false))fail("COUNTER_SEARCH_MINIMUM",w);
  const rank=[supported?0:1,merit.indexOf(g.merit),confidence.indexOf(g.confidence),fit.indexOf(g.fit?.status)];
  if(last){const first=rank.findIndex((v,j)=>v!==last[j]);if(first>=0&&rank[first]<last[first])fail("RANK_ORDER",w);}
  last=rank;
 }
 return errors;
}
