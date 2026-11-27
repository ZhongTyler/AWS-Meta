import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const slug=s=>s.toLowerCase().replace(/[^\p{L}\p{N}\p{M}_\-\s]/gu,'').replace(/ /g,'-');
const prose=s=>s.replace(/^\s*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\s*\1\s*$/gm,'').replace(/`[^`\n]*`/g,'');
function mdFiles(dir){if(!fs.existsSync(dir))return [];return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.name==='.agents'?[]:e.isDirectory()?mdFiles(path.join(dir,e.name)):e.name.endsWith('.md')?[path.join(dir,e.name)]:[]);}
export function anchors(text){const found=new Set(),seen=new Map();for(const m of prose(text).matchAll(/^#{1,6}\s+(.+?)\s*#*$/gm)){const base=slug(m[1]),n=seen.get(base)??0;seen.set(base,n+1);found.add(n?base+'-'+n:base);}for(const m of text.matchAll(/<a\s+(?:id|name)=["']([^"']+)["']/g))found.add(m[1]);return found;}
export function checkLayout(root){
 root=path.resolve(root);const errors=[],required=['workspace/AGENTS.md','workspace/COMMAND_MANUAL.md','workspace/WORKFLOW_CONTRACT.md','workspace/AI_INDEX.md','workspace/NOW.md','workspace/memory.md','workspace/USER_PROFILE.md','workspace/reviews/README.md','workspace/collaboration/support-and-learning.md'];
 for(const p of required)if(!fs.existsSync(path.join(root,p)))errors.push('Missing current entry: '+p);
 const read=p=>fs.existsSync(path.join(root,p))?fs.readFileSync(path.join(root,p),'utf8'):'';
 const manual=read('workspace/COMMAND_MANUAL.md'),contract=read('workspace/WORKFLOW_CONTRACT.md'),review=read('workspace/reviews/README.md');
 if(!manual.includes('WORKFLOW_CONTRACT.md')||!manual.includes('| 想做什么 |'))errors.push('Command guide must expose user purposes and route to the current contract');
 if(!/W0[：:]/.test(contract)||!contract.includes('## 停止与决策边界'))errors.push('Current contract has no completion/stop rules');
 for(const heading of ['完成条件','维护与更新','投入与过程检查','停止与决策边界','Git交付与真实结果'])if(!anchors(manual).has(slug(heading)))errors.push('Missing old Manual anchor: '+heading);
 for(const token of ['no_change','有限试用','撤回','owner','权限'])if(!review.includes(token))errors.push('Review operation missing: '+token);
 const files=[...mdFiles(path.join(root,'workspace')),...mdFiles(path.join(root,'why')),...mdFiles(path.join(root,'ai-bootstrap')),...['README.md','MAINTENANCE.md','RELEASED.md'].map(p=>path.join(root,p)).filter(p=>fs.existsSync(p))];
 for(const file of files){
  const text=prose(fs.readFileSync(file,'utf8'));
  for(const m of text.matchAll(/\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/g)){
   const target=m[1].replace(/^<|>$/g,'');if(/^(?:[a-z][\w+.-]*:|\/\/)/i.test(target))continue;
   const [rel,fragment]=target.split('#');let decoded;
   try{decoded=decodeURIComponent(rel);}catch{errors.push('Invalid link encoding: '+target);continue;}
   const dest=decoded?path.resolve(path.dirname(file),decoded):file;
   if(!fs.existsSync(dest)){errors.push('Broken link: '+path.relative(root,file)+' -> '+target);continue;}
   if(fragment&&path.extname(dest)==='.md'&&!anchors(fs.readFileSync(dest,'utf8')).has(decodeURIComponent(fragment)))errors.push('Broken anchor: '+path.relative(root,file)+' -> '+target);
  }
 }
 return {errors,scope:{markdown_files:files.length,roles:required.length,method_body_validation:'unchanged optional .agents methods excluded',automatic_selection:'unknown',semantic_effect:'unknown',memory_writes:false,legacy_export_executed:false}};
}
export function checkCurrentModule(root){
 const result=checkLayout(root),modulePath=path.join(root,'module.json');
 try{const m=JSON.parse(fs.readFileSync(modulePath));if(m.id!=='meta'||m.repository!=='https://github.com/ZhongTyler/AWS-Meta.git')result.errors.push('Wrong independent Meta module identity');result.identity={id:m.id,version:m.version,repository:m.repository};}catch(e){result.errors.push('Current module metadata unavailable: '+e.message);}
 const top=spawnSync('git',['-c','safe.directory=*','-C',root,'rev-parse','--show-toplevel'],{encoding:'utf8'});
 const ownGit=top.status===0&&path.resolve(top.stdout.trim()).toLowerCase()===path.resolve(root).toLowerCase();
 const git=ownGit?spawnSync('git',['-c','safe.directory=*','-C',root,'rev-parse','HEAD'],{encoding:'utf8'}):{status:1,stdout:''};
 result.git_identity=git.status===0?git.stdout.trim():'unavailable; archive content only';result.scope.inventory_verified=false;result.scope.install_upgrade_executed=false;
 return result;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2),value=k=>{const i=args.indexOf(k);return i<0?null:args[i+1];};
  for(let i=0;i<args.length;i+=2)if(!['--root','--scope','--public-root'].includes(args[i])||!args[i+1])throw Error('Use --root, --scope All|Source|CurrentModule, --public-root');
  const root=path.resolve(value('--root')??path.join(path.dirname(fileURLToPath(import.meta.url)),'..')),scope=value('--scope')??'All';if(!['All','Source','CurrentModule'].includes(scope))throw Error('Unknown scope');
  const report={scope,source:null,current_module:null,unverified:['automatic agent selection','human reading/semantic effect','independent inventory/install/upgrade and anonymous receipt are separate checks']};
  if(scope!=='CurrentModule')report.source=checkLayout(root);
  if(scope!=='Source')report.current_module=checkCurrentModule(path.resolve(value('--public-root')??path.join(root,'../AgentWorkSpace/meta')));
  report.errors=[...(report.source?.errors??[]),...(report.current_module?.errors??[])];report.status=report.errors.length?'failed':scope==='All'?'checked_declared_scope':'partial';
  console.log(JSON.stringify(report,null,2));process.exitCode=report.errors.length?1:0;
 }catch(e){console.error(e.stack??e.message);process.exitCode=2;}
}
