import {writeFileSync} from 'node:fs';
export const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
export const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
export const group=(x,y,art,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`;
export const text=(x,y,str,size,color,weight=500,mono=false)=>`<text x="${x}" y="${y}" fill="${color}" font-family="${mono?'Menlo,Consolas,monospace':'Arial,Helvetica,sans-serif'}" font-weight="${weight}" font-size="${size}">${str}</text>`;
export const anim=(name,art,delay=0)=>`<g class="${name}" style="animation-delay:${delay}s">${art}</g>`;
export const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
export function save(name,w,h,title,art) {
writeFileSync('assets/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${w*2}" height="${h*2}" viewBox="0 0 ${w} ${h}">
<title>${title}</title>
<style>
@media(prefers-reduced-motion:no-preference){
.type{animation:type 1.7s steps(14) both}
.float{animation:float 3s steps(5) infinite alternate}
.spark{animation:spark 2.4s steps(3) infinite alternate}
.scan{animation:scan 3s steps(26) infinite alternate}
.wave{animation:wave .7s steps(4) infinite alternate}
.blink{animation:blink 4s steps(1) infinite}
}
@keyframes type{from{transform:translateX(-214px)}to{transform:translateX(0)}}
@keyframes float{to{transform:translateY(-4px)}}
@keyframes spark{to{opacity:.25}}
@keyframes scan{to{transform:translateY(34px)}}
@keyframes wave{to{transform:scaleY(.25)}}
@keyframes blink{95%{opacity:0}}
</style>
${art}
</svg>\n`)
}
export const star=(x,y,c,s=1)=>group(x,y,anim('spark',path('M2 0h1v2h2v1H3v2H2V3H0V2h2z',c),-x%5),s);
export const cat=path('M1 4V0h2v2h2v1h5V2h2V0h2v12h4V8h2v6H0V4z','#201b32')+
 path('M2 4V2h1v2h1v1H2zM11 4h1V2h1v3h-2z','#ca806f')+
 anim('blink',path('M3 7h2v2H3zM10 7h2v2h-2z','#ffd57b'))+rect(7,9,1,1,'#eb9381');
