import {readFileSync,writeFileSync} from 'node:fs';
import {rect as r,path as p,text as t,group as g,repeat} from './art.mjs';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const star=(x,y,c)=>g(x,y,p('M3 0h2v3h3v2H5v3H3V5H0V3h3z',c));
function illustration(key,invite){
 const gold='#ffcb78',dark='#30253e';
 const calendar=r(3,9,38,35,'#b04b55',4)+r(3,6,38,35,gold,4)+
 p('M3 18V9h2V6h34v2h2v10z','#e55069')+
 r(9,2,4,9,'#fff3cc',1)+r(30,2,4,9,'#fff3cc',1)+
 repeat(8,i=>r(8+i%4*8,22+Math.floor(i/4)*8,4,4,'#b65549',1));
 const letter=r(0,0,30,20,'#85b6d8',2)+r(0,0,30,17,'#e5faff',2)+
 p('M0 2h4v2h4v2h4v2h6V6h4V4h4V2h4v3h-4v2h-4v2h-4v2h-6V9H8V7H4V5H0z','#89aaca')+
 p('M0 18v-2h4v-2h4v-2h4v-2h6v2h4v2h4v2h4v2z','#c5e1ff')+r(12,8,6,6,'#f06766',2);
 const monitor=r(0,6,48,33,'#6a628b',3)+r(2,8,44,27,dark,2)+r(20,39,8,4,'#baabd4')+r(13,43,22,2,'#baabd4')+
 p('M9 15l9 6-9 6v-4l4-2-4-2zM21 25h12v3H21z','#89efd0');
 if(key==='tithibara')return calendar+(invite?g(22,26,letter):'');
 if(key==='ohomed')return r(0,10,43,25,'#b0e8d0',4)+repeat(7,i=>r(5+i*5,21-i%4*2,3,4+i%4*4,dark));
 if(key==='assignly')return g(0,8,letter,1.6);
 if(key==='learning')return r(0,7,32,32,gold,15)+r(31,30,14,14,'#7bbaff',7);
 return monitor;
}
function wrap(str,max){
 const lines=[''];
 let weight=0;
 for(const word of str.split(' ')){
   const width=Array.from(word).reduce((w,c)=>w+(/[ilI.,’'!:]/.test(c)?.31:/[MW@]|[^\x00-\x7F]/.test(c)?1:/[A-Zmw]/.test(c)?.78:.57),0);
   if(width>max)throw Error('Please shorten long words in the card.');
   if(weight&&weight+.3+width>max){lines.push('');weight=0}
   lines[lines.length-1]+=(weight?' ':'')+word;
   weight+=width+.3;
 }
 return lines;
}
export function render(state){
 const {name,url,note,key}=state;
 const alt=esc('Currently working on '+name+' — '+note);
 for(const small of [false,true]){
   const w=small?394:800,top=small?15:18,x=small?18:26;
   const titles=wrap(name,small?8.7:15);
   const lines=wrap(note,small?20:27);
   const y=(small?94:109)+(titles.length-1)*36;
   const h=y+(lines.length-1)*24+28;
   const art=g(0,top,r(0,0,w,h,'#212239',12)+
    r(x,21,9,9,'#7deabe',3)+t(x+18,30,'CURRENTLY WORKING ON',small?12:13,'#9adfc7',600,true)+
    titles.map((line,i)=>t(x,(small?68:78)+36*i,esc(line),small?28:36,'#fff7e9',700)).join('')+
    lines.map((line,i)=>t(x,y+24*i,esc(line),small?17:19,'#d9dcef',400)).join('')+
    g(small?290:607,small?14:(h-124)/2,
      star(0,9,'#f6ba74')+star(57,2,'#a6eadc')+star(69,29,'#f78f91')+
      g(10,4,illustration(key,url.includes('/new-year'))),small?1.28:2.35));
   writeFileSync('assets/now'+(small?'-small':'')+'.svg',
     `<svg xmlns="http://www.w3.org/2000/svg" width="${w*2}" height="${(h+top)*2}" viewBox="0 0 ${w} ${h+top}"><title>${alt}</title>${art}</svg>\n`);
 }
 const md=readFileSync('README.md','utf8');
 const markers=/<!-- focus:start -->[\s\S]*?<!-- focus:end -->/;
 if(!markers.test(md))throw Error('Focus markers missing.');
 const card=`<a href="${esc(url)}"><picture><source media="(max-width: 600px)" srcset="assets/now-small.svg"><img width="100%" src="assets/now.svg" alt="${alt}"></picture></a>`;
 writeFileSync('README.md',md.replace(markers,()=>`<!-- focus:start -->\n${card}\n<!-- focus:end -->`));
}
