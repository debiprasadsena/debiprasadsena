import {save,rect as r,path as p,text as t,anim as a,group as g,repeat,star,cat} from './art.mjs';
import {readFileSync} from 'node:fs';
const days=JSON.parse(readFileSync(0,'utf8')).slice(-28);
if(days.length!==28 || days.some(d=>!Number.isInteger(d.contributionCount)||!/^\d{4}-\d\d-\d\d$/.test(d.date)))throw Error('Expected 28 contribution days');
const dates=days[0].date+' — '+days[27].date;
function plant(n,i){
 const h=Math.min(22,3+Math.round(Math.sqrt(n)*4));
 const color=['#ffb365','#ff83a1','#c3acff','#ffe980'][i%4];
 return g(8+i*8,36,n===0?r(-1,-1,3,1,'#8b7159'):
 r(0,-h,1,h,'#7cbf78')+
 repeat(Math.floor(h/5),j=>g(0,-3-j*5,p(j%2?'M0 0v-2h2v-1h2v2H2v1z':'M0 0h-2v-1h-2v-2h2v1h2z',j%2?'#75be76':'#41a878')))+
 (n<3?r(-1,-h,3,3,color):g(0,-h,p('M-1 -3h3v2h2v3H2v2h-3V2h-2v-3h2z',color)+r(0,0,1,1,'#693d40'))));
}
save('garden',800,136,'Contribution garden · '+dates,
 r(0,0,800,136,'#212039',12)+t(18,24,'28 DAYS  /  '+days.reduce((sum,d)=>sum+d.contributionCount,0)+' CONTRIBUTIONS',14,'#b2edc8',700,true)+
 t(570,24,dates,14,'#e4d8f2',500,true)+
 repeat(13,i=>star(20+i*60,31+i*31%32,'#ffe198',1.4))+
 g(0,4,r(0,36,266,6,'#61404a')+r(0,36,266,2,'#427254')+
 days.map((d,i)=>plant(d.contributionCount,i)).join('')+
 g(235,22,cat)+g(252,14,a('float',t(0,0,'z',5,'#ffbe7e',700))),3));
