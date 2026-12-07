// Google 官方 Antigravity CLI (agy) 无头模式：1 Hydrogen 写稿 + 1 Carbon 独立只读复核（默认 1x 代理，禁用 --agent）。
import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {withGeoPolicy} from '/Volumes/sn850/code/seogeo/lib/content-policy.mjs';

export const WRITER_MODEL = process.env.SEO_HYDROGEN_MODEL || 'gemini-4-hydrogen-high';
export const REVIEWER_MODEL = process.env.SEO_CARBON_MODEL || 'gemini-4-carbon-high';

export function runAI(prompt,{readOnly=false,role,timeout=30*60000,cwd=process.cwd()}={}) {
 prompt=withGeoPolicy(prompt,{cwd,site:'eryx'});
 const effectiveRole=role||(readOnly?'reviewer':'writer');
 const model=effectiveRole==='reviewer'?REVIEWER_MODEL:WRITER_MODEL;
 const realHome=existsSync('/Users/macos/.local/bin/agy')?'/Users/macos':homedir();
 const agyBin=join(realHome,'.local/bin/agy');
 const settings=readOnly
  ?{permissions:{allow:['read_url(*)','command(curl)'],deny:['write_file(*)','command(git)','command(ssh)','command(rsync)','command(rm)']}}
  :{permissions:{allow:['read_url(*)','command(curl)','command(node)','command(npm)','command(python3)'],deny:['command(git)','command(ssh)','command(rsync)','command(rm)']}};
 const args=['--input-format','stream-json','--output-format','stream-json','--disable-slash-commands','--model',model,'--settings',JSON.stringify(settings)];
 const fullInput='你是本机 SEO 执行程序。使用你实际可用的文件/搜索/命令工具（提示词中的 Read、Write、Glob、WebSearch、WebFetch 是职责描述，不是限定工具名称；如需打开指定网页核对原文，可使用内置读取网页工具或 curl --connect-timeout 8 --max-time 20 -fsSL）。禁止读密钥、提交Git、部署、发帖、发送消息；仅完成指定文件编辑或只读核查。\n'+prompt;
 const payload=JSON.stringify({event:'user',message:{content:fullInput}})+'\n';
 const childEnv={...process.env,HOME:realHome,HTTPS_PROXY:process.env.HTTPS_PROXY||'http://127.0.0.1:7897',HTTP_PROXY:process.env.HTTP_PROXY||'http://127.0.0.1:7897',NO_PROXY:process.env.NO_PROXY||'127.0.0.1,localhost'};
 const r=spawnSync(agyBin,args,{cwd,env:childEnv,input:payload,encoding:'utf8',timeout,maxBuffer:64*1024*1024});
 let response='',errMsg='',resultStatus=null;
 for(const line of String(r.stdout||'').split('\n')){
  const t=line.trim();if(!t)continue;
  try{const ev=JSON.parse(t);if(ev.event==='result'&&ev.result){resultStatus=ev.result.status;response=ev.result.response||'';errMsg=ev.result.error||'';}}catch{}
 }
 const ok=!r.error&&r.status===0&&(resultStatus===null||resultStatus==='SUCCESS');
 return {...r,model,role:effectiveRole,status:ok?0:(r.status||1),stdout:response,stderr:ok?'':(errMsg||r.stderr||'').slice(-2000)};
}
