import {writeFileSync} from 'node:fs';
import {rect as r,path as p,group as g,text as t} from './art.mjs';

const browser = r(0,1,16,14,'#b899ff',2)+r(1,5,14,9,'#493872')+
 p('M2 2h2v2H2zM5 2h2v2H5z','#47376f')+
 p('M3 12V7h4v2h6v3z','#e1ceff')+r(9,7,4,1,'#a38bd8');
const linkedin = r(0,0,16,16,'#72c4ff',2)+
 p('M3 3h2v2H3zM3 6h2v7H3zM7 6h2v1h1V6h2v1h1v6h-2V8H9v5H7z','#173455');
const envelope = r(0,2,16,12,'#ffb881',2)+
 p('M1 3h14v1h-2v1h-2v1H9v1H7V6H5V5H3V4H1z','#ffedd4')+
 p('M0 4h2v1h2v1h2v1h4V6h2V5h2V4h2v2h-2v1h-2v1h-2v1H6V8H4V7H2V6H0z','#a04e43');
for(const [id,label,icon,stroke,bg,width] of [
 ['portfolio','Portfolio',browser,'#584678','#2c2444',122],
 ['linkedin','LinkedIn',linkedin,'#365676','#1c3049',122],
 ['email','Email',envelope,'#70463f','#39262c',100]
]){
 for(const compact of [false,true]){
  const w=compact?width-25:width;
  const h=compact?38:44;
  const art=r(2,1,w-4,h-2,stroke,h/2)+r(3,2,w-6,h-4,bg,h/2)+
    g(compact?11:17,compact?11:12,icon,compact?1:1.25)+
    t(compact?33:45,compact?24:27,label,compact?13:15,'#fff8ef',600);
  writeFileSync('assets/link-'+id+(compact?'-compact':'')+'.svg',
   `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><title>${label}</title>${art}</svg>\n`);
 }
}
