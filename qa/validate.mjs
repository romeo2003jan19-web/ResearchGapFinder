// Deterministic structural validation only; not a truth or novelty oracle.
export function validateBatch(batch, previous=[]) {
  const issues=[];
  const classes=["theoretical","methodological","empirical","computational","implementation"];
  const countries=["Bangladesh","Japan","Australia","Canada","USA","UK"];
  const statuses=["READY","CONDITIONAL","STRATEGIC ONLY","NO MATCH FOUND","UNKNOWN"];
  const fail=(code,where)=>issues.push({code,where});
  const nonempty=x=>typeof x==="string"&&x.trim().length>0;
  const link=x=>typeof x==="string"&&/^https?:\/\/[^/\s]+(?:\/[^\s]*)?$/.test(x);
  const norm=x=>String(x??"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  if(!batch||typeof batch!=="object")return [{code:"INVALID_BATCH",where:"batch"}];
  if(!nonempty(batch.field))fail("FIELD_REQUIRED","batch");
  if(batch.continuationQuestion!=="Should I continue searching for the next 10 research gaps?")fail("CONTINUATION_QUESTION","batch");
  if(batch.autoContinue!==false)fail("CONTINUATION_PERMISSION","batch");
  if(!Array.isArray(previous))return [...issues,{code:"INVALID_HISTORY",where:"batch"}];
  if(previous.length&&batch.userApprovedContinuation!==true)fail("CONTINUATION_PERMISSION","batch");
  if(!Array.isArray(batch.gaps))return [...issues,{code:"INVALID_GAPS",where:"batch"}];
  const gaps=batch.gaps;
  if(gaps.length>10)fail("BATCH_LIMIT","batch");
  if(gaps.length<10&&!nonempty(batch.shortfallReason))fail("SHORTFALL_REASON","batch");
  const theoretical=gaps.filter(g=>g?.type==="theoretical").length;
  if(theoretical>Math.floor(gaps.length*0.3))fail("THEORY_MIX","batch");
  const seenIds=new Set(previous.map(g=>g.id));
  const seenTitles=new Set(previous.map(g=>norm(g.title)));
  const seenClaims=new Set(previous.map(g=>norm(g.contribution)));
  let lastScore=Infinity;
  gaps.forEach((g,i)=>{
    const w=`gap ${i+1}`;
    if(!g||typeof g!=="object"){fail("INVALID_GAP",w);return;}
    if(g.number!==previous.length+i+1)fail("NUMBERING",w);
    if(!nonempty(g.id)||seenIds.has(g.id)||seenTitles.has(norm(g.title))||seenClaims.has(norm(g.contribution)))fail("DUPLICATE",w);
    seenIds.add(g.id);seenTitles.add(norm(g.title));seenClaims.add(norm(g.contribution));
    for(const k of ["title","contribution","gap","approach","resources","metric","importance","noveltyEvidence","densityEvidence","sensitivityEvidence","semanticReview","difficultyReason"])if(!nonempty(g[k]))fail("MISSING_"+k.toUpperCase(),w);
    if(!classes.includes(g.type))fail("GAP_TYPE",w);
    if(!["low","moderate","high","frontier"].includes(g.difficulty))fail("DIFFICULTY",w);
    if(g.requiresFoundationalTheory===true&&(g.type!=="theoretical"||!["high","frontier"].includes(g.difficulty)))fail("THEORY_DISGUISE",w);
    if(g.status!=="VERIFIED"||!["A","B","C","D"].every(k=>g.gates?.[k]==="PASS"))fail("SCIENTIFIC_GATE",w);
    if(g.priorArtEquivalent!==false)fail("NOVELTY_UNRESOLVED",w);
    if(g.semanticDuplicate!==false)fail("SEMANTIC_REVIEW",w);
    if(!Array.isArray(g.papers)||g.papers.length<2||g.papers.length>3)fail("PAPER_COUNT",w);
    else{
      const refs=new Set();
      for(const paper of g.papers){
        if(!paper||!nonempty(paper.title)||!link(paper.url)||paper.identityVerified!==true||paper.retracted!==false||!nonempty(paper.evidenceLocation))fail("PAPER_EVIDENCE",w);
        if(!paper)continue;
        const key=norm(paper.doi||paper.url);if(refs.has(key))fail("DUPLICATE_PAPER",w);refs.add(key);
        if(!["Q1","PROVISIONAL_Q1","NON_Q1","UNKNOWN","CONFERENCE","OTHER"].includes(paper.rank))fail("PAPER_RANK",w);
        if(["Q1","PROVISIONAL_Q1"].includes(paper.rank)&&(!link(paper.rankingUrl)||!nonempty(paper.system)||!nonempty(paper.category)||!Number.isInteger(paper.rankingYear)||!Number.isInteger(paper.publicationYear)))fail("Q1_EVIDENCE",w);
        if(paper.rank==="Q1"&&paper.rankingYear!==paper.publicationYear)fail("Q1_YEAR",w);
      }
    }
    const ratings=g.ratings,weights={novelty:35,underexploration:25,importance:25,feasibility:15};
    if(!ratings||!Object.keys(weights).every(k=>Number.isFinite(ratings[k])&&ratings[k]>=0&&ratings[k]<=5))fail("SCIENTIFIC_RATINGS",w);
    else {
      const expected=Object.entries(weights).reduce((sum,[k,v])=>sum+v*ratings[k]/5,0);
      if(!Number.isFinite(g.scientificScore)||Math.abs(expected-g.scientificScore)>0.051)fail("SCIENTIFIC_SCORE",w);
    }
    if(g.scientificScore>lastScore)fail("RANK_ORDER",w);
    lastScore=g.scientificScore;
    const funding=g.funding;
    if(!funding||!statuses.includes(funding.status))fail("FUNDING_STATUS",w);
    else{
      if(funding.status==="UNKNOWN"?funding.score!==null:!Number.isFinite(funding.score)||funding.score<0||funding.score>5)fail("FUNDING_SCORE",w);
      if(!countries.every(c=>nonempty(funding.countries?.[c]?.result)&&nonempty(funding.countries?.[c]?.sourceOrLimitation)))fail("FUNDING_COVERAGE",w);
      if(["READY","CONDITIONAL"].includes(funding.status)&&(!link(funding.officialUrl)||!["OPEN","UPCOMING"].includes(funding.callStatus)||!nonempty(funding.checkedDate)))fail("FUNDING_CALL",w);
      if(funding.status==="READY"&&(funding.eligibilityConfirmed!==true||funding.score!==5))fail("FUNDING_ELIGIBILITY",w);
      if(funding.status==="CONDITIONAL"&&funding.score>4)fail("FUNDING_SCORE",w);
    }
  });
  return issues;
}
