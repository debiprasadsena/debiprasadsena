import {save,rect as r,path as p,text as t,anim as a,group as g,repeat,star,cat} from './art.mjs';
import {readFileSync} from 'node:fs';
const days=JSON.parse(readFileSync(0,'utf8')).slice(-28);
if(days.length!==28 || days.some(d=>!Number.isInteger(d.contributionCount)||!/^\d{4}-\d\d-\d\d$/.test(d.date)))throw Error('Expected 28 contribution days');
const total=days.reduce((sum,d)=>sum+d.contributionCount,0);
const date=i=>new Date(days[i].date).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
function plant(n){
 if(!n)return r(-4,-3,9,3,'#9892ab');
 const h=n<4?8:n<10?15:22;
 return r(0,-h,2,h,'#87d999')+
 p('M0 -2h-4v-2h-3v-3h4v2h3zM2 -4v-3h3v-2h4v3H6v2z','#69c48e')+
 (n<4?'':g(0,-h,p('M-2 -6h6v3h3v6H4v3h-6V3h-3v-6h3z',n<10?'#ff91b0':'#ffd260')+r(-1,-2,4,4,'#733443')));
}
const centered=(x,y,s,size,c)=>'<g text-anchor="middle">'+t(x,y,s,size,c,600)+'</g>';
const mint='#abedca',cream='#fcf3e2';
function week(k){
 const start=7*k;
 return r(0,0,188,103,'#302e48',8)+centered(94,21,date(start)+' – '+date(start+6),15,mint)+
 r(8,67,172,3,'#67505a')+repeat(7,j=>{
   const {contributionCount:n}=days[start+j];
   return g(18+j*25,67,plant(n)+centered(1,24,n,14,n?cream:'#bcb6cc'));
 });
}
for(const small of [false,true]){
 const cols=small?2:4, w=small?394:800, h=small?302:195;
 const key=[[0,'0'],[1,'1–3'],[4,'4–9'],[10,'10+']].map(([n,label],i)=>
  g((small?22:390)+i*89,h-12,plant(n)+t(15,-2,label,15,cream,600))).join('');
 save(small?'garden-small':'garden',w,h,'GitHub contributions · '+date(0)+' – '+date(27),
  r(0,0,w,h,'#212039',12)+t(14,28,total+' contributions in 28 days',19,cream,700)+
  g(w-45,10,cat,1.5)+repeat(4,k=>g((small?6:12)+k%cols*(small?194:196),40+Math.floor(k/cols)*110,week(k)))+
  (small?'':t(15,180,'Contributions per day',16,mint,600))+key);
}
