/*CORE*/
const W=[2,7,6,5,4,3,2];
const TAB={S:"JZIHGFEDCBA",T:"JZIHGFEDCBA",F:"XWUTRQPNMLK",G:"XWUTRQPNMLK",M:"XWUTRQPNJLK"};
const OFF={S:0,T:4,F:0,G:4,M:3};
const SERIES={S:"Citizen or PR, registered before 2000",T:"Citizen or PR, registered from 2000",F:"Foreigner, FIN issued before 2000",G:"Foreigner, FIN issued 2000 to 2021",M:"Foreigner, FIN issued from 2022 (letter table is community-derived)"};
function calc(p,d){const prod=d.map((x,i)=>x*W[i]);const s=prod.reduce((a,b)=>a+b,0)+OFF[p];return{prod,s,r:s%11,letter:TAB[p][s%11]}}
function letterFor(p,digits){return calc(p,[...digits].map(Number)).letter}
function clean(raw){return String(raw??"").toUpperCase().replace(/[\s\-\.]/g,"")}
function validate(raw){
 const v=clean(raw);
 if(!v)return{ok:false,code:"empty",msg:"Type a number to check."};
 if(/^\d{7}[A-Z]?$/.test(v)){
  const fits=Object.keys(TAB).filter(p=>v.length===8&&letterFor(p,v.slice(0,7))===v[7]);
  return{ok:false,code:"noprefix",fits,msg:fits.length?`Missing the first letter. It checks out with ${fits.join(" or ")} in front.`:"Missing the first letter (S, T, F, G or M)."};
 }
 if(!/^[A-Z]/.test(v)||!TAB[v[0]])return{ok:false,code:"prefix",msg:`"${v[0]}" isn't a prefix. Use S, T, F, G or M.`};
 const p=v[0],body=v.slice(1);
 if(/O/.test(body.slice(0,7))&&/^[\dO]{7}/.test(body))return{ok:false,code:"letterO",msg:"There's a letter O among the digits. Did you mean zero?"};
 if(!/^\d{7}[A-Z]?$/.test(body)){
  const n=(body.match(/^\d*/)[0]).length;
  return{ok:false,code:"format",msg:n!==7?`Needs exactly 7 digits after ${p}; found ${n}.`:"Only one letter is allowed after the digits."};
 }
 const d=body.slice(0,7),c=calc(p,[...d].map(Number));
 if(body.length===7)return{ok:false,code:"noletter",expected:c.letter,msg:`No last letter yet. It should be ${c.letter}.`};
 const L=body[7];
 if(L===c.letter)return{ok:true,code:"valid",expected:c.letter,msg:"Valid."};
 if(!TAB[p].includes(L))return{ok:false,code:"series",expected:c.letter,msg:`${L} is never used as the last letter of ${p} numbers. It should be ${c.letter}.`};
 return{ok:false,code:"wrong",expected:c.letter,msg:`Doesn't check out. The letter should be ${c.letter}, not ${L}.`};
}
function prefixForYear(y){return y<1968?null:y<2000?"S":"T"}
function guess(dob,tail,L,today){
 const now=today||new Date();
 if(!/^\d{4}-\d{2}-\d{2}$/.test(dob||""))return{err:"Pick a birth date."};
 const dt=new Date(dob+"T00:00");if(isNaN(dt))return{err:"That date doesn't exist."};
 const [Y,Mo,D]=dob.split("-").map(Number);
 if(dt.getFullYear()!==Y||dt.getMonth()+1!==Mo||dt.getDate()!==D)return{err:"That date doesn't exist."};
 if(dt>now)return{err:"That date is in the future."};
 const p=prefixForYear(Y);
 if(!p)return{err:"Numbers before 1968 don't start with the birth year."};
 tail=String(tail??"").trim();
 if(!/^\d{3}$/.test(tail))return{err:"Enter exactly 3 digits."};
 L=String(L??"").toUpperCase();
 if(!TAB[p].includes(L))return{err:`${L||"That"} isn't used as the last letter of ${p} numbers.`};
 const yy=String(Y%100).padStart(2,"0");
 const all=[];for(let n=0;n<100;n++){const d=[...yy,...String(n).padStart(2,"0"),...tail].map(Number);all.push({n,d,ok:calc(p,d).letter===L})}
 const s=new Date(Y,0,1),e=new Date(Y+1,0,1);
 return{p,yy,tail,L,all,hits:all.filter(a=>a.ok),frac:(dt-s)/(e-s)};
}
/*END*/
/*CORE2*/
function rint(n){const a=new Uint32Array(1);(globalThis.crypto||require("crypto").webcrypto).getRandomValues(a);return a[0]%n}
function generate(prefix,year,now){
 const yNow=(now||new Date()).getFullYear();
 let p=prefix==="any"?"STFGM"[rint(5)]:prefix;
 if(year!=null&&year!==""){year=+year;const want=prefixForYear(year);if(!want||year>yNow)return{err:"Pick a year from 1968 to "+yNow+"."};if(p!=="S"&&p!=="T")return{err:"Birth year only applies to S and T."};p=want}
 let yy;
 if(p==="S"||p==="T"){const y=year||(p==="S"?1968+rint(32):2000+rint(yNow-1999));yy=String(y%100).padStart(2,"0")}
 const head=yy??String(rint(100)).padStart(2,"0");
 const d=head+String(rint(100000)).padStart(5,"0");
 return{p,d,nric:p+d+letterFor(p,d)};
}
/*END2*/
/*CORE3*/
function fmt(n,style){if(style==="lower")return n.toLowerCase();if(style==="masked")return n[0]+"****"+n.slice(5);if(style==="spaced")return n[0]+" "+n.slice(1,8)+" "+n[8];return n}
function generateBatch(o,now){
 const yNow=(now||new Date()).getFullYear();
 const count=Math.floor(+o.count);
 if(!(count>=1&&count<=100))return{err:"How many must be 1 to 100."};
 const pref=(o.prefixes||[]).filter(p=>TAB[p]);
 if(!pref.length)return{err:"Pick at least one type."};
 let yf=o.yFrom===""||o.yFrom==null?null:+o.yFrom,yt=o.yTo===""||o.yTo==null?null:+o.yTo;
 if(yf!=null&&(!Number.isInteger(yf)||yf<1968||yf>yNow))return{err:`From year must be 1968 to ${yNow}.`};
 if(yt!=null&&(!Number.isInteger(yt)||yt<1968||yt>yNow))return{err:`To year must be 1968 to ${yNow}.`};
 if(yf!=null&&yt==null)yt=yNow;if(yt!=null&&yf==null)yf=1968;
 if(yf!=null&&yf>yt)[yf,yt]=[yt,yf];
 const span={S:[1968,1999],T:[2000,yNow]};
 const usable=pref.filter(p=>{if(!span[p]||yf==null)return true;return Math.max(yf,span[p][0])<=Math.min(yt,span[p][1])});
 if(!usable.length)return{err:"No chosen type fits that year range. S covers 1968–1999, T covers 2000 on."};
 const mode=o.validity||"valid";
 const seen=new Set(),out=[];let guard=0;
 while(out.length<count&&guard++<count*50){
  const p=usable[rint(usable.length)];let head;
  if(span[p]){const lo=yf!=null?Math.max(yf,span[p][0]):span[p][0],hi=yf!=null?Math.min(yt,span[p][1]):span[p][1];head=String((lo+rint(hi-lo+1))%100).padStart(2,"0")}
  else head=String(rint(100)).padStart(2,"0");
  const d=head+String(rint(1e5)).padStart(5,"0");
  const good=letterFor(p,d);
  const valid=mode==="valid"?true:mode==="invalid"?false:rint(2)===0;
  let L=good;if(!valid){const others=[...TAB[p]].filter(x=>x!==good);L=others[rint(others.length)]}
  const nric=p+d+L;if(seen.has(nric))continue;seen.add(nric);
  out.push({p,d,nric,valid,text:fmt(nric,o.format)});
 }
 if(out.length<count)return{err:"Couldn't make that many different numbers. Widen the range."};
 return{items:out};
}
function exportList(items,as){
 if(as==="comma")return items.map(x=>x.text).join(", ");
 if(as==="json")return JSON.stringify(items.map(x=>x.text));
 if(as==="csv")return "nric,type,valid\n"+items.map(x=>`${x.text},${x.p},${x.valid}`).join("\n");
 return items.map(x=>x.text).join("\n");
}
/*END3*/
/*CORE4*/
function guessPattern(o){
 const now=o.today||new Date();
 const p=String(o.prefix||"").toUpperCase();
 if(!TAB[p])return{err:"Pick a type: S, T, F, G or M."};
 let pat=String(o.pattern??"").toUpperCase().replace(/[\s\-]/g,"").replace(/[*_X]/g,"?");
 if(pat.length!==7)return{err:`Digits need 7 places; found ${pat.length}. Use ? for unknown digits.`};
 if(!/^[\d?]{7}$/.test(pat))return{err:"Use digits 0–9, or ? (also * or _) for unknown ones."};
 const L=String(o.letter||"").toUpperCase();
 if(!TAB[p].includes(L))return{err:`${L||"That"} is never the last letter of ${p} numbers. Use one of ${[...TAB[p]].sort().join(" ")}.`};
 let frac=null,yy=null;
 if(o.dob){
  if(p!=="S"&&p!=="T")return{err:`A birth date doesn't help with ${p} numbers. FINs don't start with the birth year.`};
  if(!/^\d{4}-\d{2}-\d{2}$/.test(o.dob))return{err:"That date doesn't exist."};
  const [Y,Mo,D]=o.dob.split("-").map(Number),dt=new Date(Y,Mo-1,D);
  if(dt.getFullYear()!==Y||dt.getMonth()+1!==Mo||dt.getDate()!==D)return{err:"That date doesn't exist."};
  if(dt>now)return{err:"That date is in the future."};
  const want=prefixForYear(Y);
  if(!want)return{err:"Numbers before 1968 don't start with the birth year."};
  if(want!==p)return{err:`Born in ${Y} means a ${want} number, not ${p}.`};
  yy=String(Y%100).padStart(2,"0");
  for(let i=0;i<2;i++){if(pat[i]!=="?"&&pat[i]!==yy[i])return{err:`Digits 1–2 must be ${yy}, the birth year.`}}
  pat=yy+pat.slice(2);
  frac=(dt-new Date(Y,0,1))/(new Date(Y+1,0,1)-new Date(Y,0,1));
 }
 const unk=[...pat].map((c,i)=>c==="?"?i:-1).filter(i=>i>=0);
 if(unk.length>4)return{err:`Fill in at least 3 digits. ${unk.length} are empty, and at most 4 can be unknown.`};
 const total=10**unk.length,all=[];
 for(let n=0;n<total;n++){const fill=String(n).padStart(unk.length,"0");const d=[...pat];unk.forEach((pos,j)=>d[pos]=fill[j]);const dn=d.map(Number);all.push({n,fill,d:dn,ok:calc(p,dn).letter===L})}
 const hits=all.filter(a=>a.ok);
 let near=null;
 if(frac!=null&&hits.length){const B=Math.min(99,Math.max(10,+o.births||40));const est=frac*B*1000;near=hits.reduce((a,b)=>Math.abs(+b.d.slice(2).join("")-est)<Math.abs(+a.d.slice(2).join("")-est)?b:a).n}
 return{p,pat,L,unk,total,all,hits,near,frac,yy};
}
/*END4*/
