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
 // Only the facing edges have a gutter. The visible outer edges meet the headings.
 save(slug,420,206,name+' · '+kind+' · '+desc+' '+line,
 g(i%2*10,Math.floor(i/2)*10,panel(410,196,bg,accent)+
 r(24,24,7,7,c,2)+t(40,33,kind.toUpperCase(),15,c,700,true)+
 t(23,88,name,i===3?27:36,white,700)+
 t(24,135,desc,19,white)+t(24,161,line,19,white)+
 g(286,57,a('float',art,-i),2.65)+star(266,38,c,2)+star(376,168,c,2)+arrow(371,22,c)));
 const lines=[
  ['Share assignments','and track reviews.'],
  ['Compare Odia','calendars.'],
  ['Hear labels read','in 11 languages.'],
  ['Explore how festival','dates are set.']
 ][i];
 save(slug+'-small',200,244,name+' · '+kind,g(i%2*6,Math.floor(i/2)*6,
 panel(194,238,bg,accent)+t(14,24,kind.toUpperCase(),13,c,700,true)+arrow(165,12,c)+
 g(56,39,a('float',art,-i),2.1)+star(30,66,c,2)+star(151,99,c,2)+
 t(13,160,name,i===3?18:23,white,700)+t(14,191,lines[0],16,white)+t(14,213,lines[1],16,white)));

});
save('now',800,60,'Currently working on',g(0,18,r(0,0,800,42,'#212538',8)+a('spark',r(16,15,12,12,'#7ceaae',6))+t(40,27,'CURRENTLY WORKING ON',16,'#b9fadc',700,true)+repeat(12,i=>r(635+i*12,16,8,10,['#7ceaae','#609880','#427c72','#355660'][i%4]))));
save('intro',800,87,'Hey, I’m Debi. Product designer and builder in Bengaluru.',
 r(0,0,800,87,'#202033',10)+t(20,37,'Hey, I’m Debi.',32,white,700)+
 t(21,68,'Product designer and builder in Bengaluru.',20,'#e1def6')+
 g(633,23,repeat(7,i=>g(i*19,0,a('spark',r(0,0,14,14,['#ec946b','#c9b3ff','#87ddba'][i%3]),-i*.35)+a('spark',r(0,19,14,14,['#c9b3ff','#87ddba','#ec946b'][i%3]),-i*.52))))+
 a('type',r(233,10,235,32,'#202033')+a('blink',r(233,14,4,28,'#ffbf76'))));
// Narrow profile layouts use shorter lines and larger lettering.
save('intro-small',394,76,'Hey, I’m Debi.',r(0,0,394,76,'#202033',9)+t(14,32,'Hey, I’m Debi.',25,white,700)+a('blink',r(183,12,3,23,'#ffbf76'))+t(14,59,'Product designer and builder in Bengaluru.',17,white));
save('now-small',394,50,'Currently working on',g(0,14,r(0,0,394,36,'#212538',8)+a('spark',r(14,12,12,12,'#7ceaae',6))+t(36,23,'CURRENTLY WORKING ON',14,'#b9fadc',700,true)));

// Four pixel illustrations, each paired with a concrete part of the work.
const compass=r(2,2,18,18,'#b97737',6)+r(2,1,18,18,'#ffcb78',6)+
 r(4,3,14,14,'#373453',5)+p('M6 15l3-7 7-3-3 7z','#fff5da')+
 p('M9 8l7-3-3 7z','#ff7557')+r(10,9,2,2,white)+star(17,0,'#ffe69b');
const tiles=r(1,1,9,9,'#bf9eff',2)+r(12,1,9,9,'#79e4ce',5)+
 p('M1 20l5-9 5 9z','#ff9965')+g(12,12,a('float',r(0,0,9,9,'#ffe6a2',2)),1);
const pointer=p('M3 3v16l5-4 4 7 4-2-4-7h7z','#93e3ff')+
 p('M5 7v8l3-3h5z','#3971bf')+a('spark',p('M11 0h2v4h-2zM16 5l4-4 1 1-4 4zM18 8h4v2h-4z',white));
const terminal=r(0,3,22,16,'#7de1b8',2)+r(2,6,18,11,'#1d3038')+
 p('M4 8h2v1h2v1h2v3H8v1H6v1H4v-2h2v-1h2v-1H6v-1H4z','#88ffce')+
 a('blink',r(11,13,5,2,white))+star(14,-3,'#ffdb7b',1.7);
const skills=[
 ['Product','Strategy &amp; priorities',compass],
 ['Design','UI &amp; design systems',tiles],
 ['Interaction','Motion &amp; prototypes',pointer],
 ['AI-assisted coding','Building &amp; testing',terminal]
];
for(const mobile of [false,true]){
 const cols=mobile?2:4;
 const center=(y,str,size,c,weight)=>'<g text-anchor="middle">'+t(96,y,str,size,c,weight)+'</g>';
 save(mobile?'skills-small':'skills',mobile?394:798,mobile?278:134,'Things I love doing',
 skills.map(([title,detail,icon],i)=>g(i%cols*202,Math.floor(i/cols)*144,
 r(0,0,192,134,'#242338',11)+g(72,14,icon,2.2)+
 center(87,title,18,white,700)+center(112,detail,15,'#d1cde1',400))).join(''));
}

// A narrow night train leaves the studio and leads into the native profile.
const train=repeat(3,i=>g(i*46,0,r(0,0,45,13,'#a7a6cf',3)+
 r(0,9,45,3,'#916ad8')+repeat(6,j=>r(3+j*7,2,5,5,'#ffe1a6'))));
save('footer',800,80,'Bengaluru at dusk',g(0,32,
 '<style>@media(prefers-reduced-motion:no-preference){.metro{animation:ride 24s linear infinite}}@keyframes ride{from{transform:translateX(-420px)}to{transform:translateX(530px)}}</style>'+
 r(0,0,800,48,'#212139',8)+repeat(19,i=>star(i*43+6,3+(i*7)%17,'#f6cf99'))+
 repeat(41,i=>{const h=7+(i*13)%21;return g(i*20,43-h,r(0,0,18,h,'#3e3b5c')+repeat(3,j=>r(j*5+2,3,3,3,(i+j)%4?'#665986':'#ffb57b')))})+
 r(0,38,800,6,'#12162b')+g(278,25,a('metro',train,-9))+r(0,38,800,2,'#82739c')));
