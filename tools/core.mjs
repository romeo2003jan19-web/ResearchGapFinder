export function doi(value){
 const s=String(value??"").trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//i,"").replace(/^doi:\s*/i,"");
 return /^10\.\d{4,9}\/\S+$/i.test(s)?s.toLowerCase():null;
}

export function parseCSV(input,delimiter=","){
 if(![",",";","\t"].includes(delimiter))throw Error("Unsupported delimiter");
 const rows=[];let row=[],v="",quoted=false,closed=false;
 const field=()=>{row.push(v);v="";closed=false;};
 const finish=()=>{field();if(row.some(x=>x!==""))rows.push(row);row=[];};
 input=String(input).replace(/^\uFEFF/,"");
 for(let i=0;i<input.length;i++){
  const c=input[i];if(quoted){if(c==='"'){if(input[i+1]==='"'){v+='"';i++;}else{quoted=false;closed=true;}}else v+=c;continue;}
  if(c===delimiter){field();continue;}if(c==="\r"||c==="\n"){if(c==="\r"&&input[i+1]==="\n")i++;finish();continue;}
  if(closed)throw Error("Invalid character after quoted CSV field");
  if(c==='"'){if(v!=="")throw Error("Unexpected CSV quote");quoted=true;}else v+=c;
 }
 if(quoted)throw Error("Unclosed CSV quote");if(v!==""||row.length||closed)finish();
 if(!rows.length)return [];const headers=rows.shift().map(x=>x.trim());if(headers.some(x=>!x)||new Set(headers).size!==headers.length)throw Error("Missing or duplicate CSV headers");
 return rows.map((r,i)=>{if(r.length!==headers.length)throw Error("CSV column count mismatch at record "+(i+2));return Object.fromEntries(headers.map((h,j)=>[h,r[j]]));});
}

export function parseRIS(input){
 const result=[];let record=null,last=null;
 for(const line of String(input).replace(/^\uFEFF/,"").split(/\r?\n/)){
  const m=line.match(/^([A-Z0-9]{2})\s{2}-\s?(.*)$/);
  if(!m){if(record&&last&&line.trim())record[last][record[last].length-1]+=" "+line.trim();continue;}
  const [,tag,val]=m;
  if(tag==="TY"){if(record)throw Error("RIS record missing ER");record={TY:[val]};last="TY";}
  else if(tag==="ER"){if(!record)throw Error("Unexpected RIS ER");result.push(record);record=null;last=null;}
  else if(record){(record[tag]??=[]).push(val);last=tag;}
 }
 if(record)throw Error("RIS record missing ER");return result;
}

export function normalizeRecord(r,source){
 const key=x=>String(x).toLowerCase().replace(/[^a-z0-9]/g,"");
 const by=Object.fromEntries(Object.entries(r).map(([k,v])=>[key(k),v]));
 const get=(...ks)=>{for(const k of ks){const v=by[key(k)];if(v!=null&&String(v).trim())return Array.isArray(v)?v.join("; "):String(v);}return "";};
 const rawYear=get("year","publication_year","PY","Y1","publication date");
 return {doi:doi(get("doi","DO")),title:get("title","display_name","TI","T1"),authors:get("authors","author","AU","A1"),year:rawYear.match(/\b(?:19|20)\d{2}\b/)?.[0]??null,stableId:get("id","stable_id","UT","AN"),url:get("url","UR"),source,raw:r};
}

export function deduplicate(records){
 const groups=[], index=new Map(), review=new Map(), candidates=[];
 for(const r of records){
  if(!r||typeof r!=="object")throw Error("Invalid record");
  const d=doi(r.doi), sid=String(r.stableId??"").trim(), source=String(r.source??"");
  // DOI is global; provider IDs only within the same source. Never auto-merge fuzzy titles or preprint/final versions.
  const keys=[d?"doi:"+d:null,sid&&source?"id:"+source+":"+sid:null].filter(Boolean);
  const hits=[...new Set(keys.map(k=>index.get(k)).filter(Boolean))];
  let g=hits.length===1?hits[0]:null;
  if(hits.length>1||(g&&d&&g.doi&&g.doi!==d)){
   candidates.push({reason:"identifier conflict",record:r,groupIds:hits.map(x=>x.groupId)});g=null;
  }
  if(!g){g={groupId:groups.length+1,doi:d,records:[]};groups.push(g);}
  g.records.push(r);if(!g.doi&&d)g.doi=d;
  for(const k of keys)if(!index.has(k))index.set(k,g);
  const title=String(r.title??"").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
  if(title){const k=title+"|"+String(r.year??"");const previous=review.get(k)??new Set();for(const old of previous)if(old!==g.groupId&&!candidates.some(c=>c.reason==="title-year match, manual review"&&c.groupIds.includes(old)&&c.groupIds.includes(g.groupId)))candidates.push({reason:"title-year match, manual review",groupIds:[old,g.groupId]});previous.add(g.groupId);review.set(k,previous);}
 }
 return {retrieved:records.length,observedIdentifierGroups:groups.length,groups,manualReview:candidates};
}

export function recovery(seeds,records){
 if(!Array.isArray(seeds)||!Array.isArray(records))throw Error("Seeds and records must be arrays");
 const eligible=new Set(),found=new Set(records.map(r=>doi(r?.doi)).filter(Boolean));let excluded=0;
 for(const s of seeds){if(s?.eligible===true&&s?.searchable===true){const d=doi(s.doi);if(!d)throw Error("Eligible searchable seed needs DOI; assess non-DOI seeds manually");eligible.add(d);}else excluded++;}
 const recovered=[...eligible].filter(x=>found.has(x));
 return {n:recovered.length,N:eligible.size,recovery:eligible.size?recovered.length/eligible.size:null,excludedSeedRecords:excluded,missing:[...eligible].filter(x=>!found.has(x)),note:"Diagnostic seed recovery, not corpus recall."};
}

export function matchISSN(records,ranking,year,category){
 const ids=s=>String(s??"").match(/\b\d{4}-?\d{3}[\dXx]\b/g)?.map(x=>x.replace("-","").toUpperCase())??[];
 if(!year||!category)throw Error("Supply publication year and selected subject category");
 return records.map(r=>{
  const wanted=new Set(ids(r.issn));
  const matches=ranking.filter(x=>String(x.year)===String(year)&&String(x.category).trim().toLowerCase()===String(category).trim().toLowerCase()&&ids(x.issn).some(v=>wanted.has(v)));
  return {issn:r.issn,year,category,matches,status:matches.length===1?"CANDIDATE_MATCH":matches.length?"AMBIGUOUS":"NOT_FOUND"};
 });
}
