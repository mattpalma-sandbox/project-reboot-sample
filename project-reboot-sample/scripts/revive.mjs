import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const tools=['GitHub Copilot','Microsoft Foundry','Azure'];
const plain=(v,max)=>v.replace(/[\x00-\x1f\x7f<>\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim().slice(0,max);
const val=(body,key)=>body.match(new RegExp(`^${key}:[ \\t]*([^\\r\\n]*)$`,'im'))?.[1]||'';
export function makeRecord(pr,repo,graveyard){
 if(!pr.merged_at || pr.base?.ref!=='main' || !pr.labels?.some(l=>l.name==='revived'))return null;
 const n=pr.number, handle=pr.user?.login;
 if(!Number.isSafeInteger(n)||n<1||!/^[a-z0-9][a-z0-9-]{0,38}(?:\[bot\])?$/i.test(handle||'')||!/^[\w.-]+\/[\w.-]+$/.test(repo))return null;
 const body=(pr.body||'').slice(0,10000).replace(/<!--[\s\S]*?-->/g,'');
 const title=plain(val(body,'project'),75), summary=plain(val(body,'summary'),160);
 if(!title||!summary)return null;
 const match=graveyard.find(p=>[p.name.toLowerCase(),p.id].includes(title.toLowerCase()));
 const checked=new Set(body.split(/\r?\n/).map(line=>line.match(/^\s*[-*] \[[xX]\] (.+?)\s*$/)?.[1]));
 return {id:`pr-${n}`,projectId:match?.id||'own-repo',projectName:match?.name||title,revivedBy:`@${handle}`,toolsUsed:tools.filter(t=>checked.has(t)),revivalSummary:summary,prUrl:`https://github.com/${repo}/pull/${n}`,revivedAt:pr.merged_at,isSample:false};
}
async function main(){
 const path='docs/data/projects.json', repo=process.env.GITHUB_REPOSITORY;
 if(!/^[\w.-]+\/[\w.-]+$/.test(repo||'')||!process.env.GH_TOKEN)throw Error('Requires repo-scoped Actions context');
 const data=JSON.parse(readFileSync(path,'utf8'));const rows=new Map(data.codeHeaven.map(r=>[r.id,r]));
 for(let page=1;page<=20;page++){
  const response=await fetch(`https://api.github.com/repos/${repo}/pulls?base=main&state=closed&per_page=100&page=${page}`,{headers:{Authorization:`Bearer ${process.env.GH_TOKEN}`,Accept:'application/vnd.github+json'},redirect:'error'});
  if(!response.ok)throw Error(`GitHub read failed (${response.status})`);
  const prs=await response.json();
  for(const pr of prs){const row=makeRecord(pr,repo,data.graveyard);if(row && !rows.has(row.id))rows.set(row.id,row);}
  if(prs.length<100)break;
  if(page===20)throw Error('Review ledger page limit before running again');
 }
 data.codeHeaven=[...rows.values()].sort((a,b)=>(b.revivedAt||'').localeCompare(a.revivedAt||'')||a.id.localeCompare(b.id));
 writeFileSync(path,JSON.stringify(data,null,2)+'\n');
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)await main();
