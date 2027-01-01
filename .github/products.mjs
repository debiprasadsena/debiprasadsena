import {save,rect as r,path as p,text as t,anim as a,group as g,repeat,star} from './art.mjs';
const white='#fffaee';
function panel(w,h,bg,accent){
 return r(0,0,w,h,bg,14)+
 `<defs><pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="${accent}"/></pattern><linearGradient id="fade"><stop stop-color="${bg}"/><stop offset=".98" stop-color="${bg}" stop-opacity="0"/></linearGradient></defs>`+
 r(w*.48,0,w*.52,h,'url(#dots)',14)+r(w*.48,0,w*.46,h,'url(#fade)');
}
const arrow=(x,y,c)=>g(x,y,p('M0 0h14v14h-3V5L2 14l-2-2 9-9H0z',c));
const pill=r(0,0,14,7,'#90b49f',3)+r(0,0,14,6,white,3)+p('M2 0h5v6H2V5H1V4H0V2h1V1h1z','#ff893d')+r(2,1,4,1,'#ffcf72');
const pack=r(0,2,38,43,'#356d62',3)+r(0,0,38,43,'#b7d7c6',3)+r(1,1,36,40,'#e2eee1',3)+
 repeat(8,i=>g(3+i%2*17,3+Math.floor(i/2)*10,pill))+
 a('scan',r(-4,5,46,2,'#58e5ad')+r(-4,5,46,1,'#eaff91'));
const folder=p('M0 6h14v4h21v25H0z','#8b75e1')+
 a('float',r(5,3,25,23,'#faf0e5')+r(8,6,10,2,'#7257b4')+r(8,11,17,1,'#ad9ad8')+r(8,14,14,1,'#ad9ad8'))+
 p('M0 17h37v16h-2v3H2v-2H0z','#c4a5ff')+r(0,17,37,2,'#edd7ff')+
 p('M23 26v-7h2v-2h8v2h2v7h-3v-6h-6v6z','#392969')+r(21,24,16,13,'#ffcf72',2)+r(28,28,3,6,'#4c3257');
const calendar=r(1,5,36,33,'#ab542d',4)+r(1,3,36,33,'#ffd477',4)+
 p('M1 15V6h2V3h32v2h2v10z','#c92f4d')+
 repeat(2,i=>r(8+i*18,0,4,9,white,1))+
 p('M16 20h7v10h3v2H13v-2h5v-7h-2z','#8d2437')+
 a('spark',p('M28 36v-8h9z',white));
const orbit='<ellipse cx="19" cy="19" rx="18" ry="13" fill="none" stroke="#93c9ff" stroke-dasharray="2 2"/>';
const sky=orbit+r(11,11,16,16,'#ffaf44',7)+r(13,13,12,12,'#ffe592',5)+
 a('float',r(28,21,10,10,'#64c2ff',4)+p('M30 22h5v3h-2v3h-3z','#62ebae'))+
 r(0,11,6,6,'#e5eeff',3)+star(25,1,white)+star(3,28,white);
const projects=[
 ['Assignly','Product','Share design assignments','and track reviews.','#302456','#614e95','#decbff',folder],
 ['Tithibara','Product','Compare Odia calendars','and save lunar birthdays.','#642237','#9a4050','#ffdb8d',calendar],
 ['OhoMed','Concept','Hear medicine labels read','in 11 Indian languages.','#09483f','#347668','#b6f3bb',pack],
 ['Tithibara Learning','Exploration','Explore how the Sun and','Moon shape festival dates.','#19345b','#395888','#a7dcff',sky]
];
projects.forEach(([name,kind,desc,line,bg,accent,c,art],i)=>{
 const slug=name.toLowerCase().replace(' ','-');
 save(slug,394,174,name+' · '+kind+' · '+desc+' '+line,
 panel(394,174,bg,accent)+t(21,30,'0'+(i+1)+'   /   '+kind.toUpperCase(),14,c,700,true)+
 t(20,80,name,i===3?26:37,white,700)+t(21,119,desc,18,white)+t(21,144,line,18,white)+
 g(277,49,a('float',art,-i),2.45)+star(257,41,c,2)+star(360,143,c,2)+arrow(355,19,c));
});
const tools=[
 ['Figma',r(1,0,10,5,'#ff6943',2)+r(6,0,5,5,'#ff9782',2)+r(1,5,5,5,'#b883ff',2)+r(6,5,5,5,'#61caff',3)+r(1,10,5,5,'#34d2a0',3)],
 ['Claude Code',p('M1 3h12v3h2v4h-2v2h-1v2h-1v-2H9v2H8v-2H6v2H5v-2H3v2H2v-2H1v-2h-2V6h2z','#ec956f')+p('M3 6h1v3H3zM10 6h1v3h-1z','#231f35')],
 ['Codex',r(0,1,16,13,'#c5e8f8',2)+p('M3 4h2v1h1v1h1v3H6v1H5v1H3V9h2V6H3zM8 9h5v2H8z','#193959')]
];
save('inventory',800,97,'My toolkit · '+tools.map(e=>e[0]).join(', '),
 r(0,0,800,97,'#222235',11)+tools.map(([name,icon],i)=>g(8+i*263,6,
 r(0,0,256,85,'#33334a',7)+g(107,8,a('float',icon,-.43*i),2.8)+
 `<g text-anchor="middle">${t(128,72,name,16,white,600)}</g>`)).join(''));
save('now',800,42,'Currently working on',r(0,0,800,42,'#212538',8)+a('spark',r(16,15,12,12,'#7ceaae',6))+t(40,27,'CURRENTLY WORKING ON',16,'#b9fadc',700,true)+repeat(12,i=>r(635+i*12,16,8,10,['#7ceaae','#609880','#427c72','#355660'][i%4])));
save('intro',800,87,'Hey, I’m Debi. Product designer and builder in Bengaluru.',
 r(0,0,800,87,'#202033',10)+t(20,37,'Hey, I’m Debi.',32,white,700)+
 t(21,68,'Product designer and builder in Bengaluru.',20,'#e1def6')+
 g(633,23,repeat(7,i=>g(i*19,0,a('spark',r(0,0,14,14,['#ec946b','#c9b3ff','#87ddba'][i%3]),-i*.35)+a('spark',r(0,19,14,14,['#c9b3ff','#87ddba','#ec946b'][i%3]),-i*.52))))+
 a('type',r(233,10,235,32,'#202033')+a('blink',r(233,14,4,28,'#ffbf76'))));
// Narrow profile layouts use shorter lines and larger lettering.
save('intro-small',394,76,'Hey, I’m Debi.',r(0,0,394,76,'#202033',9)+t(14,32,'Hey, I’m Debi.',25,white,700)+a('blink',r(183,12,3,23,'#ffbf76'))+t(14,59,'Product designer and builder in Bengaluru.',17,white));
save('now-small',394,36,'Currently working on',r(0,0,394,36,'#212538',8)+a('spark',r(14,12,12,12,'#7ceaae',6))+t(36,23,'CURRENTLY WORKING ON',14,'#b9fadc',700,true));
save('inventory-small',394,96,'My toolkit',r(0,0,394,96,'#222235',10)+tools.map(([name,icon],i)=>g(5+i*129,6,r(0,0,125,85,'#33334a',7)+g(42,8,a('float',icon,-.43*i),2.8)+
 '<g text-anchor="middle">'+t(62,72,name,16,white,600)+'</g>')).join(''));
