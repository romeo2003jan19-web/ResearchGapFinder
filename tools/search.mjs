// Optional bounded provider retrieval, not a screened literature corpus.
import {doi} from "./core.mjs";
const [provider,query,start,end,pageArg="3"]=process.argv.slice(2);
const maxPages=Number(pageArg), perPage=100;
const validDate=x=>/^\d{4}-\d{2}-\d{2}$/.test(x??"")&&!isNaN(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function get(u){
 for(let i=0;i<3;i++){
  let response;
  try{response=await fetch(u,{signal:AbortSignal.timeout(20000),headers:{"User-Agent":"ResearchGapFinder/3.0"+(process.env.CROSSREF_MAILTO?" (mailto:"+process.env.CROSSREF_MAILTO+")":"")}});}
  catch(e){if(i===2)throw Error("Network or timeout failure");await delay(1000*(i+1));continue;}
  if(response.ok)return response.json();
  if((response.status===429||response.status>=500)&&i<2){const h=response.headers.get("retry-after"),s=h&&/^\d+$/.test(h)?Number(h):i+1;if(s>30)throw Error("Provider retry interval exceeds budget");await delay(s*1000);continue;}
  throw Error("Provider HTTP "+response.status);
 }
}
try{
 if(!["openalex","crossref"].includes(provider)||!query?.trim()||!validDate(start)||!validDate(end)||start>end||!Number.isInteger(maxPages)||maxPages<1||maxPages>20)throw Error("Usage: search.mjs openalex|crossref QUERY YYYY-MM-DD YYYY-MM-DD [1-20 pages]");
 let cursor="*",total=null,records=[],pages=0,limitations=[],exhausted=false;
 for(let i=0;i<maxPages;i++){
  const u=new URL(provider==="openalex"?"https://api.openalex.org/works":"https://api.crossref.org/works");
  if(provider==="openalex"){
   u.searchParams.set("search",query);u.searchParams.set("filter","from_publication_date:"+start+",to_publication_date:"+end);u.searchParams.set("per-page",String(perPage));
   if(process.env.OPENALEX_API_KEY)u.searchParams.set("api_key",process.env.OPENALEX_API_KEY);
  }else{
   u.searchParams.set("query",query);u.searchParams.set("filter","from-pub-date:"+start+",until-pub-date:"+end);u.searchParams.set("rows",String(perPage));
   if(process.env.CROSSREF_MAILTO)u.searchParams.set("mailto",process.env.CROSSREF_MAILTO);
  }
  u.searchParams.set("cursor",cursor);
  let data;try{data=await get(u);}catch(e){limitations.push(e.message);break;}
  const rows=provider==="openalex"?data.results:data.message?.items;
  const next=provider==="openalex"?data.meta?.next_cursor:data.message?.["next-cursor"];
  const count=provider==="openalex"?data.meta?.count:data.message?.["total-results"];
  if(!Array.isArray(rows)){limitations.push("Unexpected response schema");break;}
  if(total===null&&Number.isFinite(count))total=count;
  pages++;
  for(const r of rows){
   if(provider==="openalex")records.push({doi:doi(r.doi),stableId:r.id,title:r.display_name??"",year:r.publication_year??null,source:provider,url:r.doi??r.id,type:r.type??null});
   else records.push({doi:doi(r.DOI),stableId:r.DOI??null,title:r.title?.[0]??"",year:r.published?.["date-parts"]?.[0]?.[0]??null,source:provider,url:r.URL??null,type:r.type??null});
  }
  if(rows.length===0||rows.length<perPage){exhausted=true;break;}
  if(!next||next===cursor){limitations.push("Cursor missing or repeated before exhaustion");break;}
  cursor=next;await delay(250);
 }
 if(!exhausted&&!limitations.length)limitations.push("Page budget reached");
 const result={provider,query,start,end,checkedAt:new Date().toISOString(),providerReportedHits:total,pages,retrieved:records.length,exhausted,limitations,note:"Provider totals are not screened counts; deduplicate, screen and inspect manually.",records};
 console.log(JSON.stringify(result,null,2));
 if(!pages)process.exitCode=2;
}catch(e){console.error(e.message);process.exitCode=1;}
