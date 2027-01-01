import {writeFileSync} from 'node:fs';
import {rect as r,path as p,group as g,text as t} from './art.mjs';

const browser = r(0,1,16,14,'#b899ff',2)+r(1,5,14,9,'#493872')+
 p('M2 2h2v2H2zM5 2h2v2H5z','#47376f')+
 p('M3 12V7h4v2h6v3z','#e1ceff')+r(9,7,4,1,'#a38bd8');
const linkedin = r(0,0,16,16,'#72c4ff',2)+
 p('M3 3h2v2H3zM3 6h2v7H3zM7 6h2v1h1V6h2v1h1v6h-2V8H9v5H7z','#173455');
const instagram = r(0,0,16,16,'#ff91bd',4)+r(2,2,12,12,'#432337',3)+
 r(4,4,8,8,'#ffb3a7',4)+r(6,6,4,4,'#432337',2)+r(11,3,2,2,'#ffdbac');
const envelope = r(0,2,16,12,'#ffb881',2)+
 p('M1 3h14v1h-2v1h-2v1H9v1H7V6H5V5H3V4H1z','#ffedd4')+
 p('M0 4h2v1h2v1h2v1h4V6h2V5h2V4h2v2h-2v1h-2v1h-2v1H6V8H4V7H2V6H0z','#a04e43');
for(const [id,label,icon,stroke,bg,width] of [
 ['portfolio','Portfolio',browser,'#584678','#2c2444',103],
 ['linkedin','LinkedIn',linkedin,'#365676','#1c3049',103],
 ['instagram','Instagram',instagram,'#794662','#432337',116],
 ['email','Email',envelope,'#70463f','#39262c',84]
]){
 for(const compact of [false,true]){
  const w=compact?180:width;
  const h=compact?44:34;
  const x=compact && ['linkedin','email'].includes(id)?5:0;
  const y=compact && ['instagram','email'].includes(id)?8:0;
  const art=r(x,y,w-5,h,stroke,6)+r(x+1,y+1,w-7,h-2,bg,5)+
    g(compact?x+15:10,y+(h-16)/2,icon)+
    t(compact?x+41:33,y+h/2+5,label,compact?15:13,'#fff8ef',600);
  const boxHeight=h+y;
  writeFileSync('assets/link-'+id+(compact?'-compact':'')+'.svg',
   `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${boxHeight}" viewBox="0 0 ${w} ${boxHeight}"><title>${label}</title>${art}</svg>\n`);
 }
}
