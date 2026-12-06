import {doi,parseCSV,parseRIS,normalizeRecord,deduplicate,recovery,matchISSN} from './core.mjs';
function tests(){
 const outcomes=[];const check=(name,fn)=>{try{if(!fn())throw Error("Assertion failed");outcomes.push({name,pass:true});}catch(e){outcomes.push({name,pass:false,error:e.message});}};
 const throws=fn=>{try{fn();return false;}catch{return true;}};
 check("DOI normalization",()=>doi("https://doi.org/10.1000/ABC")==="10.1000/abc");
 check("Invalid DOI",()=>doi("abc")===null);
 check("CSV quoted comma",()=>parseCSV('title,doi\r\n"A, B",10.1000/a')[0].title==="A, B");
 check("CSV multiline escaped quote",()=>parseCSV('title\n"A ""B""\nC"')[0].title==='A "B"\nC');
 check("CSV BOM and semicolon",()=>parseCSV("\uFEFFtitle;year\nA;2024",";")[0].year==="2024");
 check("CSV malformed row",()=>throws(()=>parseCSV("a,b\n1")));
 check("CSV malformed quote",()=>throws(()=>parseCSV('a\n"bad')));
 check("CSV duplicate header",()=>throws(()=>parseCSV("a,a\n1,2")));
 check("RIS multi author",()=>parseRIS("TY  - JOUR\nAU  - One\nAU  - Two\nTI  - Test\nER  -")[0].AU.length===2);
 check("RIS incomplete record",()=>throws(()=>parseRIS("TY  - JOUR\nTI  - Test")));
 check("RIS normalize",()=>normalizeRecord(parseRIS("TY  - JOUR\nDO  - 10.1000/A\nPY  - 2025/01/01\nER  -")[0],"RIS").year==="2025");
 check("DOI dedup across sources",()=>deduplicate([{doi:"10.1000/a",source:"a"},{doi:"https://doi.org/10.1000/A",source:"b"}]).observedIdentifierGroups===1);
 check("title not silently merged",()=>{const r=deduplicate([{title:"Same",year:2025},{title:"Same",year:2025}]);return r.observedIdentifierGroups===2&&r.manualReview.length===1;});
 check("stable IDs source scoped",()=>deduplicate([{stableId:"1",source:"a"},{stableId:"1",source:"b"}]).observedIdentifierGroups===2);
 check("conflicting identifiers flagged",()=>deduplicate([{doi:"10.1000/a",stableId:"x",source:"a"},{doi:"10.1000/b",stableId:"x",source:"a"}]).manualReview.length===1);
 check("seed recovery unique DOI",()=>{const r=recovery([{doi:"10.1000/a",eligible:true,searchable:true},{doi:"10.1000/a",eligible:true,searchable:true},{doi:"10.1000/b",eligible:true,searchable:true}],[{doi:"10.1000/a"}]);return r.n===1&&r.N===2&&r.recovery===.5;});
 check("empty seeds undefined",()=>recovery([],[]).recovery===null);
 check("missing eligible seed DOI",()=>throws(()=>recovery([{eligible:true,searchable:true}],[])));
 check("SJR matched year/category",()=>matchISSN([{issn:"1234-567X"}],[{issn:"1234567X",year:2025,category:"Engineering",quartile:"Q1"}],2025,"engineering")[0].status==="CANDIDATE_MATCH");
 check("SJR wrong year not matched",()=>matchISSN([{issn:"1234-567X"}],[{issn:"1234567X",year:2024,category:"Engineering"}],2025,"engineering")[0].status==="NOT_FOUND");
 return outcomes;
}
const results=tests(); for(const x of results)console.log(`${x.pass?'PASS':'FAIL'} ${x.name}${x.pass?'':': '+x.error}`);console.log(`${results.filter(x=>x.pass).length}/${results.length} passed`);if(results.some(x=>!x.pass))process.exitCode=1;
