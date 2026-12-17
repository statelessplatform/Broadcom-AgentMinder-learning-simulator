{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const S=k=>D.SRC[k]?` <a class="xs srcl" href="${D.SRC[k].u}" target="_blank" rel="noopener" title="${esc(D.SRC[k].t)}">source</a>`:'';
const L=(k,s)=>{const [n,c]=D.LABELS[k];return `<span class="lbl ${c}">${n}</span>${s?S(s):''}`};
const SL=ks=>ks.map(k=>`<a href="${D.SRC[k].u}" target="_blank" rel="noopener">${esc(D.SRC[k].t)}</a>`).join(' · ');
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1800)};
const rid=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>b.toString(16).padStart(2,'0')).join('');
const now=()=>new Date().toTimeString().slice(0,8);

/* ---------- nav ---------- */
const VIEWS=[
 ['Start',[['overview','home','Overview'],['whatsnew','bolt','What\'s new in 4.2'],['session','note','Session plan']]],
 ['Learn AgentMinder',[['concepts','library','Core concepts'],['architecture','tree-view','Architecture'],['lifecycle','history','Request lifecycle']]],
 ['Simulate',[['scenarios','play','Scenario simulator'],['lab','wrench','Policy lab'],['audit','list','Audit and observe']]],
 ['Private AI context',[['stack','layers','Stack, NVAIE, gateways'],['compliance','gavel','Compliance and roadmap']]],
 ['Check and compare',[['quiz','checkbox-list','Knowledge check'],['landscape','two-way-arrows','Positioning'],['evidence','book','References and evidence']]]
];
$('#nav').innerHTML=VIEWS.map(([g,items])=>`<div class="grp">${g}</div>`+items.map(([id,icn,t])=>`<a href="#${id}" data-v="${id}">${ic(icn)}<span>${t}</span></a>`).join('')).join('');
$('#brandIc').innerHTML=ic('shield-check');$('#menuIc').innerHTML=ic('grid-view');

/* ---------- theme ---------- */
const setThemeUI=()=>{const d=document.documentElement.dataset.theme==='dark';$('#themeIc').innerHTML=ic(d?'sun':'moon');$('#themeTx').textContent=d?'Light':'Dark';$('#themeBtn').setAttribute('aria-label',d?'Switch to light theme':'Switch to dark theme')};
$('#themeBtn').onclick=()=>{const r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('am-theme',r.dataset.theme)}catch(e){}setThemeUI()};
setThemeUI();
$('#menuBtn').onclick=()=>{const n=$('#nav');n.classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',n.classList.contains('open'))};

/* ---------- views ---------- */
const V={};
const head=(crumb,title,lede)=>`<div class="crumb">${crumb}</div><h1>${title}</h1>${lede?`<p class="lede">${lede}</p>`:''}`;
const legend=`<p class="xs muted" style="margin-top:8px">Every statement links to the Broadcom or VMware page it comes from. ${L('new')} marks a 4.2 addition, ${L('prev')} a feature Broadcom labels Preview, and ${L('plan')} what Broadcom itself calls roadmap or announced. Full quotes are in <a href="#evidence">References and evidence</a>.</p>`;

V.overview=()=>`
<div class="hero">
 <div>
  <div class="kick">${ic('shield-check')} AgentMinder 4.2 by Broadcom · the basics, the earlier features and what 4.2 adds</div>
  <h1>Every agent tool call, authorized before it reaches your systems</h1>
  <p class="lede">Broadcom describes AgentMinder as a solution that "acts like a traffic controller for autonomous artificial intelligence (AI) agents". Each tool call is authenticated, resolved to a business intent, authorized by policy, scoped to a mission when one is required, and recorded as a signed audit receipt.${S('tdov')}</p>
  <div class="row"><a class="btn pri" href="#scenarios">${ic('play')} Run a scenario</a><a class="btn" href="#whatsnew">${ic('bolt')} What's new in 4.2</a><a class="btn" href="#evidence">${ic('book')} See the evidence</a></div>
  <div class="stats">${D.FACTS.map(f=>`<div class="stat"><span>${f.k}</span><b>${f.v}</b>${S(f.s)}</div>`).join('')}</div>
 </div>
 <div><svg id="heroSvg" viewBox="0 0 560 360" role="img" aria-label="Animation: a tool call passes or fails the documented gateway checks"></svg>
 <p class="xs muted" style="text-align:center;margin:4px 0 0">Three outcomes from the documented gateway pipeline${S('reqflow')}</p></div>
</div>
${legend}
<h2 id="ovWhyH">Why AgentMinder was created</h2>
<div class="grid" id="ovWhy">${D.WHY.map(w=>`<div class="card flat"><h3>${ic(w.ic)}${w.t}</h3><p class="sm">${w.d}${S(w.s)}</p></div>`).join('')}</div>
<div class="g2" id="ovIs" style="margin-top:18px">
 <div class="card"><h3>${ic('success-standard')}What it is</h3><ul class="clean">${D.IS.map(([t,s])=>`<li>${ic('check-circle','ok')}<span>${t}${S(s)}</span></li>`).join('')}</ul></div>
 <div class="card"><h3>${ic('ban')}What it is not, or not yet</h3><ul class="clean">${D.ISNOT.map(([t,s])=>`<li>${ic('times-circle','bad')}<span>${t}${S(s)}</span></li>`).join('')}</ul></div>
</div>
<h2 id="ovBen">Business benefits, as Broadcom states them</h2>
<div class="tw"><table class="stack"><thead><tr><th>Benefit</th><th>Broadcom's words</th><th>Source</th></tr></thead><tbody>${D.BENEFITS.map(b=>`<tr><td><b>${b[0]}</b></td><td>${b[1]}</td><td class="xs">${S(b[2])}</td></tr>`).join('')}</tbody></table></div>
<h2 id="ovUse">Use cases Broadcom has published</h2>
<div class="tw"><table class="stack"><thead><tr><th>Use case</th><th>What the source shows</th><th>Source</th></tr></thead><tbody>${D.USECASES.map(b=>`<tr><td><b>${b[0]}</b></td><td>${b[1]}</td><td class="xs">${S(b[2])}</td></tr>`).join('')}</tbody></table></div>
<h2>How to use this simulator</h2>
<div class="grid">
 ${[['library','Learn','Concepts, architecture and the request lifecycle.','concepts'],['play','Simulate',D.SCEN.length+' scenarios built on Broadcom\'s documented examples.','scenarios'],['wrench','Experiment','Change one setting and see which sub-step decides.','lab'],['list','Observe','Every run lands in the audit log with its reason code.','audit'],['checkbox-list','Check',D.QUIZ.length+' questions, each answered from the docs.','quiz'],['book','Verify','Every claim, its exact quote and its link.','evidence']].map(([i,t,d,h])=>`<a class="card flat" href="#${h}" style="text-decoration:none;color:inherit"><h3>${ic(i)}${t}</h3><p class="sm muted" style="margin:0">${d}</p></a>`).join('')}
</div>`;

V.whatsnew=()=>head('Start','What\'s new in AgentMinder 4.2',`Released ${D.NEW42.date}. ${D.NEW42.lede}`)+legend+`
<div class="note"><b>Read with the basics.</b> Everything from 4.1 — agent identity, intents, missions, the 9a–9k pipeline, intent tokens — carries into 4.2. Start with <a href="#overview">Overview</a> and <a href="#concepts">Core concepts</a> if you are new.</div>
${D.NEW42.groups.map(g=>`<h2 style="display:flex;align-items:center;gap:10px">${ic(g.ic)}${g.t}</h2><div class="grid">${g.items.map(i=>`<div class="card"><h3>${i.t} ${L(i.l)}</h3><p class="sm">${i.d}${S(i.s)}</p>${i.sc?`<a class="xs" href="#scenarios" data-sc="${i.sc}">Run the scenario →</a>`:''}</div>`).join('')}</div>`).join('')}
<h2 style="display:flex;align-items:center;gap:10px">${ic("warning-standard")}Upgrade and documentation notes</h2>
<ul class="clean sm">${D.NEW42.notes.map(([t,s])=>`<li>${ic('info-standard','warn')}<span>${t}${S(s)}</span></li>`).join('')}</ul>`;

V.session=()=>head('Start','Session plan for the Infra COE',`A suggested agenda for the remote technical session on VMware Private AI, VMware AI Factory and AgentMinder. The agenda is a suggestion; every content bullet is taken from a Broadcom source.`)+`
<div class="tw"><table class="stack"><thead><tr><th>#</th><th>Module</th><th>Minutes</th><th>What to cover</th></tr></thead><tbody>
${D.AGENDA.map((a,i)=>`<tr><td>${i+1}</td><td><b>${a.t}</b></td><td>${a.m}</td><td><ul class="tight">${a.pts.map(p=>`<li>${p}</li>`).join('')}</ul>${a.src.length?`<div class="xs">Sources: ${a.src.map(s=>`<a href="${D.SRC[s].u}" target="_blank" rel="noopener" title="${esc(D.SRC[s].t)}">${esc(D.SRC[s].t.replace('AgentMinder 4.1 docs — ','').split(' — ')[0].slice(0,46))}</a>`).join(' · ')}</div>`:''}</td></tr>`).join('')}
</tbody></table></div>
<p class="sm muted" style="margin-top:8px">Total ${D.AGENDA.reduce((a,b)=>a+b.m,0)} minutes. Split across two sittings if needed: modules 1–4 (platform) and 5–9 (AgentMinder, including what 4.2 adds).</p>
<h2 id="roleH">Documented facts for each audience group</h2>
<div class="grid">${D.ROLES.map(r=>`<div class="card"><h3>${ic(r.ic)}${r.r}</h3><ul class="tight sm">${r.pts.map(([p,s])=>`<li>${p}${S(s)}</li>`).join('')}</ul><a class="xs" href="#scenarios" data-role="${r.r}">Scenarios for ${r.r} →</a></div>`).join('')}</div>
<div class="note">Confirm with Broadcom before delivery, because the public sources reviewed do not settle them: AgentMinder Agentic Security pricing and licensing terms; which AI Factory AI Gateway capabilities have shipped; delivery dates for the announced vDefend and Avi agentic capabilities.</div>`;

V.concepts=()=>head('Learn AgentMinder','Core concepts',`The objects AgentMinder is built from. Each definition follows the 4.2 documentation. The cards marked New in 4.2 were added in this release; everything else carries over from 4.1.`)+legend+
`<div class="grid">${D.CONCEPTS.map(c=>`<div class="card"><h3>${ic(c.ic)}${c.t}</h3>${c.n?L('new'):''}<p class="sm">${c.d}</p><span class="xs">${S(c.s)}</span></div>`).join('')}</div>
<h2>Broadcom's worked examples, used throughout this simulator</h2>
<p class="sm muted">Nothing in this catalogue is invented: the agents, intents, tools and mission types below appear in the AgentMinder documentation (4.1, carried into 4.2).${S('gloss')}${S('reqflow')}${S('auton')}${S('disc')}</p>
<div class="tw"><table class="stack"><thead><tr><th>Intent</th><th>Resource server</th><th>Policy in the example</th><th>Bound tools named in the docs</th></tr></thead><tbody>
${D.EX.intents.map(i=>`<tr><td><code>${i.n}</code><div class="xs muted mono">${i.urn}</div></td><td>${i.rs}</td><td>${i.pol}</td><td>${i.tools.length?i.tools.map(t=>`<code>${t}</code>`).join(' '):'<span class="muted">none named</span>'}</td></tr>`).join('')}
</tbody></table></div>
<div class="g2" style="margin-top:14px">
<div class="card flat"><h3>${ic('grid-view')}Authorization surface for hr-onboard-agent-01</h3><div class="tw"><table><thead><tr><th>Mission type</th><th>employee_lookup</th><th>create_task</th><th>assign_training</th></tr></thead><tbody>${Object.entries(D.EX.matrix).map(([m,is])=>`<tr><td><code>${m}</code></td>${['employee_lookup','create_task','assign_training'].map(i=>`<td>${is.includes(i)?ic('check-circle','ok'):ic('times-circle','bad')}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="xs muted">"onboard_new_hire enables all three intents; offboard_employee excludes assign_training."${S('gloss')}</p></div>
<div class="card flat"><h3>${ic('id-badge')}Example agents</h3><ul class="tight sm">${Object.entries(D.EX.agents).map(([k,a])=>`<li><code>${k}</code> — ${a.d}</li>`).join('')}</ul><p class="xs muted">Constraints in the HR example: <code>maxRecordsReturned: 10</code>, <code>fieldsExcluded: ssn,salary</code>. In the IT example: <code>excludeEnv: production-tier1</code>, <code>maxAssetsPerScan: 500</code>.${S('itoken')}</p></div>
</div>`;

/* architecture */
const AN={agent:[110,120,190],sidecar:[110,215,190],client:[110,310,190],idp:[110,470,190],console:[365,120,226],pdp:[605,120,226],gw:[365,240,226],ids:[365,360,226],obs:[605,360,226],k8s:[480,465,440],guard:[860,118],mcp:[860,222],res:[860,295],llm:[860,368],soar:[860,482],avi:[430,596,300],vdef:[770,596,300]};
V.architecture=()=>head('Learn AgentMinder','Architecture',`Select any component to see what it does. The blue zone is AgentMinder: control-plane services, the data-plane AI Gateway, and the observability stack. AI providers and the guardrail service are new connections in 4.2.`)+legend+`
<div class="arch"><svg id="archSvg" viewBox="0 55 985 592" role="group" aria-label="AgentMinder architecture diagram"></svg></div>
<div class="card" id="archInfo" style="margin-top:12px" aria-live="polite"></div>
<h2>The four pillars</h2>
<div class="tw"><table class="stack"><thead><tr><th>Pillar</th><th>Core question</th><th>Component</th></tr></thead><tbody>
<tr><td><b>Access</b></td><td>Is this agent authorized to perform this intent, with what constraints?</td><td>Auth Manager (PDP): AuthZEN evaluation, intent-token mint, scoping constraints, policy directives</td></tr>
<tr><td><b>Gateway</b></td><td>How does a tool call become an authorized backend request?</td><td>AgentMinder AI Gateway: MCP termination, tool → intent resolution, mission-credential validation, header-transform directives, RFC 9728 discovery, DPoP validation. 4.2 adds Virtual Models for LLM traffic, guardrails, rate limits and approval holds</td></tr>
<tr><td><b>Lifecycle</b></td><td>How are agent identities and missions managed and governed over time?</td><td>Admin Service, agent and resource-server applications, intent and mission catalogs, authorization-surface matrix, mission CRUD, delegated-identity tracking, golden-config pipeline</td></tr>
<tr><td><b>Observability</b></td><td>What are agents doing, is it normal, and can you prove it to auditors?</td><td>Observe stack, OTel spans and metrics, NATS JetStream AUDIT_EVENTS, ingestor; in 4.2 the Observe pages, token and estimated-cost views</td></tr>
</tbody></table></div><p class="xs">${S('tdov')}</p>
<h2>Deployment options</h2>
<div class="grid">
 <div class="card flat"><h3>${ic('container')}Platforms</h3><p class="sm">Tested Kubernetes distributions: AKS, EKS, GKE, OpenShift Container Platform and VKS. Helm 3.10 and above. Databases: MySQL, Oracle, PostgreSQL.${S('psm')}</p></div>
 <div class="card flat"><h3>${ic('firewall')}Embedded gateway</h3><p class="sm">Runs as a service inside the AgentMinder cluster; enabling the <code>aigateway</code> Helm feature flag deploys it. For development, proof of concept, and tenants that already route agent traffic through the AgentMinder ingress.${S('topo')}</p></div>
 <div class="card flat"><h3>${ic('router')}Edge (standalone) gateway</h3><p class="sm">Runs in a separate Kubernetes cluster, at the network edge, in a DMZ, or beside workloads. Each instance registers, then polls for its golden config. For production where the data plane must sit closer to backends.${S('topo')}</p></div>
 <div class="card flat"><h3>${ic('plugin')}Agent integration</h3><p class="sm">Python SDK with adapters for LangChain, OpenAI, Anthropic, CrewAI, AutoGen and LlamaIndex, a CLI, and sidecar mode for agents in any language.${S('comps')}</p></div>
 <div class="card flat"><h3>${ic('container')}Workload identity ${L('new')}</h3><p class="sm">Agents running as workloads can authenticate with a Kubernetes service account token, a SPIFFE JWT-SVID or an OIDC token instead of a client secret.${S('wlid')}</p></div>
</div>`;

function drawArch(){
 const s=$('#archSvg');if(!s)return;
 const box=(x,y,w,h,cls,label)=>`<rect class="zone ${cls||''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/><text class="zl" x="${x+12}" y="${y+18}">${label}</text>`;
 const E=[['agent','sidecar'],['agent','gw'],['sidecar','gw'],['client','ids'],['idp','ids'],['ids','gw'],['console','gw'],['console','pdp'],['gw','pdp'],['gw','mcp'],['mcp','res'],['gw','llm'],['gw','guard'],['gw','obs'],['obs','soar']];
 const icn={agent:'atom',sidecar:'plugin',client:'flag',idp:'users',ids:'key',gw:'firewall',pdp:'gavel',console:'dashboard',obs:'line-chart',mcp:'rack-server',res:'vm',vdef:'radar',avi:'router',soar:'bell',k8s:'container',llm:'cloud',guard:'shield-x'};
 let h=box(10,70,200,295,'','Agents and orchestrator')+box(10,410,200,95,'','Your identity provider')+box(240,70,480,445,'am','AgentMinder')+box(745,70,230,90,'','Inspection service (4.2)')+box(745,175,230,240,'','Tool and model backends')+box(745,428,230,92,'','Your SOC tooling')+box(240,535,735,100,'','Adjacent Broadcom products (agentic features announced, not committed)');
 h+=E.map(([a,b])=>{const [x1,y1]=AN[a],[x2,y2]=AN[b];return `<line class="ae" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`}).join('');
 h+=Object.entries(AN).map(([k,[x,y,w]])=>{w=w||210;const a=D.ARCH[k];return `<g class="an" data-k="${k}" tabindex="0" role="button" aria-label="${esc(a.t)}"><rect x="${x-w/2}" y="${y-26}" width="${w}" height="52" rx="9"/><svg x="${x-w/2+10}" y="${y-11}" width="22" height="22" viewBox="0 0 36 36" fill="currentColor" style="color:var(--pri)">${ICONS[icn[k]]||''}</svg><text x="${x-w/2+40}" y="${y-2}">${esc(a.t)}</text><text class="sub" x="${x-w/2+40}" y="${y+14}">${esc(a.sub)}</text></g>`}).join('');
 s.innerHTML=h;
 const pick=k=>{$$('.an').forEach(g=>g.classList.toggle('sel',g.dataset.k===k));const a=D.ARCH[k];$('#archInfo').innerHTML=`<h3>${ic(icn[k])}${a.t} <span class="muted sm" style="font-weight:400">— ${a.sub}</span></h3><p>${a.d}</p>${a.plan?L('plan',a.s):`<span class="xs">${S(a.s)}</span>`}`};
 $$('.an').forEach(g=>{g.onclick=()=>pick(g.dataset.k);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(g.dataset.k)}}});
 pick('gw');fitSvg(s);
}

V.lifecycle=()=>head('Learn AgentMinder','Request lifecycle',`Three phases connect what you configure to what the AI Gateway enforces. Then the gateway pipeline, sub-step by sub-step, exactly as Broadcom numbers it.`)+legend+`
<div class="grid">${D.PHASES.map((x,i)=>`<div class="card"><div class="row" style="gap:8px"><span class="st info">Phase ${i+1}</span><span class="xs muted">${x.who}</span></div><h3 style="margin-top:8px">${ic(x.ic)}${x.t}</h3><p class="sm" style="margin:0">${x.d}</p></div>`).join('')}</div><p class="xs">${S('how')}</p>
<h2 id="pipeH">Gateway pipeline for one tools/call (9a–9k)</h2>
<div class="tw"><table class="stack" id="pipeT"><thead><tr><th>Sub-step</th><th>What the gateway does</th><th>Detail</th><th>Denial reason</th></tr></thead><tbody>
${D.PIPE.map(p=>`<tr><td><span class="st info">${p[0]}</span></td><td><b>${p[1]}</b></td><td class="sm">${p[2]}</td><td>${p[3]?`<code>${p[3]}</code>`:'—'}</td></tr>`).join('')}
</tbody></table></div><p class="xs">${S('reqflow')}</p>
<h2 id="denyH">Denial catalogue with documented causes and fixes</h2>
<div class="tw"><table class="stack"><thead><tr><th>HTTP</th><th>Reason</th><th>Where</th><th>Cause</th><th>Fix</th></tr></thead><tbody>
${D.DENY.map(d=>`<tr><td>${d[0]}</td><td><code>${d[1]}</code></td><td>${d[2]}</td><td class="sm">${d[3]}</td><td class="sm">${d[4]}</td></tr>`).join('')}
</tbody></table></div><p class="xs">HTTP status codes are shown where the troubleshooting table publishes them.${S('trouble')}${S('reqflow')}${S('mlife')}</p>
<div class="note info"><b>4.2 additions around the pipeline:</b> a policy flagged for human approval turns a deny at 9g into a hold (JSON-RPC 1005)${S('hitl42')}; a Guardrail action can inspect the tool call and its result (deny: JSON-RPC 1001)${S('guard')}; a Rate Limit action can answer 429 before the call goes upstream${S('ratelim')}. The 9a–9k numbering itself is unchanged.</div>
<h2>The four authorization layers</h2>
<p class="sm">Each layer narrows the one above it. Layer 1, policy: what the agent can ever do. Layer 2, authorization surface: narrows policy per business process. Layer 3, mission allowedIntents: computed at mission creation and checked locally on every call. Layer 4: the PDP's per-call output, with constraints. An Autonomous agent with no mission has layers 1 and 4 only.${S('compose')}</p>`;

/* ---------- scenarios ---------- */
const FN={user:[85,130,'Orchestrator','flag','creates missions'],agent:[255,130,'AI agent','atom','LLM + framework'],sdk:[425,130,'SDK / sidecar','plugin','holds credentials'],gw:[595,130,'AI Gateway','firewall','enforcement (PEP)'],mcp:[765,130,'MCP server','rack-server','backend, unchanged'],res:[935,130,'Enterprise app','vm','HR · IT · finance'],idp:[425,275,'Token service','key','OAuth · missions'],pdp:[595,275,'Auth Manager','gavel','PDP · AuthZEN'],hitl:[765,275,'Admin · approvers','users','console · approvals'],obs:[935,275,'Observe','certificate','audit · OTel'],llm:[85,275,'LLM provider','cloud','via Virtual Model'],guard:[255,275,'Guardrail service','shield-x','DLP · webhook']};
const FE=[['user','agent','task'],['agent','sdk',''],['sdk','gw','token + mission'],['gw','mcp','MCP + X-Intent-Token'],['mcp','res','API'],['sdk','idp','token'],['user','idp','create mission'],['gw','pdp','evaluate'],['hitl','pdp','policy'],['gw','obs','audit'],['gw','llm',''],['gw','guard','']];
const CATS=['All','New in 4.2','Normal','Governance','Failure','Attack','Boundary'];
let SC={cur:D.SCEN[0],i:-1,timer:null,filter:'All',pkt:null};
V.scenarios=()=>head('Simulate','Scenario simulator',`Pick a scenario and press Play, or Step through it. Green passed, red was denied, amber needs attention, dashed is outside AgentMinder's view. Agents, tools, codes and payloads are Broadcom's documented examples.`)+`
<div class="seg" id="scFilter">${CATS.map(c=>`<button data-c="${c}" class="${SC.filter===c?'on':''}">${c}</button>`).join('')}</div>
<div class="scLayout"><div class="scList" id="scList" role="list"></div><div id="scBody"></div></div>`;
function scList(){
 const l=D.SCEN.filter(s=>SC.filter==='All'||s.cat===SC.filter||(SC.filter==='New in 4.2'&&/new in 4\.2/i.test(s.t)));
 $('#scList').innerHTML=l.map(s=>`<button class="scItem ${s===SC.cur?'on':''}" data-id="${s.id}" role="listitem"><b>${s.t}</b><div class="row"><span class="cat ${s.cat}">${s.cat}</span><span class="xs muted">${s.roles.join(' · ')}</span></div></button>`).join('');
 $$('.scItem').forEach(b=>b.onclick=()=>{loadSc(b.dataset.id);if(innerWidth<1150)$('#scBody').scrollIntoView({behavior:reduce?'auto':'smooth'})});
}
function flowSvg(){
 const p=(a,b)=>{const [x1,y1]=FN[a],[x2,y2]=FN[b];return [x1,y1,x2,y2]};
 let h=FE.map(([a,b,t])=>{const [x1,y1,x2,y2]=p(a,b);const diag=x1!==x2&&y1!==y2;return `<line class="fe" id="e-${a}-${b}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>${t&&!diag?`<text class="flab" x="${(x1+x2)/2+(x1===x2?10:0)}" y="${(y1+y2)/2-(y1===y2?40:0)}" text-anchor="${x1===x2?'start':'middle'}">${t}</text>`:''}`}).join('');
 h+=`<path class="fe" id="e-bypass" d="M255,98 Q510,0 765,98" style="display:none"/><text class="flab" id="t-bypass" x="510" y="40" text-anchor="middle" style="display:none;fill:var(--bad)">direct call — not through the gateway</text>`;
 h+=Object.entries(FN).map(([k,[x,y,t,i,s]])=>`<g class="fn" id="n-${k}"><rect x="${x-75}" y="${y-32}" width="150" height="64" rx="10"/><svg class="ico" x="${x-66}" y="${y-12}" width="24" height="24" viewBox="0 0 36 36" fill="currentColor">${ICONS[i]||''}</svg><text x="${x-36}" y="${y-2}">${t}</text><text class="sub" x="${x-36}" y="${y+15}">${s}</text></g>`).join('');
 h+=`<circle class="pkt" id="pkt" r="8" cx="${FN.agent[0]}" cy="${FN.agent[1]}" style="opacity:0"/>`;
 return `<svg viewBox="0 0 1020 320" role="img" aria-label="Request path diagram">${h}</svg>`;
}
function loadSc(id){
 stopPlay();SC.cur=D.SCEN.find(s=>s.id===id)||D.SCEN[0];SC.i=-1;
 try{history.replaceState(null,'','#scenarios')}catch(e){}
 const s=SC.cur;
 $('#scBody').innerHTML=`<div class="card"><div class="row"><span class="cat ${s.cat}">${s.cat}</span><span class="xs muted">For: ${s.roles.join(', ')}</span></div><h2 style="margin:8px 0 4px">${s.t}</h2><p>${s.sum}</p>
 <div class="stickyFlow"><div class="row" style="margin-bottom:12px"><button class="btn pri" id="bPlay">${ic('play')} Play</button><button class="btn" id="bStep">${ic('step-forward-2')} Step</button><button class="btn" id="bReset">${ic('refresh')} Reset</button><label class="xs muted row" style="gap:6px">Speed <select id="bSpeed" style="width:auto;min-height:36px"><option value="2200">Slow</option><option value="1400" selected>Normal</option><option value="700">Fast</option></select></label></div>
 <div class="flowWrap">${flowSvg()}</div></div>
 <ol class="steps" id="scSteps" style="margin-top:10px">${s.steps.map((st,i)=>`<li id="st${i}" class="s-${st.s}"><span class="n">${i+1}</span><div><b>${st.t}</b><p>${st.d}</p>${st.p?`<details class="pl"><summary>From the documentation</summary><pre>${esc(st.p)}</pre></details>`:''}</div></li>`).join('')}</ol>
 <div id="scOut" style="margin-top:12px"></div></div>`;
 $('#bPlay').onclick=()=>SC.timer?stopPlay():play();
 $('#bStep').onclick=()=>{stopPlay();step()};
 $('#bReset').onclick=()=>loadSc(SC.cur.id);
 scList();fitSvg($('#scBody'));
}
function stopPlay(){clearInterval(SC.timer);SC.timer=null;const b=$('#bPlay');if(b)b.innerHTML=ic('play')+' Play'}
function play(){if(SC.i>=SC.cur.steps.length-1){loadSc(SC.cur.id)}const b=$('#bPlay');b.innerHTML=ic('pause')+' Pause';step();SC.timer=setInterval(()=>{if(!step())stopPlay()},+$('#bSpeed').value)}
function step(){
 const s=SC.cur;if(SC.i>=s.steps.length-1)return false;
 const prev=SC.i>=0?s.steps[SC.i]:null;SC.i++;const st=s.steps[SC.i];
 $$('#scSteps li').forEach((li,i)=>{li.classList.toggle('done',i<SC.i);li.classList.toggle('cur',i===SC.i)});
 {const li=$(`#st${SC.i}`),fw=$('.stickyFlow');li.style.scrollMarginTop=getComputedStyle(fw).position==='sticky'?(fw.offsetHeight+80)+'px':'';li.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'})}
 $$('.fn').forEach(g=>g.classList.remove('act'));
 const g=$(`#n-${st.n}`);g.classList.remove('ok','bad','warn','dim');g.classList.add('act');
 setTimeout(()=>{g.classList.remove('act');g.classList.add({ok:'ok',bad:'bad',warn:'warn',info:'act',ung:'dim'}[st.s])},reduce?0:450);
 const from=prev?prev.n:(st.n==='user'?'user':'agent');
 $$('.fe').forEach(e=>e.classList.remove('on'));
 if(st.by){$('#e-bypass').style.display='';$('#t-bypass').style.display='';$('#e-bypass').classList.add('byp')}
 const e=$(`#e-${from}-${st.n}`)||$(`#e-${st.n}-${from}`);if(e&&!st.by)e.classList.add('on');
 movePkt(from,st.n,st.by);
 if(SC.i===s.steps.length-1)finish();
 return SC.i<s.steps.length-1;
}
function movePkt(a,b,by){
 const p=$('#pkt');if(!p)return;const [x1,y1]=FN[a],[x2,y2]=FN[b];p.style.opacity=1;
 if(reduce){p.setAttribute('cx',x2);p.setAttribute('cy',y2);return}
 const t0=performance.now(),dur=520;cancelAnimationFrame(SC.pkt);
 const f=t=>{let k=Math.min(1,(t-t0)/dur);k=k<.5?2*k*k:1-((-2*k+2)**2)/2;let x=x1+(x2-x1)*k,y=y1+(y2-y1)*k;if(by&&a!==b){y=(1-k)**2*98+2*(1-k)*k*0+k*k*98;x=(1-k)**2*255+2*(1-k)*k*510+k*k*765}p.setAttribute('cx',x);p.setAttribute('cy',y);if(k<1)SC.pkt=requestAnimationFrame(f)};
 SC.pkt=requestAnimationFrame(f);
}
function finish(){
 const s=SC.cur,o=s.out;const icn={ok:'success-standard',bad:'error-standard',warn:'warning-standard',ung:'eye-hide'}[o.s];
 $('#scOut').innerHTML=`<div class="outcome ${o.s}">${ic(icn,o.s==='ung'?'':o.s)}<div><b>Outcome: <code>${esc(o.code)}</code></b><p style="margin:4px 0 0">${o.t}</p></div></div>
 <div class="g2" style="margin-top:12px"><div class="card flat"><h3>${ic('check-circle')}What AgentMinder did</h3><ul class="tight sm">${s.does.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="card flat"><h3>${ic('info-standard')}What it did not do</h3><ul class="tight sm">${s.doesnt.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
 ${s.fix?`<div class="card flat" style="margin-top:12px"><h3>${ic('wrench')}How Broadcom says to close the gap</h3><ul class="tight sm">${s.fix.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}
 <div class="note info"><b>Trainer note:</b> ${s.take}</div>
 <p class="xs">Sources: ${SL(s.src)}</p>`;
 logAudit({src:'Scenario',name:s.t,agent:s.agent,user:s.user,tool:s.tool,intent:toolIntent(s.tool),decision:s.dec,reason:s.reason,sc:s.id});
}
const toolIntent=t=>{const i=D.EX.intents.find(x=>x.tools.includes(t));return i?i.n:'—'};

/* ---------- lab: the documented pipeline with switches ---------- */
const HR='hr-onboard-agent-01',SEC='sec-compliance-agent-01';
const LB0={agent:HR,mtype:'onboard_new_hire',tool:'hris_get_employee',token:'valid',mcred:'valid',mstatus:'ACTIVE',live:true,late:false,termBind:'unbound',termPol:'none',termMx:false,itPol:'grant',path:'gw'};
let LB={...LB0};
const PRESETS={
 'Delegated permit':{},
 'Autonomous permit':{agent:SEC,tool:'cmdb_query_assets'},
 'Unbound tool':{tool:'hris_terminate_employee',termBind:'unbound'},
 'Out of mission scope':{tool:'hris_terminate_employee',termBind:'bound',termPol:'grant',termMx:false},
 'Mission missing':{mcred:'none'},
 'Revoked mission':{mstatus:'REVOKED',live:true},
 'Wrong agent':{mcred:'other'},
 'Mid-mission deny':{late:true},
 'Invalid token':{token:'invalid'},
 'Bypass':{path:'direct'}
};
V.lab=()=>head('Simulate','Policy lab',`Change one setting at a time and see which documented sub-step decides. The lab uses Broadcom's two example agents and the tools named in the documentation.`)+`
<div class="row" style="margin-bottom:12px"><span class="sm muted">Presets:</span>${Object.keys(PRESETS).map(p=>`<button class="btn" data-p="${p}" style="min-height:36px;padding:0 12px">${p}</button>`).join('')}</div>
<div class="lab"><form class="card" id="labForm" onsubmit="return false"></form><div id="labOut"></div></div>
<p class="xs muted" style="margin-top:10px">The order of checks, reason codes and payloads follow the request-flow pages (unchanged in 4.2)${S('reqflow')}${S('auton')}. The lab is a teaching model of that documented behaviour, not a connection to a live AgentMinder.</p>`;
function labForm(){
 const hr=LB.agent===HR;
 if(!hr)LB.tool='cmdb_query_assets';else if(LB.tool==='cmdb_query_assets')LB.tool='hris_get_employee';
 const sel=(id,opts,v)=>`<select id="${id}">${opts.map(([k,t])=>`<option value="${k}" ${k==v?'selected':''}>${t}</option>`).join('')}</select>`;
 const term=LB.tool==='hris_terminate_employee';
 $('#labForm').innerHTML=`
 <h3>${ic('id-badge')}Agent</h3>
 <div class="fld"><label for="fAgent">Agent</label>${sel('fAgent',[[HR,HR+' — Delegated'],[SEC,SEC+' — Autonomous']],LB.agent)}<span class="xs muted">${D.EX.agents[LB.agent].d}</span></div>
 <h3 style="margin-top:6px">${ic('bolt')}The call</h3>
 <div class="fld"><label for="fTool">Tool</label>${sel('fTool',hr?[['hris_get_employee','hris_get_employee → employee_lookup'],['hris_search_employees','hris_search_employees → employee_lookup'],['hris_terminate_employee','hris_terminate_employee (destructive)']]:[['cmdb_query_assets','cmdb_query_assets → asset_scan']],LB.tool)}</div>
 <div class="g2"><div class="fld"><label for="fTok">Access token</label>${sel('fTok',[['valid','Valid'],['invalid','Wrong audience or expired'],['dpop','DPoP proof invalid']],LB.token)}</div>
 <div class="fld"><label for="fPath">Path</label>${sel('fPath',[['gw','Through the AI Gateway'],['direct','Direct to the MCP server']],LB.path)}</div></div>
 ${term?`<h3 style="margin-top:6px">${ic('link')}Configuration of the destructive tool</h3>
 <div class="fld"><label for="fTb">Tool binding</label>${sel('fTb',[['unbound','Not bound to any intent'],['bound','Bound to terminate_employee']],LB.termBind)}</div>
 <div class="g2"><div class="fld"><label for="fTp">Policy for terminate_employee</label>${sel('fTp',[['none','No rule'],['grant','Granted'],['deny','Explicitly denied']],LB.termPol)}</div>
 <div class="fld"><span class="fl">Matrix row for this mission type</span><label class="chk"><input type="checkbox" id="fTm" ${LB.termMx?'checked':''}> enables terminate_employee</label></div></div>`:''}
 ${hr?`<h3 style="margin-top:6px">${ic('flag')}Mission</h3>
 <div class="g2"><div class="fld"><label for="fMt">Mission type</label>${sel('fMt',Object.keys(D.EX.matrix).map(m=>[m,m]),LB.mtype)}</div>
 <div class="fld"><label for="fMc">Mission credential</label>${sel('fMc',[['valid','Valid mission token'],['none','Not sent'],['expired','Past its exp'],['badsig','Bad signature'],['other','Issued to a different agent']],LB.mcred)}</div></div>
 <div class="g2"><div class="fld"><label for="fMs">Mission status</label>${sel('fMs',[['ACTIVE','ACTIVE'],['REVOKED','REVOKED'],['COMPLETED','COMPLETED']],LB.mstatus)}</div>
 <div class="fld"><span class="fl">Resource server</span><label class="chk"><input type="checkbox" id="fLv" ${LB.live?'checked':''}> mcpRequireMissionLiveness</label></div></div>
 <label class="chk"><input type="checkbox" id="fLate" ${LB.late?'checked':''}> An explicit deny for this intent was added after the mission was created</label>`
 :`<h3 style="margin-top:6px">${ic('gavel')}Policy</h3><div class="fld"><label for="fIp">Policy for asset_scan</label>${sel('fIp',[['grant','Granted'],['deny','Explicitly denied'],['none','No matching rule']],LB.itPol)}</div><p class="xs muted">Autonomous: no mission type, no matrix, no mission credential.</p>`}
 <p class="xs muted" style="margin:8px 0 0">Route flags as in Broadcom's Protect phase: protectedByDefault = true, enforcePolicies = true, requireAuthentication = true.</p>`;
 const g=id=>$('#'+id);
 const rd=()=>{LB.agent=g('fAgent').value;LB.tool=g('fTool').value;LB.token=g('fTok').value;LB.path=g('fPath').value;if(g('fTb')){LB.termBind=g('fTb').value;LB.termPol=g('fTp').value;LB.termMx=g('fTm').checked}if(g('fMt')){LB.mtype=g('fMt').value;LB.mcred=g('fMc').value;LB.mstatus=g('fMs').value;LB.live=g('fLv').checked;LB.late=g('fLate').checked}if(g('fIp'))LB.itPol=g('fIp').value};
 $('#labForm').onchange=e=>{const re=['fAgent','fTool'].includes(e.target.id);rd();if(re)labForm();else labRun()};
 labRun();
}
function evalLab(){
 const hr=LB.agent===HR,st=[];const add=(n,s,d)=>st.push({n,s,d});
 const deny=(http,reason,t)=>({st,out:{s:'bad',dec:'DENY',reason,code:(http?http+' ':'')+reason,t}});
 if(LB.path==='direct'){add('Path','ung','The call went straight to the MCP server. AgentMinder secures the tool-call boundary that runs through its gateway; there is no gateway event for this request.');return{st,out:{s:'ung',dec:'UNGOVERNED',reason:'not on the gateway path',code:'UNGOVERNED',t:'Restrict backend reachability to the gateway with routing, firewall and application-access controls.'}}}
 if(LB.token==='invalid'){add('9a — Agent identity','bad','Bearer failed validation: wrong aud or expired token.');return deny('401','INVALID_TOKEN','Match McpResource.audience to the resource server\'s primary audience.')}
 if(LB.token==='dpop'){add('9a — Agent identity','bad','The DPoP proof failed the RFC 9449 check.');return deny('401','DPOP_PROOF_INVALID','Regenerate the proof per request.')}
 add('9a — Agent identity','ok',`JWT validated against the cached JWKS; azp → ${LB.agent}.`);
 let intent;
 if(LB.tool==='hris_terminate_employee'){
  if(LB.termBind==='unbound'){add('9b — Tool binding','bad','No binding for hris_terminate_employee and protectedByDefault = true. The PDP never runs.');return deny('403','TOOL_NOT_BOUND','Add the binding on the resource server\'s Intents & Tools tab; regenerate config.')}
  intent='terminate_employee';
 } else intent=toolIntent(LB.tool);
 add('9b — Tool binding','ok',`${LB.tool} → urn:iam:agent:intent:${intent}.`);
 add('9c — Agent profile','ok',hr?'agentIdentityMode delegated; requireMissionContext = true.':'agentIdentityMode = AUTONOMOUS; requireMissionContext = false.');
 let allowed=null;
 if(!hr){
  add('9d — Mission requirement','info','No mission credential present; requireMissionContext = false → allowed.');
  add('9e, 9f — Skipped','info','No mission credential to validate; no allowedIntents to pre-check against.');
  if(LB.itPol!=='grant'){add('9g — PDP evaluation','bad',LB.itPol==='deny'?'An explicit deny rule matches asset_scan.':'No grant rule matches asset_scan.');return deny('403','POLICY_DENIED','Run Validate Against Policies with the same agent, intent and resource.')}
  add('9g — PDP evaluation','ok','decision: true, with constraints excludeEnv: production-tier1 and maxAssetsPerScan: 500, and a signed intent token.');
 } else {
  if(LB.mcred==='none'){add('9d — Mission requirement','bad','requireMissionContext = true and no mission credential present.');return deny('401','MISSION_CREDENTIAL_REQUIRED','Create a mission first.')}
  add('9d — Mission requirement','ok','A mission credential is present.');
  if(LB.mcred==='badsig'){add('9e — Mission token','bad','Signature does not validate against the AgentMinder JWKS.');return deny('','MISSION_CREDENTIAL_INVALID','The credential is rejected before the PDP is called.')}
  if(LB.mcred==='expired'){add('9e — Mission token','bad','The mission token is past its exp.');return deny('','MISSION_EXPIRED','Renew the mission; the SDK can auto-renew.')}
  if(LB.mcred==='other'){add('9e — Mission token','bad','Mission token sub does not equal the access token azp.');return deny('','MISSION_SUBJECT_MISMATCH','Investigate the calling azp; rotate the offending agent\'s credential.')}
  add('9e — Mission token','ok',`Signature valid, not expired, sub equals azp. Mission type ${LB.mtype}, delegatedBy jane.smith.`);
  const pol=['employee_lookup','create_task','assign_training'].concat(LB.termPol==='grant'?['terminate_employee']:[]);
  const mx=D.EX.matrix[LB.mtype].concat(LB.termMx?['terminate_employee']:[]);
  allowed=pol.filter(i=>mx.includes(i));
  if(!allowed.includes(intent)){add('9f — Mission-scope pre-check','bad',`${intent} is not in allowedIntents [${allowed.join(', ')}]. Local check; the PDP never runs.`);return{...deny('403','INTENT_NOT_IN_MISSION_SCOPE','Check the cell on Auth Surface; create a mission of the correct type.'),allowed}}
  add('9f — Mission-scope pre-check','ok',`${intent} is in allowedIntents [${allowed.join(', ')}] = policy ∩ matrix[${LB.mtype}].`);
  if(LB.mstatus!=='ACTIVE'){
   if(LB.live){add('9g — PDP evaluation','bad',`mcpRequireMissionLiveness is set and the mission row is ${LB.mstatus}, not ACTIVE.`);return{...deny('403','MISSION_NOT_ACTIVE','Create a new mission; check the Missions page for status.'),allowed}}
   add('9g — Mission liveness','warn',`The mission row is ${LB.mstatus}, but mcpRequireMissionLiveness is not set on this resource server, so the PDP does not check mission status. Broadcom's Control phase sets it to true "so revocation propagates on the next call".`);
  }
  if(LB.late){add('9g — PDP evaluation','bad','The PDP evaluates the current policy. The newly added explicit deny takes effect on the next call from an active mission.');return{...deny('403','POLICY_DENIED','You can tighten mid-mission; you cannot loosen mid-mission.'),allowed}}
  add('9g — PDP evaluation','ok',intent==='employee_lookup'?'decision: true, reason policy:HRAgentIntents, constraints maxRecordsReturned:10 and fieldsExcluded:ssn,salary, directive header.request.set X-On-Behalf-Of, and a signed intent token.':'decision: true with a signed intent token. Broadcom\'s note on this configuration: "If this is wrong, fix the policy or the matrix."');
 }
 add('9h — Request-phase directives','ok','Each header.request.* directive the PDP returned is applied.');
 add('9i — Forward','ok','To the backend with Authorization (unchanged) and X-Intent-Token.');
 add('9j — Response phase','warn','Header directives applied. Constraints are recorded, not enforced on the response body in this release.');
 add('9k — Observe','ok','OTel span, aigateway.mcp.tool.allowed, structured audit event.');
 const warn=hr&&LB.mstatus!=='ACTIVE';
 return{st,allowed,out:{s:warn?'warn':'ok',dec:'PERMIT',reason:hr&&intent==='employee_lookup'?'policy:HRAgentIntents':'policy grant',code:'PERMIT',t:warn?'Permitted although the mission was ended, because mission liveness is not enabled.':'Permitted, forwarded with a signed intent token, and recorded.'}};
}
function docPayload(){
 if(LB.agent===SEC)return['AuthZEN request and decoded intent token, from the Autonomous request-flow page',D.P.authzenA+'\n\nIntent token (decoded):\n'+D.P.itokA];
 if(LB.tool==='hris_get_employee')return['AuthZEN request, PDP response and decoded intent token, from the request-flow and intent-token pages',D.P.authzen+'\n\nPDP response:\n'+D.P.pdp+'\n\nIntent token (decoded):\n'+D.P.itokD];
 return null;
}
function labRun(){
 const r=evalLab(),out=r.out,st=r.st;const icn={ok:'check-circle',bad:'times-circle',warn:'warning-standard',info:'info-standard',ung:'eye-hide'};
 const intent=LB.tool==='hris_terminate_employee'?(LB.termBind==='bound'?'terminate_employee':'—'):toolIntent(LB.tool);
 const rec={decision:out.dec,reason:out.reason,agentClientId:LB.agent,tool:LB.tool,intentScope:intent==='—'?null:'urn:iam:agent:intent:'+intent,missionType:LB.agent===HR?LB.mtype:null,allowedIntents:r.allowed||null,path:LB.path==='gw'?'ai-gateway':'direct'};
 const dp=out.dec==='PERMIT'?docPayload():null;
 $('#labOut').innerHTML=`<div class="outcome ${out.s}">${ic({ok:'success-standard',bad:'error-standard',warn:'warning-standard',ung:'eye-hide'}[out.s])}<div><b><code>${esc(out.code)}</code></b><p style="margin:4px 0 0">${esc(out.t)}</p></div></div>
 <div class="card" style="margin-top:12px"><h3>${ic('filter')}Sub-steps, in order</h3><ol class="steps">${st.map((x,i)=>`<li class="done s-${x.s}"><span class="n">${i+1}</span><div><b>${x.n}</b> ${ic(icn[x.s],x.s==='info'||x.s==='ung'?'':x.s)}<p>${esc(x.d)}</p></div></li>`).join('')}</ol>
 <div class="row" style="margin-top:12px"><button class="btn pri" id="labLog">${ic('list')} Send to audit log</button><button class="btn" id="labCopy">${ic('file')} Copy lab result</button></div>
 <details class="pl" open><summary>Lab result (the simulator's summary of this run)</summary><pre>${esc(JSON.stringify(rec,null,2))}</pre></details>
 ${dp?`<details class="pl"><summary>${dp[0]}</summary><pre>${esc(dp[1])}</pre></details>`:''}</div>`;
 $('#labLog').onclick=()=>{logAudit({src:'Lab',name:'Policy lab',agent:LB.agent,user:LB.agent===HR?'jane.smith':'—',tool:LB.tool,intent,decision:out.dec,reason:out.reason});toast('Added to audit log')};
 $('#labCopy').onclick=()=>{navigator.clipboard.writeText(JSON.stringify(rec,null,2)).then(()=>toast('Copied'),()=>toast('Copy not allowed here'))};
}

/* ---------- audit ---------- */
let AUD=[];try{AUD=JSON.parse(localStorage.getItem('am-audit2')||'[]')}catch(e){AUD=[]}
let AF='All',ASEL=null;
function logAudit(e){e.t=now();e.txn=rid(6);e.rid='e'+rid(6);AUD.unshift(e);AUD=AUD.slice(0,200);try{localStorage.setItem('am-audit2',JSON.stringify(AUD))}catch(x){}}
V.audit=()=>head('Simulate','Audit and observe',`Every scenario you finish and every lab call you send lands here. In AgentMinder the gateway writes a structured audit event for every call, and each permit carries a PDP-signed intent token.${S('reqflow')}`)+`
<div class="g2"><div class="card"><h3>${ic('bar-chart')}Decisions by agent</h3><div class="legend"><span><i style="background:var(--ok)"></i>Permitted</span><span><i style="background:var(--bad)"></i>Denied or other</span></div><div class="bars" id="aBars"></div></div>
<div class="card"><h3>${ic('radar')}Deny rate in this session</h3><div id="aRate"></div><p class="xs muted" style="margin-top:8px">In 4.2, the Observe Home page lists issues that need review, and the Admin Console Dashboard shows MCP servers by failure and deny rate.${S('rn42')} The figures here are just your runs in this browser.</p></div></div>
<div class="row" style="margin:16px 0 8px"><div class="seg" id="aFilt" style="margin:0">${['All','PERMIT','DENY','UNGOVERNED'].map(f=>`<button data-f="${f}" class="${AF===f?'on':''}">${f}</button>`).join('')}</div><span class="sp" style="flex:1"></span><button class="btn" id="aCopy">${ic('file')} Copy log</button><button class="btn" id="aClear">${ic('times')} Clear</button></div>
<div id="aTable"></div><div id="aRcpt" style="margin-top:12px"></div>`;
function auditRender(){
 const by={};AUD.forEach(e=>{const k=e.agent;by[k]=by[k]||{a:0,d:0};e.decision==='PERMIT'?by[k].a++:by[k].d++});
 const ks=Object.keys(by);
 $('#aBars').innerHTML=ks.length?ks.map(k=>{const v=by[k],tt=v.a+v.d;return `<div class="br"><span class="mono xs" title="${esc(k)}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(k)}</span><div class="trk"><div class="a" style="width:${v.a/tt*100}%"></div><div class="d" style="width:${v.d/tt*100}%"></div></div><span class="xs" style="text-align:right;white-space:nowrap">${v.a} / ${v.d}</span></div>`}).join(''):`<div class="empty sm">No events yet. Finish a scenario or send a lab call.</div>`;
 $('#aRate').innerHTML=ks.length?ks.map(k=>{const v=by[k],r=v.d/(v.a+v.d);return `<div class="row" style="justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--line2)"><span class="mono xs">${esc(k)}</span><span class="st ${r>0?'warn':'ok'}">${Math.round(r*100)}% not permitted</span></div>`}).join(''):`<div class="empty sm">Nothing to show yet.</div>`;
 const rows=AUD.filter(e=>AF==='All'||e.decision===AF);
 $('#aTable').innerHTML=rows.length?`<div class="tw"><table class="stack"><thead><tr><th>Time</th><th>Source</th><th>Agent</th><th>Tool</th><th>Intent</th><th>Decision</th><th>Reason</th></tr></thead><tbody>${rows.map(e=>`<tr data-r="${e.rid}" style="cursor:pointer" tabindex="0"><td class="mono xs">${e.t}</td><td>${esc(e.src)}</td><td class="mono xs">${esc(e.agent)}</td><td class="mono xs">${esc(e.tool)}</td><td class="mono xs">${esc(e.intent)}</td><td><span class="st ${e.decision==='PERMIT'?'ok':e.decision==='UNGOVERNED'?'ung':e.decision==='ROADMAP'?'warn':'bad'}">${esc(e.decision)}</span></td><td class="mono xs">${esc(e.reason)}</td></tr>`).join('')}</tbody></table></div><p class="xs muted">Select a row to see what AgentMinder records for a call like it.</p>`:`<div class="empty">No matching events. Run something in the <a href="#scenarios">scenario simulator</a> or the <a href="#lab">policy lab</a>.</div>`;
 $$('#aTable tr[data-r]').forEach(r=>{const f=()=>{ASEL=r.dataset.r;rcpt()};r.onclick=f;r.onkeydown=e=>{if(e.key==='Enter')f()}});
 rcpt();
}
function rcpt(){
 const e=AUD.find(x=>x.rid===ASEL);if(!e){$('#aRcpt').innerHTML='';return}
 let h;
 if(e.decision==='UNGOVERNED')h=`<h3>${ic('eye-hide')}No record exists</h3><p class="sm">The call never passed the AI Gateway, so AgentMinder has no audit event and no intent token for it. Troubleshooting guidance: "If no gateway event exists for the ID, the request never reached the gateway."${S('trouble')} This row is shown only so the gap is visible in the lesson.</p>`;
 else if(e.decision==='ROADMAP')h=`<h3>${ic('hourglass')}Roadmap item</h3><p class="sm">Recorded by an earlier edition of this simulator. Human approval ships in AgentMinder 4.2.${S('hitl42')}</p>`;
 else{
  const real=['hris_get_employee','hris_search_employees','hris_terminate_employee','cmdb_query_assets'].includes(e.tool);
  if(!real){$('#aRcpt').innerHTML=`<div class="card"><h3>${ic('info-standard')}${esc(e.name)}</h3><p class="sm">This row is not a single tools/call, so there is no per-call intent token to show. Outcome recorded by the simulator: <code>${esc(e.decision)}</code> — <code>${esc(e.reason)}</code>. Re-run the scenario to see each documented step and its sources.</p></div>`;return}
  const ev={clientTxnId:e.txn+' (generated in your browser)',agentClientId:e.agent,delegatedBy:e.user==='—'?undefined:e.user,tool:e.tool,intentScope:e.intent==='—'?undefined:'urn:iam:agent:intent:'+e.intent,decision:e.decision,reason:e.reason};
  const tok=e.decision==='PERMIT'?(e.agent===SEC?D.P.itokA:(e.agent===HR&&e.tool==='hris_get_employee'?D.P.itokD:null)):null;
  h=`<h3>${ic('certificate')}What AgentMinder records for this call</h3><p class="xs muted">Audit event fields named in the documentation (clientTxnId, agentClientId, missionId, intentScope, decision, reason, constraints), filled from this run.${S('comp')}</p><pre>${esc(JSON.stringify(ev,null,2))}</pre>
  ${tok?`<p class="xs muted" style="margin-top:10px">Decoded intent token for this call, exactly as published in the documentation. It is a ~60-second JWT, typ intent+jwt, forwarded as X-Intent-Token.${S('itoken')}</p><pre>${esc(tok)}</pre>`:e.decision==='PERMIT'?`<p class="xs muted">A permit also carries a PDP-signed intent token; Broadcom publishes decoded examples for hris_get_employee and cmdb_query_assets.${S('itoken')}</p>`:`<p class="xs muted">A denied call is not forwarded, so the backend receives no intent token. The gateway increments aigateway.mcp.tool.denied and writes the audit event.${S('reqflow')}</p>`}`;
 }
 $('#aRcpt').innerHTML=`<div class="card">${h}</div>`;
}

/* ---------- stack ---------- */
const gwList=(a,icn,cls)=>a.map(([t,s])=>`<li>${ic(icn,cls)}<span>${t}${S(s)}</span></li>`).join('');
V.stack=()=>head('Private AI context','Stack, NVIDIA AI Enterprise and gateways',`Where AgentMinder sits in VMware Private AI Cloud, what changes with and without NVIDIA AI Enterprise, and what each gateway does and does not do. All from Broadcom sources.`)+legend+`
<div class="g2"><div>${D.STACK.map(l=>`<div class="card" style="margin-bottom:10px${l.t.includes('governance')?';border-color:var(--pri);box-shadow:inset 4px 0 0 var(--pri)':''}"><h3>${ic(l.ic)}${l.t}</h3><ul class="clean sm">${l.items.map(([t,lb,s])=>`<li>${ic('angle','')}<span>${t} ${lb==='plan'?L('plan',s):S(s)}</span></li>`).join('')}</ul></div>`).join('')}</div>
<div class="card"><h3>${ic('info-standard')}How Broadcom relates the layers</h3>
<p class="sm">VMware Private AI Cloud gives "a production-ready path to securely building, running, and governing inference workloads, agentic applications, and traditional enterprise workloads together on a single private cloud platform".${S('pacpr')}</p>
<p class="sm">VMware AI Factory is "the software-defined foundation of VMware Private AI Cloud".${S('aif')}</p>
<p class="sm">For agents, Broadcom presents three security layers together: VMware vDefend, VMware Avi Load Balancer and Broadcom AgentMinder.${S('e2e')}</p>
<p class="sm">In the VKS blog: "While AgentMinder handles identity and intents, vDefend discovers shadow AI and provides micro-segmentation, Avi delivers agentic threat defense and WAF, and Symantec DLP inspects prompts and MCP calls to prevent data loss."${S('blogvks')}</p>
<p class="sm"><b>AgentMinder's place:</b> the tool-call boundary between an agent and the systems it acts on.${S('notdo')}</p></div></div>
<h2 id="nvH">With and without NVIDIA AI Enterprise</h2>
<div class="tw"><table class="stack"><thead><tr><th>Topic</th><th>Without NVIDIA AI Enterprise</th><th>With NVIDIA AI Enterprise</th><th>Source</th></tr></thead><tbody>${D.NVAIE.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td class="xs">${S(r[3])}</td></tr>`).join('')}</tbody></table></div>
<p class="xs muted">This table lists only what the Broadcom release notes state. Entitlements beyond these statements are a licensing question for Broadcom and NVIDIA.</p>
<h2 id="gwH">Gateways and LLM routing: what is and is not supported</h2>
<p class="sm">Three different gateways appear in Broadcom's material. They are not the same component.</p>
<div class="grid">
 <div class="card"><h3>${ic('blocks-group')}${D.GATEWAY.pais.t}</h3><ul class="clean sm">${gwList(D.GATEWAY.pais.yes,'check-circle','ok')}${gwList(D.GATEWAY.pais.no,'info-standard','warn')}</ul></div>
 <div class="card"><h3>${ic('cluster')}${D.GATEWAY.aif.t} ${L('plan')}</h3><ul class="clean sm">${gwList(D.GATEWAY.aif.plan,'hourglass','warn')}</ul></div>
 <div class="card"><h3>${ic('firewall')}${D.GATEWAY.am.t}</h3><ul class="clean sm">${gwList(D.GATEWAY.am.yes,'check-circle','ok')}${gwList(D.GATEWAY.am.no,'times-circle','bad')}</ul></div>
</div>
<div class="note info"><b>Answer for the partner's question on LLM routing:</b> from 4.2, AgentMinder's AI Gateway routes LLM traffic through Virtual Models — priority order with failover, any active model, or CEL conditions — across eight providers, with rate limits and guardrails.${S('rn42')}${S('vmroute')} Routing by prompt content ("intelligent prompt routing") is still named only for the VMware AI Factory AI Gateway, under "new and forthcoming" services.${S('aif')}</div>`;

V.compliance=()=>head('Private AI context','Compliance mapping and roadmap',`How Broadcom maps AgentMinder controls to frameworks, what 4.2 moved off the roadmap, and what is still roadmap.`)+`
<div class="note">Broadcom's own caveat: AgentMinder "provides controls and evidence that support your compliance program; it does not by itself constitute compliance with any framework".${S('comp')}</div>
<div class="note info"><b>Moved off the roadmap in 4.2:</b> human approval for agent tool calls (Human Approval Policies)${S('rn42')}. Broadcom's 4.2 compliance-mapping page has not been updated and still lists it in Appendix A; this page follows the release notes.</div>
<h2 id="roadH">Still roadmap (compliance mapping, Appendix A)</h2>
<div class="tw"><table class="stack"><thead><tr><th>Capability</th><th>Frameworks affected</th><th>Status</th></tr></thead><tbody>${D.ROADMAP.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${L('plan')}</td></tr>`).join('')}</tbody></table></div>
<h2>Selected mappings</h2>
<div class="tw"><table class="stack"><thead><tr><th>Requirement</th><th>Supporting control</th><th>Status in Broadcom's mapping</th></tr></thead><tbody>${D.COMP.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td class="sm">${r[2]==='plan'||r[2]==='new'?L(r[2])+' ':''}${r[3]}</td></tr>`).join('')}</tbody></table></div>
<p class="xs" style="margin-top:8px">Broadcom's page maps 106 controls across 19 frameworks, including GDPR, PCI DSS v4.0, HIPAA, SOC 2, DORA and NIS2. Source: <a href="${D.SRC.comp.u}" target="_blank" rel="noopener">${D.SRC.comp.t}</a></p>
<div class="note info">Scenarios that show these live: <a href="#scenarios">Human approval (new in 4.2)</a>, <a href="#scenarios">Guardrails (new in 4.2)</a>, <a href="#scenarios">Constraints are recorded, not enforced</a>, <a href="#scenarios">Deny-rate spike</a>, <a href="#scenarios">Containment: revoke a running mission</a>.</div>`;

/* ---------- quiz ---------- */
let QZ={};
V.quiz=()=>head('Check and compare','Knowledge check',`${D.QUIZ.length} questions: the basics, the earlier features and the 4.2 additions. Each answer cites the Broadcom page it comes from.`)+`<div class="row" style="margin-bottom:12px"><span class="st info" id="qScore"></span><button class="btn" id="qReset">${ic('refresh')} Start over</button></div><div id="qList"></div>`;
function quizRender(){
 $('#qList').innerHTML=D.QUIZ.map((q,i)=>{const a=QZ[i];return `<div class="card q"><h3>${i+1}. ${q.q}</h3>${q.o.map((o,j)=>`<button class="opt ${a!==undefined?(j===q.a?'right':j===a?'wrong':''):''}" data-q="${i}" data-o="${j}" ${a!==undefined?'disabled':''}>${a!==undefined&&j===q.a?ic('check-circle','ok'):a===j?ic('times-circle','bad'):`<span style="width:20px;display:inline-block;text-align:center;font-weight:700">${'ABCD'[j]}</span>`}<span>${o}</span></button>`).join('')}${a!==undefined?`<div class="expl">${a===q.a?'<b class="ok">Correct.</b> ':'<b class="bad">Not quite.</b> '}${q.e}${S(q.s)}</div>`:''}</div>`}).join('');
 const n=Object.keys(QZ).length,c=Object.entries(QZ).filter(([i,a])=>D.QUIZ[i].a===a).length;
 $('#qScore').textContent=`${c} correct of ${n} answered · ${D.QUIZ.length} total`;
 $$('.opt[data-q]').forEach(b=>b.onclick=()=>{QZ[+b.dataset.q]=+b.dataset.o;const y=scrollY;quizRender();scrollTo(0,y)});
 $('#qReset').onclick=()=>{QZ={};quizRender()};
}

/* ---------- positioning ---------- */
V.landscape=()=>head('Check and compare','Positioning and other stacks',`How Broadcom positions AgentMinder, the questions to put to any agent-governance product, and pointers to other vendors' own descriptions.`)+`
<div class="g2">
 <div class="card"><h3>${ic('crown')}How Broadcom says AgentMinder differs</h3><ul class="clean sm">${D.DIFF.map(([t,s])=>`<li>${ic('check-circle','ok')}<span>${t}${S(s)}</span></li>`).join('')}</ul></div>
 <div class="card"><h3>${ic('warning-standard')}Boundaries to state plainly</h3><ul class="clean sm">${D.ISNOT.map(([t,s])=>`<li>${ic('info-standard','warn')}<span>${t}${S(s)}</span></li>`).join('')}</ul></div>
</div>
<h2 id="askH">${D.ASK.length} questions for any agent-governance product</h2>
<p class="sm muted">Use these to compare products fairly. The middle column is AgentMinder's documented answer.</p>
<div class="tw"><table class="stack"><thead><tr><th>Question</th><th>AgentMinder 4.2, per Broadcom</th><th>Source</th></tr></thead><tbody>${D.ASK.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td class="xs">${S(r[2])}</td></tr>`).join('')}</tbody></table></div>
<h2 id="vendH">Other vendors: pointers, not verified claims</h2>
<div class="note"><b>Read this before using the tables below.</b> The other vendors' websites could not be opened from the environment this simulator was built in. Each line is a one-sentence summary of what that vendor's own page says, taken from a web search of the vendor's domain. None of it was checked first-hand, and none of it is a Broadcom statement. Open each link and confirm before presenting. No head-to-head claim is made here.</div>
<div class="tw"><table class="stack"><thead><tr><th>Agent identity and governance</th><th>What the vendor's page says</th><th>Vendor link</th></tr></thead><tbody>${D.LAND.map(r=>`<tr><td><b>${r.v}</b></td><td>${r.a} ${L('vend')}</td><td class="xs"><a href="${D.SRC[r.s].u}" target="_blank" rel="noopener">${esc(D.SRC[r.s].t)}</a></td></tr>`).join('')}</tbody></table></div>
<div class="tw" style="margin-top:12px"><table class="stack"><thead><tr><th>Private AI platforms</th><th>What the vendor's page says</th><th>Vendor link</th></tr></thead><tbody>${D.PLATFORMS.map(r=>`<tr><td><b>${r.v}</b></td><td>${r.a} ${L('vend')}</td><td class="xs"><a href="${D.SRC[r.s].u}" target="_blank" rel="noopener">${esc(D.SRC[r.s].t)}</a></td></tr>`).join('')}</tbody></table></div>`;

/* ---------- references and evidence ---------- */
let EQ='';
V.evidence=()=>head('Check and compare','References and evidence',`Every factual claim in this simulator and in the walkthrough video, with the exact words from the source and a link to it. ${D.EVID.length} proofs from ${new Set(D.EVID.map(e=>e[2])).size} Broadcom and VMware pages.`)+`
<div class="g2">
 <div class="card"><h3>${ic('note')}How this was verified</h3><ul class="tight sm"><li>Review date: 17 December 2026. AgentMinder documentation version 4.2 (released 16 December 2026). The 4.1 release notes are kept as history.</li><li>Each Broadcom and VMware page listed below was opened and read in full; nothing here relies on third-party articles.</li><li>Each quote in the evidence table was checked by script as a word-for-word match against the saved page text.</li><li>Agents, users, tools, intents, missions, codes and payloads are Broadcom's published examples. Only transaction IDs and clock times are generated in your browser.</li></ul></div>
 <div class="card"><h3>${ic('info-standard')}What this simulator is, and its limits</h3><ul class="tight sm"><li>It is a teaching model of documented behaviour. It is not connected to a live AgentMinder.</li><li>Product behaviour can change between releases; re-check the linked pages for your version.</li><li>The session agenda and trainer notes are suggestions, not Broadcom statements.</li><li>Other-vendor pointers on the Positioning page are explicitly unverified.</li><li>This is an independent training aid, not a Broadcom publication.</li></ul></div>
</div>
<h2 id="evH">Evidence table: claim, exact quote, source</h2>
<div class="row" style="margin-bottom:10px"><input id="evQ" type="search" placeholder="Filter by word, e.g. mission, roadmap, NVIDIA" aria-label="Filter evidence" style="max-width:420px" value="${esc(EQ)}"><span class="st info" id="evN"></span></div>
<div id="evT"></div>
<h2 id="corrH">What changed in this edition, and what earlier reviews corrected</h2>
<div class="tw"><table class="stack"><thead><tr><th>#</th><th>Earlier version said or showed</th><th>Corrected to</th><th>Source</th></tr></thead><tbody>${D.CORR.map((c,i)=>`<tr><td>${i+1}</td><td>${c[0]}</td><td>${c[1]}</td><td class="xs">${S(c[2])}</td></tr>`).join('')}</tbody></table></div>
<h2>Reference links</h2>
<div class="tw"><table class="stack"><thead><tr><th>Key</th><th>Source</th><th>Type</th></tr></thead><tbody>${Object.entries(D.SRC).map(([k,s])=>`<tr><td class="mono xs">${k}</td><td class="sm"><a href="${s.u}" target="_blank" rel="noopener">${esc(s.t)}</a><div class="xs muted" style="word-break:break-all">${esc(s.u)}</div></td><td class="xs">${s.k}</td></tr>`).join('')}</tbody></table></div>
<p class="xs muted" style="margin-top:14px">Icons: Clarity Design System (@cds/core), MIT licence. Typeface: Clarity City, SIL Open Font Licence. VMware, AgentMinder and other product names belong to their owners.</p>`;
function evRender(){
 const q=EQ.trim().toLowerCase();
 const rows=D.EVID.map((e,i)=>[i+1,...e]).filter(r=>!q||(r[1]+r[2]+r[4]+D.SRC[r[3]].t).toLowerCase().includes(q));
 $('#evN').textContent=`${rows.length} of ${D.EVID.length} proofs`;
 $('#evT').innerHTML=rows.length?`<div class="tw"><table class="stack"><thead><tr><th>#</th><th>Claim</th><th>Exact words in the source</th><th>Source</th><th>Used in</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td><td><b>${esc(r[1])}</b></td><td class="sm">“${esc(r[2])}”</td><td class="xs"><a href="${D.SRC[r[3]].u}" target="_blank" rel="noopener">${esc(D.SRC[r[3]].t)}</a></td><td class="xs muted">${esc(r[4])}</td></tr>`).join('')}</tbody></table></div>`:`<div class="empty">No proofs match that filter.</div>`;
}

/* ---------- keep SVG labels inside their boxes, whatever font loads ---------- */
function fitSvg(root){
 (root||document).querySelectorAll('svg g').forEach(g=>{const r=g.querySelector(':scope>rect');if(!r)return;
  const right=r.x.baseVal.value+r.width.baseVal.value-8;
  g.querySelectorAll(':scope>text').forEach(t=>{t.style.fontSize='';t.removeAttribute('textLength');t.removeAttribute('lengthAdjust');
   const x=+t.getAttribute('x')||0,anchor=t.getAttribute('text-anchor');if(anchor==='end'||anchor==='middle')return;
   const avail=right-x;let w=t.getComputedTextLength();if(w<=avail)return;
   const fs=parseFloat(getComputedStyle(t).fontSize);const k=Math.max(.72,avail/w);t.style.fontSize=(fs*k).toFixed(2)+'px';
   w=t.getComputedTextLength();if(w>avail){t.setAttribute('textLength',avail);t.setAttribute('lengthAdjust','spacingAndGlyphs')}})})}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fitSvg());

/* ---------- hero animation ---------- */
let heroT=null;
function hero(){
 const s=$('#heroSvg');if(!s)return;clearInterval(heroT);
 const checks=['9a  Access token','9b  Tool → intent','9e  Mission token','9f  Mission scope','9g  Policy (PDP)'];
 const cases=[{tool:'hris_get_employee',res:[1,1,1,1,1],o:'PERMIT',c:'ok',w:''},{tool:'hris_terminate_employee',res:[1,1,1,0],o:'403 DENY',c:'bad',w:'INTENT_NOT_IN_MISSION_SCOPE'},{tool:'(a tool with no binding)',res:[1,0],o:'403 DENY',c:'bad',w:'TOOL_NOT_BOUND'}];
 const node=(x,y,w,t,sub,icn)=>`<g class="fn"><rect x="${x}" y="${y}" width="${w}" height="64" rx="12"/><svg x="${x+12}" y="${y+20}" width="24" height="24" viewBox="0 0 36 36" fill="currentColor" style="color:var(--pri)">${ICONS[icn]}</svg><text x="${x+44}" y="${y+30}">${t}</text><text class="sub" x="${x+44}" y="${y+47}">${sub}</text></g>`;
 let k=0;
 const draw=()=>{const c=cases[k%cases.length];k++;
  let h=`<line class="fe on" x1="140" y1="60" x2="210" y2="60"/><line class="fe ${c.c==='ok'?'on':''}" x1="350" y1="60" x2="420" y2="60" ${c.c!=='ok'?'stroke-dasharray="6 6"':''}/>`;
  h+=node(10,28,130,'AI agent','calls a tool','atom')+node(210,28,140,'AI Gateway','checks the call','firewall')+node(420,28,130,'MCP server','backend','rack-server');
  h+=`<text x="280" y="122" text-anchor="middle" class="flab" style="font-size:13px">tools/call <tspan class="mono" style="fill:var(--ink)">${c.tool}</tspan></text>`;
  checks.forEach((n,i)=>{const y=142+i*36,r=c.res[i];h+=`<g class="hc" data-i="${i}" style="opacity:${reduce?1:0};transition:opacity .3s"><rect x="130" y="${y}" width="290" height="28" rx="14" style="fill:${r===1?'var(--ok-soft)':r===0?'var(--bad-soft)':'var(--card2)'};stroke:${r===1?'var(--ok)':r===0?'var(--bad)':'var(--line)'}"/><text x="148" y="${y+19}" style="font-size:13px;font-weight:600;fill:var(--ink)">${n}</text><text x="406" y="${y+19}" text-anchor="end" style="font-size:12px;fill:${r===1?'var(--ok)':r===0?'var(--bad)':'var(--muted)'}">${r===1?'pass':r===0?'denied':'not reached'}</text></g>`});
  h+=`<g class="hc" data-i="9" style="opacity:${reduce?1:0};transition:opacity .3s"><rect x="430" y="250" width="120" height="44" rx="10" style="fill:var(--${c.c}-soft);stroke:var(--${c.c});stroke-width:2"/><text x="490" y="277" text-anchor="middle" style="font-size:15px;font-weight:700;fill:var(--${c.c})">${c.o}</text></g><text x="280" y="340" text-anchor="middle" class="flab">${c.w?c.w+' · ':''}audit event written</text>`;
  s.innerHTML=h;
  if(!reduce)$$('#heroSvg .hc').forEach((g,i)=>setTimeout(()=>g.style.opacity=1,250+i*380));
 };
 draw();if(!reduce)heroT=setInterval(()=>{if(!$('#heroSvg'))return clearInterval(heroT);draw()},5200);
}

/* ---------- router ---------- */
function route(){
 let v=location.hash.slice(1);if(v==='sources')v='evidence';if(!V[v])v='overview';
 clearInterval(heroT);stopPlay();
 $('#main').innerHTML=`<section class="view on" id="v-${v}">${V[v]()}</section><footer class="f">AgentMinder learning simulator · independent training aid · 4.2 edition · fact-reviewed against Broadcom sources on 17 Dec 2026 · <a href="#evidence">references and evidence</a></footer>`;
 $$('nav.side a').forEach(a=>{const on=a.dataset.v===v;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 $('#nav').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');
 if(v==='overview')hero();
 if(v==='architecture')drawArch();
 if(v==='scenarios'){$$('#scFilter button').forEach(b=>b.onclick=()=>{SC.filter=b.dataset.c;$$('#scFilter button').forEach(x=>x.classList.toggle('on',x===b));scList()});loadSc(SC.cur.id)}
 if(v==='lab'){$$('[data-p]').forEach(b=>b.onclick=()=>{LB={...LB0,...PRESETS[b.dataset.p]};labForm();toast('Preset: '+b.dataset.p)});labForm()}
 if(v==='audit'){$$('#aFilt button').forEach(b=>b.onclick=()=>{AF=b.dataset.f;$$('#aFilt button').forEach(x=>x.classList.toggle('on',x===b));auditRender()});$('#aClear').onclick=()=>{AUD=[];ASEL=null;try{localStorage.removeItem('am-audit2')}catch(e){}auditRender()};$('#aCopy').onclick=()=>navigator.clipboard.writeText(JSON.stringify(AUD,null,2)).then(()=>toast('Copied'),()=>toast('Copy not allowed here'));auditRender()}
 if(v==='quiz')quizRender();
 if(v==='whatsnew')$$('[data-sc]').forEach(a=>a.onclick=()=>{const f=D.SCEN.find(s=>s.id===a.dataset.sc);if(f)SC.cur=f;SC.filter='All'});
 if(v==='evidence'){$('#evQ').oninput=e=>{EQ=e.target.value;evRender()};evRender()}
 if(v==='session')$$('[data-role]').forEach(a=>a.onclick=()=>{const r=a.dataset.role;const f=D.SCEN.find(s=>s.roles.includes(r));if(f)SC.cur=f;SC.filter='All'});
 $('#main').focus?.();scrollTo(0,0);
}
addEventListener('hashchange',route);
route();
}
