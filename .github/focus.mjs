import {readFileSync,writeFileSync} from 'node:fs';
import {render} from './focus-card.mjs';

const owner='debiprasadsena';
const projects={
  portfolio:['My portfolio','https://debiprasadsena.com/','I’m building a virtual studio to explore my projects and bookshelf.'],
  assignly:['Assignly','https://assignly.space/','I’m refining how designers share take-home assignments and collect feedback.'],
  tithibara:['Tithibara','https://tithibara.com/','I’m making it easier to track festivals and birthdays by lunar date.'],
  learning:['Tithibara Learning','https://learn.tithibara.com/','I’m building interactive lessons on how the Odia calendar works.'],
  ohomed:['OhoMed','https://ohomed.debiprasadsena.com/','I’m exploring voice guidance for medicine labels in 11 Indian languages.'],
  kadom:['KADOM','https://debiprasadsena.com/work/kadom','I’m connecting design components to the code that powers them.']
};
function project(key,since){
  if(!Object.hasOwn(projects,key)) throw Error('Unknown project.');
  const [name,url,note]=projects[key];
  return {mode:'auto',key,name,url,note,since};
}
function input(value,max){
  const str=(value||'').trim().replace(/\s+/gu,' ');
  if(!str || str.length>max) throw Error('Check the required fields and length limits.');
  return str;
}
const env=process.env;
const stateFile='.github/focus.json';
const previous=JSON.parse(readFileSync(stateFile,'utf8'));
const mode=env.MODE||'refresh';
let state=previous;
if(mode==='pin'){
  const key=env.PROJECT||'custom';
  const preset=key==='custom'?{}:project(key);
  const name=input(env.TITLE||preset.name,40);
  const url=new URL(input(env.LINK||preset.url,500));
  if(url.protocol!=='https:'||url.username||url.password) throw Error('Use a public HTTPS link.');
  state={mode:'pin',key,name,url:url.href,note:input(env.NOTE||preset.note,150)};
}else if(mode==='auto'||(mode==='refresh'&&previous.mode==='auto')){
  // Optional secret: a JSON map of approved project keys to owner/repository.
  // No repository paths, commit text or tokens are persisted in the public files.
  let sources;
  try {sources=JSON.parse(env.FOCUS_SOURCES||'{}')} catch {throw Error('Invalid FOCUS_SOURCES JSON.')}
  const candidates={ohomed:owner+'/ohomed',...sources};
  let latest=mode==='auto'?0:Date.parse(previous.since);
  let accessible=0;
  for(const [key,repo] of Object.entries(candidates)){
    if(!Object.hasOwn(projects,key)||typeof repo!=='string'||!/^[-\w.]+\/[-\w.]+$/.test(repo)) throw Error('Invalid project mapping.');
    const token=key==='ohomed'&&!sources.ohomed?env.GITHUB_TOKEN:env.FOCUS_READ_TOKEN||env.GITHUB_TOKEN;
    const headers={Accept:'application/vnd.github+json'};
    if(token) headers.Authorization='Bearer '+token;
    const response=await fetch('https://api.github.com/repos/'+repo+'/commits?author='+owner+'&per_page=30',{headers,redirect:'error'}).catch(()=>null);
    if(!response?.ok) throw Error('Cannot check '+key+'. Verify access. Keeping the current project.');
    accessible++;
    for(const c of await response.json()){
      if(c.author?.login!==owner||c.author.type!=='User'||c.committer?.type==='Bot'||c.parents.length>1) continue;
      if(/^(?:chore|ci|build|style|docs|deps)(?:\(.*?\))?!?:|^merge |^bump |^update (?:readme|dependencies)|\[skip focus\]/i.test(c.commit.message))continue;
      const date=c.commit.committer.date;
      const time=Date.parse(date);
      if(time<=latest||time>Date.now()||!Number.isFinite(time))continue;
      latest=time;
      state=project(key,date);
    }
  }
  if(!accessible) throw Error('No sources configured.');
  if(mode==='auto'&&state===previous)state={...previous,mode:'auto',since:new Date().toISOString()};
}else if(mode!=='refresh')throw Error('Unknown mode.');
render(state);
writeFileSync(stateFile,JSON.stringify(state,null,2)+'\n');
