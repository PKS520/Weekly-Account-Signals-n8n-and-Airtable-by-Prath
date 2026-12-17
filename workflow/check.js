// runs the workflow's own code nodes with stand in Airtable and Gemini data
const fs=require('fs'),assert=require('assert');
const w=JSON.parse(fs.readFileSync(process.argv[2])),d=JSON.parse(fs.readFileSync(process.argv[3]));
const items=a=>({all:()=>a.map(json=>({json})),first:()=>({json:a[0]})});
const run=(mode,gem)=>{const out={'S04 Load Settings':d.settings.map(r=>r.key==='ai_enabled'?{...r,value:mode}:r),'S04 Load Opt Out List':d.opt_out_list,'S04 Load Targets':d.targets};
 const x=(n,inp)=>out[n]=new Function('$','$input',w.nodes.find(z=>z.name===n).parameters.jsCode)(k=>items(out[k]),items(inp)).map(i=>i.json);
 x('S04 Match & Dedupe Signals',d.signals); x('S04 Filter Fresh Signals',out['S04 Match & Dedupe Signals']);
 const replies=mode==='true'?x('S04 Split Firms',[]).map(gem):out['S04 Filter Fresh Signals'];
 x('S04 Validate AI Score & Fallback',replies); x('S04 Build Top Ten & Drafts',out['S04 Validate AI Score & Fallback']); x('S04 Split Top Ten',out['S04 Build Top Ten & Drafts']);
 return {rows:out['S04 Split Top Ten'],scored:out['S04 Validate AI Score & Fallback'][0].scored};};
const reply=o=>({candidates:[{content:{parts:[{text:'```json\n'+JSON.stringify(o)+'\n```'}]}}]});
const off=run('false'), good=run('true',f=>reply({score:80,evidence_signal_ids:[f.signals[0].signal_id]})), fake=run('true',()=>reply({score:99,evidence_signal_ids:['SIG-FAKE']})), down=run('true',()=>({error:'503'}));
const out=new Set(d.opt_out_list.map(r=>r.firm_id).concat(d.targets.filter(t=>t.opt_out).map(t=>t.firm_id)));
for(const [n,r] of Object.entries({off,good,fake,down})){assert(r.rows.length>0&&r.rows.length<=10,n);assert(r.rows.every(x=>!out.has(x.firm_id)),n+' opt out');console.log(n,r.rows.length,'rows')}
assert(good.scored.every(s=>s.scoring_method==='Gemini'));assert([fake,down,off].every(r=>r.scored.every(s=>s.scoring_method==='Rule fallback')));
for(const n of w.nodes) assert(!/app[A-Z0-9][A-Za-z0-9]{13}|AIza|C:\\\\/.test(JSON.stringify(n)),n.name);
console.log('all checks passed');
