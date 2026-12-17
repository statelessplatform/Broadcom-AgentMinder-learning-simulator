/* AgentMinder learning simulator — content data (4.2 edition, 17 Dec 2026: basics, earlier features and the 4.2 additions).
   Rule for this file: every statement about a Broadcom or VMware product is taken from a Broadcom / VMware
   first-party source that was opened and read, and is backed by a verbatim quote in D.EVID.
   Agents, users, tools, intents, missions and payloads are Broadcom's own documented worked examples
   (HR Onboarding and IT Infrastructure) — nothing in the sample catalogue is invented. */
window.D = {};
const TD = 'https://techdocs.broadcom.com/us/en/symantec-security-software/identity-security/agentminder/4-2/';
const td = (t, p) => ({ t: 'AgentMinder 4.2 docs — ' + t, u: TD + p + '.html', k: 'Broadcom TechDocs' });

D.SRC = {
  pr: { t: 'Press release — "Broadcom Unveils AgentMinder, An Enterprise Solution for AI Agent Governance and Runtime Control" (31 Aug 2026)', u: 'https://www.broadcom.com/company/news/product-releases/64636', k: 'Broadcom press release' },
  e2e: { t: 'Press release — "Broadcom Delivers End-to-End Security, Identity, and Observability for Agentic AI" (31 Aug 2026)', u: 'https://www.broadcom.com/company/news/product-releases/64641', k: 'Broadcom press release' },
  pacpr: { t: 'Press release — "Broadcom Introduces VMware Private AI Cloud" (31 Aug 2026)', u: 'https://www.broadcom.com/company/news/releases/broadcom-introduces-vmware-private-ai-cloud', k: 'Broadcom press release' },
  aif: { t: 'Press release — "Broadcom Announces VMware AI Factory" (31 Aug 2026)', u: 'https://www.broadcom.com/company/news/releases/broadcom-announces-vmware-ai-factory', k: 'Broadcom press release' },
  pac: { t: 'Broadcom newsroom — "The Forces Reshaping Enterprise IT infrastructure – And the Private AI Cloud Answer", Krish Prasad (14 Sep 2026)', u: 'https://www.broadcom.com/company/news/articles/cloud/forces-reshaping-enterprise-it-infrastructure-private-ai-cloud', k: 'Broadcom newsroom' },
  gov: { t: 'Broadcom newsroom — "Governing the New Digital Workforce: Scaling AI with Confidence", Clayton Donley (1 Sep 2026)', u: 'https://www.broadcom.com/company/news/articles/security/governing-new-digital-workforce-scaling-ai-confidence', k: 'Broadcom newsroom' },
  vdz: { t: 'Broadcom newsroom — "Agentic Zero Trust and Threat Defense: New VMware vDefend and Avi Load Balancer Innovations for Agentic AI", Umesh Mahajan (31 Aug 2026)', u: 'https://www.broadcom.com/company/news/articles/cloud/agentic-zero-trust-threat-defense-vmware-vdefend-avi', k: 'Broadcom newsroom' },
  prod: { t: 'Broadcom product page — AgentMinder', u: 'https://www.broadcom.com/products/identity/agentminder', k: 'Broadcom product page' },
  blog4: { t: 'VMware Cloud Foundation blog — "From Infrastructure to Agents: A Hands-on Guide to Secure Private AI with Broadcom, Part 4" (28 Oct 2026)', u: 'https://blogs.vmware.com/cloud-foundation/2026/10/28/from-infrastructure-to-agents-a-hands-on-guide-to-secure-private-ai-with-broadcom-part-4/', k: 'VMware blog' },
  blogvks: { t: 'VMware Cloud Foundation blog — "Securing the Agentic AI Enterprise with AgentMinder and VMware vSphere Kubernetes Service (VKS)" (30 Nov 2026)', u: 'https://blogs.vmware.com/cloud-foundation/2026/11/30/securing-the-agentic-ai-enterprise-with-agentminder-and-vmware-vsphere-kubernetes-service-vks/', k: 'VMware blog' },
  tdov: td('What Is AgentMinder Agentic Security?', 'learn/overview'),
  notdo: td('What AgentMinder Does Not Do', 'learn/overview/what-agentminder-does-not-do'),
  twopaths: td('Two Security Paths and Three Credential Tiers', 'learn/overview/two-security-paths'),
  how: td('How It Works: Configure, Initiate, Enforce', 'learn/overview/how-it-works'),
  faq: td('Why AgentMinder Is Built This Way', 'learn/overview/design-decisions-faq'),
  gloss: td('Agentic Security Concepts (glossary)', 'learn/overview/term-glossary'),
  tiers: td('Credential Tiers', 'learn/overview/term-glossary/credential-tiers'),
  bypath: td('Concepts by Security Path', 'learn/overview/term-glossary/concepts-by-security-path'),
  compose: td('How the Concepts Compose', 'learn/overview/term-glossary/concept-relationships'),
  reqflow: td('Request Flow: Tool Call (Delegated, Mission Token)', 'learn/overview/understanding-how-it-works/request-flow'),
  auton: td('Request Flow: Autonomous (Policy-Only)', 'learn/overview/understanding-how-it-works/request-flow-autonomous'),
  cert: td('Request Flow: Mission Certificate (X.509 over mTLS)', 'learn/overview/understanding-how-it-works/request-flow-mission-certificate'),
  disc: td('Discovery Flow: tools/list', 'learn/overview/understanding-how-it-works/discovery-flow'),
  mcp: td('MCP Protocol Handling', 'learn/overview/understanding-how-it-works/mcp-protocol-handling'),
  deleg: td('Agent Identity and the Delegation Chain', 'learn/overview/understanding-how-it-works/agent-identity-delegation-chain'),
  mlife: td('Mission Lifecycle', 'learn/overview/understanding-how-it-works/mission-lifecycle'),
  itoken: td('The Intent Token', 'learn/overview/understanding-how-it-works/intent-token'),
  directives: td('Policy Directives', 'learn/overview/understanding-how-it-works/policy-directives'),
  comps: td('System Components', 'learn/architecture-topology/system-components'),
  topo: td('Deployment Topology', 'learn/architecture-topology/deployment-topology'),
  journey: td('The Thirty-Day Adoption Journey', 'learn/getting-started/ninety-day-journey'),
  agentapps: td('Agent Applications', 'configure/configuringagentminder/agent-apps'),
  intentcat: td('Intent Catalog', 'configure/configuringagentminder/intent-catalog'),
  missioncat: td('Mission Catalog', 'configure/configuringagentminder/mission-catalog'),
  policies: td('Authorization Policies for Agents', 'configure/configuringagentminder/authorization-policies'),
  delegrt: td('Delegated Identity at Runtime', 'configure/configuringagentminder/delegated-identity-runtime'),
  dpop: td('DPoP Token Binding', 'configure/configuringagentminder/dpop-token-binding'),
  routes: td('Gateway Routes', 'configure/configuringagentminder/gateway-routes'),
  risk: td('Dynamic Risk Scoring', 'administer/administering-agentminder/dynamic-risk-scoring'),
  signals: td('Security Signals', 'operate/observability/security-signals'),
  audit: td('Agentic Security Audit Events', 'operate/observability/audit-events'),
  trouble: td('Agentic Security – Troubleshooting', 'troubleshooting/troubleshooting'),
  comp: td('Agentic Security Alignment with Compliance Initiatives', 'compliance-mapping'),
  sdk: td('SDK Overview and Installation', 'develop/developer-resources/sdk-overview-and-installation'),
  sidecar: td('Sidecar Mode', 'develop/developer-resources/sidecar-mode'),
  adapters: td('Framework Adapters', 'develop/developer-resources/framework-adapters'),
  l7gw: td('AgentMinder AI Gateway (service definition)', 'develop/developer-resources/service-definition/layer7-ai-gateway'),
  psm: td('Platform Support Matrix', 'deploy/Installing/platform-support-matrix'),
  rn41: { t: 'AgentMinder 4.1 docs — Release Notes 4.1', u: TD.replace('/4-2/', '/4-1/') + 'releases/release-notes-4-1.html', k: 'Broadcom TechDocs' },
  rn411: { t: 'AgentMinder 4.1 docs — Release Notes 4.1.1', u: TD.replace('/4-2/', '/4-1/') + 'releases/release-notes-4-1-1.html', k: 'Broadcom TechDocs' },
  rn42: td('Release Notes 4.2 (16 Dec 2026)', 'releases/release-notes-4-2'),
  deploy42: td('Deploy (overview)', 'deploy'),
  ars: td('AI Resource Server Applications', 'configure/configuringagentminder/ai-resource-server-apps'),
  aiprov: td('Configuring AI Providers', 'configure/configuringagentminder/ai-providers'),
  aicred: td('Managing AI Credentials', 'configure/configuringagentminder/ai-credentials'),
  vmodel: td('Virtual Models', 'configure/configuringagentminder/virtual-models'),
  vmprov: td('Supported Providers and Endpoints', 'configure/configuringagentminder/virtual-models/supported-providers-and-endpoints'),
  vmroute: td('Configuring Model Routing', 'configure/configuringagentminder/virtual-models/configuring-model-routing'),
  guard: td('Guardrails', 'configure/configuringagentminder/guardrails'),
  approval: td('Approval Service', 'administer/Administrating-Module/approval-service'),
  hitl42: td('Set Up Human Approval for Agent Tool Calls', 'administer/Admin-Console/approval-service-approval-policies-and-approval-requests/set-up-human-approval-for-agent-tool-calls'),
  apptrouble: td('Approval Service: Security, Limits and Troubleshooting', 'troubleshooting/approval-service-security-limits-and-troubleshooting'),
  ratelim: td('Rate Limit Policy Action', 'configure/configuringagentminder/gateway-routes/route-policy-pipeline/rate-limit-policy-action'),
  tbroker: td('Connected Services and Token Brokers', 'administer/Admin-Console/adminconsole-settings/connected-services-and-token-brokers'),
  wlid: td('Workload Identity', 'administer/Admin-Console/adminconsole-settings/workload-identity'),
  play: td('Testing AI Configuration with the Playground', 'configure/configuringagentminder/ai-playground'),
  cost: td('AI Usage and Estimated Cost', 'configure/configuringagentminder/ai-usage--and--estimated-cost'),
  tokcost: td('Token Usage and Estimated Cost', 'operate/observability/observability-token-usage-and-estimated-cost'),
  obshome: td('Observability: Home Page', 'operate/observability/observability-home-page'),
  obsdash: td('Observability Dashboards', 'operate/observability/observability-dashboards'),
  amdash: td('Dashboard (Admin Console)', 'administer/Admin-Console/dashboard'),
  govern: td('Governance (Preview)', 'administer/Admin-Console/governance'),
  vault: td('Security Vault (Preview)', 'administer/Admin-Console/security-vault'),
  wallet: td('Digital Wallet (Preview)', 'administer/Admin-Console/digital-wallet'),
  paisd: { t: 'VCF 9.1 design library — Private AI Services Model', u: 'https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/design/design-library/private-ai-platform-detailed-design/private-ai-services.html', k: 'Broadcom TechDocs' },
  paisrn: { t: 'VMware Private AI Services Release Notes (3.1, 24 Nov 2026)', u: 'https://techdocs.broadcom.com/us/en/vmware-cis/private-ai/foundation-with-nvidia/9-1/private-ai-release-notes/vmware-private-ai-services-release-notes.html', k: 'Broadcom TechDocs' },
  paifrn: { t: 'VMware Private AI Foundation with NVIDIA 9.1.x Release Notes', u: 'https://techdocs.broadcom.com/us/en/vmware-cis/private-ai/foundation-with-nvidia/9-1/private-ai-release-notes/vmware-private-ai-foundation-with-nvidia-91-release-notes.html', k: 'Broadcom TechDocs' },
  v_ms: { t: 'Microsoft Learn — Secure autonomous agents with Conditional Access (Microsoft Entra)', u: 'https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-autonomous-agents', k: 'Other vendor (not opened)' },
  v_okta: { t: 'Okta developer docs — Configure AI agent-to-app with XAA', u: 'https://developer.okta.com/docs/guides/xaa-agent-to-app/main/', k: 'Other vendor (not opened)' },
  v_aws: { t: 'AWS docs — Getting started with Policy in Amazon Bedrock AgentCore', u: 'https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-getting-started.html', k: 'Other vendor (not opened)' },
  v_rh: { t: 'Red Hat — Red Hat OpenShift AI product page', u: 'https://www.redhat.com/en/products/ai/openshift-ai', k: 'Other vendor (not opened)' },
  v_ntnx: { t: 'Nutanix — Nutanix Agentic AI solution page', u: 'https://www.nutanix.com/solutions/ai', k: 'Other vendor (not opened)' },
  v_hpe: { t: 'HPE — HPE Private Cloud AI product page', u: 'https://www.hpe.com/us/en/private-cloud-ai.html', k: 'Other vendor (not opened)' },
  v_dell: { t: 'Dell — "Transform Innovation into Value: The Dell AI Factory with NVIDIA"', u: 'https://www.dell.com/en-us/blog/transform-innovation-into-value-the-dell-ai-factory-with-nvidia', k: 'Other vendor (not opened)' }
};

D.LABELS = { doc: ['Documented', 'L-doc'], ex: ['Broadcom example', 'L-ill'], plan: ['Roadmap', 'L-plan'], prev: ['Preview', 'L-prev'], new: ['New in 4.2', 'L-new'], vend: ['Vendor-stated · unverified', 'L-rep'] };

/* ---------- Why AgentMinder exists ---------- */
D.WHY = [
  { t: 'The problem, in Broadcom\'s words', ic: 'warning-standard', s: 'pr', d: '"Existing security models were designed for human users, not for autonomous \'digital employees\' that can make decisions and take actions on their own." — Clayton Donley, VP and GM, Identity Management Security Division, Broadcom.' },
  { t: 'Why agents are different', ic: 'bolt', s: 'pr', d: 'Agentic AI "observes, thinks, makes decisions, and takes actions to reach a goal independently… it can accidentally access restricted data, make unauthorized changes or overstep authority."' },
  { t: 'The new attack surface', ic: 'target', s: 'tdov', d: '"Your MCP servers are the new attack surface. AI agents call them at machine speed, often on behalf of users, often chaining calls across Human Resources (HR), Information Technology (IT), and finance systems in a single task."' },
  { t: 'What governance needs', ic: 'shield-check', s: 'tdov', d: 'Three things working together: agent identity distinct from humans and ordinary OAuth clients; semantic authorization by intent, scoped to time-bounded missions; and closed-loop observability on one schema.' },
  { t: 'In 4.2: all AI traffic, not only tool calls', ic: 'cloud', s: 'rn42', d: 'Broadcom extends the problem from tool calls to model traffic: security and platform teams get "a centralized control plane to route LLM traffic by policy, eliminate hardcoded secrets, and enforce real-time DLP guardrails on prompts and tool calls".' }
];
D.BENEFITS = [
  ['Deploy AI in high-stakes areas', '"Deploy AI in high-stakes areas like Finance, IT, and HR by putting governance directly in the path of your agents, reducing risk without rebuilding your infrastructure."', 'gov'],
  ['Operational trust', '"With full visibility and auditability, you eliminate “black box” scenarios and ensure every action is accounted for."', 'gov'],
  ['Reuse what you run', '"You can reuse your current identity and authorization stacks to govern your new digital employees."', 'gov'],
  ['Stated benefits at launch', '"…helping secure agents with real identities and auditable controls, making AI costs visible and predictable, and deploying wherever their models run–all in a single, integrated solution."', 'pr'],
  ['No single SaaS chokepoint', '"By integrating with existing authorization stacks via the AuthZEN standard, organizations can reuse current policy enforcement endpoints without routing traffic through a single software as a service (SaaS) chokepoint."', 'pr'],
  ['Secrets out of agent code (4.2)', '"They apply access control policies to each model and keep provider secrets out of agent code."', 'rn42'],
  ['Cost control (4.2)', '"Built-in policy preflight testing, end-to-end observability, and granular spend tracking help prevent unexpected cost spikes before and after deployment."', 'rn42']
];
D.USECASES = [
  ['High-risk business workflows', 'Broadcom names "high-risk workflows such as Finance, HR, or IT" as the target for safely scaling agentic AI.', 'pr'],
  ['HR onboarding (Broadcom\'s worked example)', 'A delegated agent, hr-onboard-agent-01, looks up employees, creates tasks and assigns training for a user (jane.smith) under an onboard_new_hire mission.', 'gloss'],
  ['Autonomous compliance scanning (Broadcom\'s worked example)', 'sec-compliance-agent-01 queries assets through cmdb_query_assets on its own authority, policy-only, with no mission.', 'auton'],
  ['Infrastructure agents on VCF (Broadcom\'s lab)', 'An agent on Tanzu Platform reaches a VCF MCP service through the AgentMinder sidecar and gateway; a VM-management intent and a network-management intent are granted separately.', 'blog4'],
  ['Broadcom\'s own agentic pipeline', 'Broadcom reports company-wide deployment of its AI agentic pipeline on AgentMinder, with peak loads of nearly 36 million customer-related and seven million workforce-related API calls a day.', 'pr'],
  ['Governed agentic coding (described, not demonstrated)', 'The VCF blog says the same bind / grant pattern can separate inspection, testing and deployment capabilities for a coding agent.', 'blog4'],
  ['Human approval for sensitive tool calls (4.2, Broadcom\'s example)', 'Broadcom\'s human-approval example holds an issue_refund tool call until an approver agrees; the agent then repeats the identical call with the approval request ID.', 'hitl42'],
  ['Governed access to LLMs (4.2)', 'Applications and agents call a Virtual Model instead of a provider, so administrators can change providers, models and credentials without changing the caller.', 'vmodel'],
  ['Data loss prevention on AI traffic (4.2)', 'Guardrails send LLM prompts and responses, and MCP tool calls and results, to a Symantec DLP detector or your own webhook.', 'guard'],
  ['AI spend attribution (4.2)', 'Estimated AI cost grouped by division, organization, department, provider, model or virtual model, with cost spikes flagged.', 'rn42']
];

D.FACTS = [
  { k: 'Announced and generally available', v: '31 Aug 2026 · VMware Explore, Las Vegas', s: 'pr' },
  { k: 'Current release covered', v: 'AgentMinder 4.2 · 16 Dec 2026', s: 'rn42' },
  { k: 'Runs on', v: 'Kubernetes: AKS, EKS, GKE, OpenShift, VKS', s: 'psm' }
];
D.IS = [
  ['A control plane for autonomous AI agents that authorizes each action before it reaches an enterprise resource', 'pr'],
  ['An AI Gateway placed between every agent and every MCP server — the policy enforcement point', 'tdov'],
  ['A Policy Decision Point (Auth Manager) that evaluates an OpenID AuthZEN request on every tool call', 'comps'],
  ['Agent identity: each agent is registered as an OAuth client with an identity mode, risk level and mission requirement', 'agentapps'],
  ['Intent- and mission-based authorization: tool calls resolve to business intents; delegated work is scoped to a time-bounded mission', 'how'],
  ['A signed per-call audit receipt (the intent token) plus OpenTelemetry spans, metrics and audit events', 'itoken'],
  ['A Python Agent SDK with framework adapters, a CLI and a sidecar mode for non-Python agents', 'comps'],
  ['The identity platform is included in every deployment; Agentic Security is an optional, separately licensed component', 'rn411'],
  ['New in 4.2 — an AI Gateway for model traffic: Virtual Models route Chat Completions, Messages, Responses and Embeddings requests to Anthropic, OpenAI, Azure OpenAI, Azure AI Foundry, AWS Bedrock, Google Vertex AI, Ollama and vLLM', 'rn42'],
  ['New in 4.2 — guardrails: prompts, responses, tool calls and results sent to Symantec DLP or your webhook, in Monitor or Prevent mode', 'guard'],
  ['New in 4.2 — human approval: a sensitive MCP tool call can be held until the approvers you name agree', 'hitl42'],
  ['New in 4.2 — estimated AI cost by division, provider, model or virtual model, and a Playground that preflights access before go-live', 'rn42']
];
D.ISNOT = [
  ['Native prompt or chain-of-thought inspection — it "catches the tool call a jailbreak produces, not the prompt that produced it". In 4.2 prompts can be sent to an external guardrail service, which makes the verdict', 'notdo'],
  ['Agent code management and deployment — your agent\'s source code, framework and LLM choice remain yours', 'notdo'],
  ['Native LLM output moderation (toxicity, bias, hallucination) — a 4.2 guardrail can forward responses to your own webhook, but AgentMinder itself does not judge them', 'notdo'],
  ['Data-at-rest classification — it does not scan databases, object storage or file systems', 'notdo'],
  ['Shadow-agent discovery — it "governs registered agents"; finding unregistered agents is upstream of registration', 'notdo'],
  ['Response-body enforcement today — constraints such as fieldsExcluded are recorded and audited, not enforced by the gateway in this release', 'policies'],
  ['Deferred execution of approved calls — a held call ends; "nothing runs later on its own", and the agent repeats the call after approval', 'hitl42'],
  ['An invoice — AI cost figures are "an estimate in US dollars rather than an official invoice"', 'tokcost'],
  ['A guard for paths that skip the gateway — backend reachability must be restricted to the gateway with network and platform controls', 'blog4']
];

/* ---------- What's new in 4.2 (release notes 16 Dec 2026 and the new feature pages) ---------- */
D.NEW42 = {
  date: '16 December 2026',
  lede: 'Broadcom: "AgentMinder 4.2 streamlines enterprise access while establishing comprehensive security, governance, and cost controls for AI agents." Each card links to the 4.2 page it comes from.',
  groups: [
    { t: 'AI governance: model traffic', ic: 'cloud', items: [
      { t: 'AI providers, models and credentials', l: 'new', s: 'rn42', d: 'Register a provider, add the models to expose, store the credentials, and verify with Test connection. Access control policies apply to each model, and provider secrets stay out of agent code.' },
      { t: 'Virtual Models', l: 'new', s: 'vmodel', sc: 'vmfailover', d: 'A published AI Gateway endpoint that routes to one or more models — in priority order with failover, or to any active model — so providers, models and credentials can change without changing the caller.' },
      { t: 'Eight providers, four endpoint types', l: 'new', s: 'vmprov', d: 'Anthropic, OpenAI, Azure OpenAI, Azure AI Foundry, AWS Bedrock, Google Vertex AI, Ollama and vLLM; Chat Completions, Messages, Responses and Embeddings, with format translation where the provider differs.' },
      { t: 'Six new route policy actions', l: 'new', s: 'rn42', sc: 'ratelimit', d: 'LLM Gateway, Rate Limit (request or token budget per tenant, HTTP 429), Cache, Webhook, Guardrail and MCP Connections. Shared state through Redis, Valkey, Hazelcast or GemFire.' }
    ] },
    { t: 'AI governance: content, people and credentials', ic: 'shield-check', items: [
      { t: 'Guardrails', l: 'new', s: 'guard', sc: 'guardblock', d: 'Send LLM prompts and responses, and MCP tool calls and results, to a Symantec DLP detector or your own webhook. Bind to providers, AI resource servers or virtual models. Starts in Monitor mode; Prevent blocks or masks.' },
      { t: 'Human approval for agent tool calls', l: 'new', s: 'hitl42', sc: 'hitl', d: 'A flagged authorization policy plus an Agent Tool Access approval policy hold a tools/call (JSON-RPC 1005) until named approvers agree; the agent repeats the call once. The Approval Service also covers group membership changes.' },
      { t: 'Connected services and Token Broker', l: 'new', s: 'tbroker', d: 'Register external systems such as code repositories, ticketing systems and cloud APIs; tokens live encrypted in the Personal Token Vault; the Token Broker returns a token the system accepts.' },
      { t: 'Upstream authentication on AI resource servers', l: 'new', s: 'ars', d: 'None, Passthrough (forward the caller\'s token) or Credential — API key, OAuth through a token provider, or the calling user\'s Personal Token. Gateway type: the built-in as-a-Service gateway or an AI Gateway group.' }
    ] },
    { t: 'Testing, cost and observability', ic: 'line-chart', items: [
      { t: 'AI Playground', l: 'new', s: 'play', sc: 'preflight', d: 'Preflight checks whether a caller\'s request to a target would succeed without calling a model, and explains each failing check; Chat confirms with a real message. Also available as an API.' },
      { t: 'AI Usage & Estimated Cost', l: 'new', s: 'cost', d: 'Cost by division, organization, department, provider, model or virtual model; month-on-month comparison, projection, top items, and flags for spikes and new spend. Figures are estimates, not invoices.' },
      { t: 'Dashboard tabs: Agentic Governance and Identity Governance', l: 'new', s: 'amdash', d: 'Active agents and users, MCP servers with failure and deny rates, guardrail violations, approvals awaiting a decision, estimated cost, and a Needs attention tile.' },
      { t: 'Observe pages', l: 'new', s: 'rn42', d: 'Home, Agentic Summary, Conversations / Missions / Prompts / Requests, Tokens, Alerts and notification channels. New dashboards: Tokens and Estimated Cost, AI Usage Overview, LLM Provider and Model Health, Virtual Model Routing, HITL Approval Queue, AI Guardrails.' }
    ] },
    { t: 'Platform and identity', ic: 'key', items: [
      { t: 'Workload identity', l: 'new', s: 'wlid', sc: 'workload', d: 'A Kubernetes service account token, a SPIFFE JWT-SVID or an OIDC identity token replaces the client secret at the token endpoint. No long-lived secret is stored with the workload.' },
      { t: 'Gateway group enhancements', l: 'new', s: 'rn42', d: 'Enable or disable a route without deleting it, route version history and rollback, global settings in one place, and authorization tags and managers per group.' },
      { t: 'Identity platform additions', l: 'new', s: 'rn42', d: 'X.509 certificate authentication (with CRL and OCSP checks), passkeys across related domains (ROR), Identity Provisioning to LDAP, SCIM and databases, Private CA user-certificate lifecycle, and the Trusted Client ID Token Grant.' },
      { t: 'Administration additions', l: 'new', s: 'rn42', d: 'Expression Builder and Expression Doctor, OTP and push send throttling on by default for new tenants, lowercase AMR values as an option, and returning a rotated client secret during the grace period.' }
    ] },
    { t: 'Preview in 4.2 — show, but do not present as production features', ic: 'lightbulb', items: [
      { t: 'Governance (Governance Designer)', l: 'prev', s: 'govern', d: 'Derives the "floor of controls" that agents\' tools need, drafts what is missing and saves a governance blueprint; standards packs include OWASP, EU AI Act, GDPR, DORA, NIS2, NIST and ISO/IEC 42001.' },
      { t: 'Security Vault', l: 'prev', s: 'vault', d: 'A secrets manager with encryption at rest, version history, an activity feed and on-demand database credentials. A core component deployed with every installation.' },
      { t: 'Digital Wallet', l: 'prev', s: 'wallet', d: 'Sign-in and proof of identity with verifiable credentials from European Digital Identity (EUDI) Wallets and other wallets, and issuing credentials those wallets can hold.' }
    ] }
  ],
  notes: [
    ['Agentic Security is still an optional component with a separate licensing model. The release notes do not say which licence covers the new AI governance features — confirm with Broadcom.', 'deploy42'],
    ['Upgrade path: 4.1.x to 4.2 directly; from 4.0, go 4.0.x → 4.1.x → 4.2. Review "Upgrade Considerations: Action Required" before helm upgrade.', 'rn42'],
    ['Observability changes: the Agentic Activity Summary and Executive AI Summary dashboards are retired (replaced by the Agentic Summary page and AI Usage Overview), and division replaces line of business — clients must send X-Attribution-Division.', 'rn42'],
    ['Documentation caveat: some 4.2 pages still carry 4.1 wording — compliance mapping (human approval as roadmap), the AI Gateway service definition (rate-limit, webhook and wait_for_approval "not implemented"), and What AgentMinder Does Not Do ("4.1 boundaries"). This simulator follows the release notes and the new feature pages.', 'l7gw'],
    ['Still true in 4.2: constraints are recorded, not enforced on the response body; risk does not change a per-call permit or deny; the Python SDK does not yet generate DPoP proofs; automated remediation playbooks are roadmap.', 'risk'],
    ['No Broadcom press release or news coverage of 4.2 was found as of 17 December 2026; the release notes and TechDocs pages are the sources.', 'rn42']
  ]
};

/* ---------- Session plan (a suggested agenda; every bullet is sourced) ---------- */
D.AGENDA = [
  { t: 'Why private AI and why agent governance', m: 25, pts: ['VMware Private AI Cloud: "brings the model to the data, not the data to the model"', 'The operational trust gap: security models built for humans, not autonomous agents', 'Where AgentMinder sits: "a central control plane for autonomous AI agents"'], src: ['pacpr', 'pr'] },
  { t: 'VMware AI Factory and Private AI Services: architecture and components', m: 35, pts: ['VMware AI Factory: "the software-defined foundation of VMware Private AI Cloud"', 'Private AI Services modules: Model Gallery, Model Runtime, Data Indexing and Retrieval, Agent Builder', 'Inference engines vLLM, llama.cpp and Infinity behind OpenAI-compatible endpoints'], src: ['aif', 'paisd'] },
  { t: 'With and without NVIDIA AI Enterprise', m: 20, pts: ['DirectPath GPU access without an NVAIE licence (PAIF 9.1 release notes)', 'NVIDIA vGPU requires an NVIDIA AI Enterprise licence', 'Private AI Services is released under the Private AI Foundation with NVIDIA licence'], src: ['paifrn', 'paisrn'] },
  { t: 'Gateways and LLM routing: what is and is not supported', m: 25, pts: ['Private AI Services: models behind an ML API Gateway; remote and cloud models as InferenceGatewayRoute', 'AI Factory AI Gateway: prompt routing, rate limiting, application authorization listed under "new and forthcoming"', 'AgentMinder AI Gateway: MCP, LLM traffic through Virtual Models (4.2), generic HTTP; 4.2 adds LLM Gateway, Rate Limit, Cache, Webhook, Guardrail and MCP Connections route actions'], src: ['paisd', 'aif', 'rn42'] },
  { t: 'AgentMinder deep dive (this simulator)', m: 60, pts: ['Four pillars: Access, Gateway, Lifecycle, Observability', 'Two security paths and three credential tiers', 'The 9a–9k gateway pipeline and the denial catalogue, scenario by scenario'], src: ['tdov', 'twopaths', 'reqflow'] },
  { t: 'What is new in AgentMinder 4.2', m: 30, pts: ['AI providers, models and credentials in one place; Virtual Models with priority and failover', 'Guardrails (Symantec DLP or your webhook) and human approval for agent tool calls', 'Playground preflight, Observe pages, estimated cost, workload identity; Preview features labelled as Preview'], src: ['rn42', 'vmodel', 'guard', 'hitl42'] },
  { t: 'Deploying and operating it', m: 25, pts: ['Embedded or edge AI Gateway; gateway groups; golden config', 'Supported Kubernetes distributions and databases', '4.2 Observe pages (Home, Agentic Summary, Tokens, Alerts), security signals and SOAR hooks'], src: ['topo', 'psm', 'rn42'] },
  { t: 'Boundaries, roadmap and other stacks', m: 20, pts: ['What AgentMinder does not do, and the three items Broadcom still lists as roadmap', 'Adjacent Broadcom layers: vDefend, Avi, Tanzu Platform', 'Questions to ask of any agent-governance product'], src: ['notdo', 'comp', 'e2e'] },
  { t: 'Knowledge check and Q&A', m: 15, pts: ['Twelve questions, each answered from Broadcom documentation'], src: [] }
];
D.ROLES = [
  { r: 'Compute', ic: 'host', pts: [['AgentMinder runs on Kubernetes; the control plane always runs inside the AgentMinder cluster.', 'topo'], ['With enforcePolicies on, the gateway-to-PDP path is on the critical path of every authorized tools/call; if the gateway cannot reach the PDP, every call on that route fails.', 'topo'], ['In Broadcom\'s VCF lab, VM-management and network-management tools are separate intents granted separately.', 'blog4']] },
  { r: 'Containers', ic: 'container', pts: [['Tested distributions: AKS, EKS, GKE, OpenShift Container Platform and VKS; Helm 3.10 and above.', 'psm'], ['Embedded gateway: enable the aigateway Helm feature flag. Edge gateway: registers and polls for its golden config.', 'topo'], ['The sidecar listens on 127.0.0.1:8181 and injects Authorization, X-Mission-Token and X-CLIENT-TRANSACTION-ID.', 'sidecar'], ['4.2: with Workload Identity, "No long-lived secret is stored with the workload."', 'wlid']] },
  { r: 'Storage', ic: 'storage', pts: [['Supported databases: MySQL 8.0 / 8.4, Oracle 19c, PostgreSQL 15.14 / 17.10.', 'psm'], ['NATS JetStream persists the AUDIT_EVENTS stream; observe-ingestor consumes it into storage.', 'comps'], ['Agentic Security includes a ClickHouse data store, deployed through the Altinity Operator.', 'deploy42']] },
  { r: 'Backup', ic: 'backup-restore', pts: [['The retention scheduler purges terminal missions older than agent.mission.retentionDays.', 'trouble'], ['4.2: review the version history of each route and roll back to an earlier version; enable or disable a route without deleting it.', 'rn42'], ['An evidence package combines the matrix export, policy, sampled audit events, a decoded intent token and retention configuration.', 'comp']] },
  { r: 'DR', ic: 'refresh', pts: [['Broadcom describes a multi-region, active-active architecture supporting continuous uptime.', 'pr'], ['Mitigations for PDP reachability: deploy Auth Manager for high availability; a local-engine PDP can be configured for routes that tolerate it.', 'topo'], ['Gateway instances scale horizontally; session state is encoded in the Mcp-Session-Id header, so any instance in a group can serve any request.', 'topo'], ['4.2: Rate Limit and Cache can share state across gateway instances through a Redis, Valkey, Hazelcast or GemFire backend.', 'rn42']] },
  { r: 'DevOps', ic: 'terminal', pts: [['pip install agentminder (Python 3.10 or later); extras for langchain, openai, anthropic, crewai, autogen, llamaindex and sidecar.', 'sdk'], ['Every control-plane object can be created in the Admin Console or through /admin/v1 REST APIs.', 'how'], ['Start every investigation from the clientTxnId on the failing call.', 'trouble'], ['4.2 Workload Identity: a workload presents a Kubernetes service account token, a SPIFFE JWT-SVID or an OIDC identity token instead of a client secret.', 'wlid']] },
  { r: 'AI / NVIDIA AI Enterprise', ic: 'atom', pts: [['AgentMinder is "deployed alongside existing large language models (LLMs)—whether on-premises, in virtual private clouds (VPCs) or across public cloud environments".', 'pr'], ['The platform support matrix lists Kubernetes distributions, Helm and databases; it lists no GPU or NVIDIA AI Enterprise requirement.', 'psm'], ['4.2 Virtual Models put Anthropic, OpenAI, Azure OpenAI, Azure AI Foundry, AWS Bedrock, Google Vertex AI, Ollama and vLLM behind one governed endpoint.', 'vmprov'], ['4.2 guardrails can send prompts and responses to Symantec DLP or your webhook; Broadcom\'s earlier lab filtered PII with Tanzu AI Services webhooks.', 'guard']] }
];

/* ---------- Concepts (definitions follow the 4.2 glossary, concept and feature pages; n: 1 marks a 4.2 addition) ---------- */
D.CONCEPTS = [
  { t: 'AI Resource Server', ic: 'rack-server', s: 'how', d: 'The application object that fronts an MCP server. It owns the intents and tool bindings and supplies the audience for tokens. Broadcom\'s example: "HR Resources" on route /aigateway/v1/mcp/hr.' },
  { t: 'Intent', ic: 'target', s: 'intentcat', d: 'A URN scope that names one business-level action, for example urn:iam:agent:intent:employee_lookup. Intents are the unit of authorization: policies grant them and the gateway resolves each tool call to one intent. Each has a risk: normal, elevated or critical.' },
  { t: 'Tool binding', ic: 'link', s: 'reqflow', d: 'Maps one MCP tool to one intent on a resource server. hris_get_employee and hris_search_employees both bind to employee_lookup. With protectedByDefault = true, a tool with no binding is denied (TOOL_NOT_BOUND).' },
  { t: 'Agent application', ic: 'id-badge', s: 'agentapps', d: 'The agent\'s own identity: an OAuth client with a client_id, an identity mode (Autonomous Only, Delegated Only, Hybrid), a default risk (Normal, Elevated, Critical) and a mission requirement.' },
  { t: 'Authorization policy', ic: 'gavel', s: 'policies', d: 'Says which intents an agent can ever use. It targets the resource server, grants or explicitly denies intents, and can attach constraints and directives. Explicit denies win over grants.' },
  { t: 'Mission type and authorization surface', ic: 'grid-view', s: 'gloss', d: 'A mission type names one business process (onboard_new_hire, offboard_employee). The authorization-surface matrix enables intents per mission type: onboard_new_hire enables all three HR intents; offboard_employee excludes assign_training.' },
  { t: 'Mission', ic: 'flag', s: 'mlife', d: 'A bounded runtime context for a delegated agent, created by an orchestrator. allowedIntents = (intents the policy grants) ∩ (intents the matrix enables for the mission type), computed once and frozen into the credential.' },
  { t: 'Two security paths', ic: 'two-way-arrows', s: 'twopaths', d: 'Autonomous: policy-only, access token only, no mission boundary; revoke by disabling the agent app. Delegated: the agent also carries a mission credential that scopes it to a business process and a delegating user.' },
  { t: 'Three credential tiers', ic: 'key', s: 'tiers', d: 'Policy-only (access token). Mission token (access token + JWT in X-Mission-Token). Mission certificate (access token + X.509 client certificate over mTLS, channel-bound). Tiers compose upward.' },
  { t: 'Delegated identity and the act chain', ic: 'tree-view', s: 'deleg', d: 'For delegated work the access token has sub = user and azp = agent, with an RFC 8693 act chain recording each actor. agentMaxDelegationDepth caps the chain; the check runs at the token endpoint.' },
  { t: 'AI Gateway (PEP)', ic: 'firewall', s: 'comps', d: 'The data-plane enforcement point. It terminates MCP, authenticates callers, validates mission credentials, resolves tool → intent from a cached index, calls the PDP, applies header directives, forwards with X-Intent-Token, and emits telemetry.' },
  { t: 'Auth Manager (PDP)', ic: 'certificate', s: 'comps', d: 'Evaluates AuthZEN requests for tools/list and tools/call at /access/v1/evaluation, checks mission liveness when configured, and returns permit or deny with constraints, directives and a signed intent token.' },
  { t: 'Intent token', ic: 'certificate', s: 'itoken', d: 'A short-lived (~60 second) JWT minted by the PDP and forwarded to the backend as X-Intent-Token. It is the per-call signed audit receipt — not an access token and not an enforcement instruction for the backend.' },
  { t: 'Constraints and directives', ic: 'filter', s: 'directives', d: 'Header-transform directives (header.request.*, header.response.*) are applied by the gateway today. Constraints such as maxRecordsReturned are recorded in the intent token and audit event; body mask/redact directives are still reserved for the roadmap. A 4.2 guardrail can mask content through an external inspection service — a separate mechanism.' },
  { t: 'Risk', ic: 'warning-standard', s: 'risk', d: 'Agent risk level, intent risk and an optional client risk score. Today risk drives mission time-to-live and is recorded for audit; it does not change a per-call permit or deny decision.' },
  { t: 'Golden config and gateway groups', ic: 'cog', s: 'topo', d: 'The Admin Service assembles configuration into a versioned golden config that gateways poll. A gateway group is the unit of configuration scope; every instance in a group loads the same version and routes.' },
  { t: 'Observability', ic: 'line-chart', s: 'rn42', d: 'Underneath: OTel Collector, NATS JetStream AUDIT_EVENTS and observe-ingestor. In 4.2 the console moves from pre-built dashboards to Observe pages — Home, Agentic Summary, Conversations / Missions / Prompts / Requests, Tokens, Alerts — with new dashboards such as Tokens and Estimated Cost, Virtual Model Routing, HITL Approval Queue and AI Guardrails.' },
  { t: 'Agent SDK and sidecar', ic: 'plugin', s: 'sdk', d: 'The Python SDK handles identity, missions, token caching, MCP session pooling, credential injection and telemetry. Sidecar mode runs it as a local credential-injecting proxy for agents in any language.' },
  { n: 1, t: 'AI provider, model and credential', ic: 'cloud', s: 'rn42', d: 'Administrators register a provider, add the models they want to expose, and store the credentials that authenticate to it — verified with Test connection. Credentials stay on the AI Gateway; agents never hold provider keys.' },
  { n: 1, t: 'Virtual Model', ic: 'nodes', s: 'vmodel', d: 'A published AI Gateway endpoint that routes requests to one or more models: in priority order with failover, or to any active model. Callers use Chat Completions, Messages, Responses or Embeddings; the gateway translates where needed. Without a Virtual Model, a caller cannot reach a model through the gateway (the system-managed Direct Virtual Model is the exception).' },
  { n: 1, t: 'Guardrail', ic: 'shield-x', s: 'guard', d: 'Connects the gateway to an external inspection service — a Symantec DLP detector or your own webhook — for LLM prompts and responses and MCP tool calls and results. Attach it to providers, AI resource servers or virtual models. A new guardrail starts in Monitor mode; Prevent mode blocks or masks.' },
  { n: 1, t: 'Human approval (approval policy)', ic: 'users', s: 'hitl42', d: 'Two objects: an authorization policy flagged "Hold for human approval instead of refusing", and an Agent Tool Access approval policy naming the resource server, the exact tool, approvers, minimum approvals and a deadline. The held call ends with JSON-RPC error 1005; after approval the agent repeats it once.' },
  { n: 1, t: 'Route policy actions added in 4.2', ic: 'filter', s: 'rn42', d: 'LLM Gateway, Rate Limit (per-tenant request or token budget), Cache, Webhook (allow or deny on your URL\'s reply), Guardrail and MCP Connections. Rate Limit and Cache can share state across instances through Redis, Valkey, Hazelcast or GemFire.' },
  { n: 1, t: 'Connected services and Token Broker', ic: 'connect', s: 'tbroker', d: 'Register external services once, keep each user\'s or agent\'s token in the encrypted Personal Token Vault, and let the Token Broker return the token the service accepts when an agent calls it — no shared or hard-coded credentials.' },
  { n: 1, t: 'Workload identity', ic: 'container', s: 'wlid', d: 'Client authentication without a client secret: the workload presents a short-lived token its platform mints — a Kubernetes service account token, a SPIFFE JWT-SVID or an OIDC identity token. AgentMinder verifies it against a registered issuer and maps it to the application.' },
  { n: 1, t: 'Playground preflight', ic: 'checkbox-list', s: 'play', d: 'Checks, without sending a request to a model, whether a request from a selected caller to a selected target would succeed, and reports each check and the reason for any failure. Chat mode then sends a real test message.' },
  { n: 1, t: 'Estimated AI cost', ic: 'dollar', s: 'tokcost', d: 'Token counts reported by the AI Gateway multiplied by your tenant\'s price for each model — an estimate in US dollars, not an invoice. The AI Usage & Estimated Cost page groups it by division, organization, department, provider, model or virtual model.' }
];

/* ---------- Broadcom's documented worked examples ---------- */
D.EX = {
  rs: [{ n: 'HR Resources', route: '/aigateway/v1/mcp/hr', s: 'reqflow' }, { n: 'IT Infrastructure', route: '— (route not published in the example)', s: 'auton' }],
  intents: [
    { n: 'employee_lookup', urn: 'urn:iam:agent:intent:employee_lookup', rs: 'HR Resources', pol: 'Granted to hr-onboard-agent-01', tools: ['hris_get_employee', 'hris_search_employees'] },
    { n: 'create_task', urn: 'urn:iam:agent:intent:create_task', rs: 'HR Resources', pol: 'Granted to hr-onboard-agent-01', tools: [] },
    { n: 'assign_training', urn: 'urn:iam:agent:intent:assign_training', rs: 'HR Resources', pol: 'Granted to hr-onboard-agent-01', tools: [] },
    { n: 'modify_compensation', urn: 'urn:iam:agent:intent:modify_compensation', rs: 'HR Resources', pol: 'Explicitly denied', tools: [] },
    { n: 'terminate_employee', urn: 'urn:iam:agent:intent:terminate_employee', rs: 'HR Resources', pol: 'Used in the discovery-flow page to show a destructive tool', tools: ['hris_terminate_employee'] },
    { n: 'asset_scan', urn: 'urn:iam:agent:intent:asset_scan', rs: 'IT Infrastructure', pol: 'Granted to sec-compliance-agent-01', tools: ['cmdb_query_assets'] }
  ],
  matrix: { onboard_new_hire: ['employee_lookup', 'create_task', 'assign_training'], offboard_employee: ['employee_lookup', 'create_task'] },
  agents: {
    'hr-onboard-agent-01': { mode: 'Delegated', rs: 'HR Resources', d: 'Delegated agent; acts for jane.smith under a mission; requireMissionContext = true' },
    'sec-compliance-agent-01': { mode: 'Autonomous', rs: 'IT Infrastructure', d: 'Autonomous agent; policy-only; agentIdentityMode = AUTONOMOUS, requireMissionContext = false' }
  }
};

/* ---------- Verbatim payloads from the 4.1 documentation ---------- */
const P = {
  req: `POST /aigateway/v1/mcp/hr
Authorization: Bearer {access_token}
X-Mission-Token: {mission_token}
MCP-Protocol-Version: 2025-06-18
Mcp-Session-Id: {session}
X-CLIENT-TRANSACTION-ID: {clientTxnId}

{"jsonrpc":"2.0","id":1,"method":"tools/call",
 "params":{"name":"hris_get_employee","arguments":{"employeeId":"E12345"}}}`,
  binding: `toolName: hris_get_employee
intentScope: urn:iam:agent:intent:employee_lookup
skill: hris.lookupEmployee
resourceServerApp: { appId: "app-hr-resources", name: "HR Resources",
  primaryAudience: "https://gw.example.com/aigateway/v1/mcp/hr" }`,
  authzen: `POST /access/v1/evaluation
{ "subject": { "type": "client", "id": "hr-onboard-agent-01" },
  "action": { "name": "urn:iam:agent:intent:employee_lookup",
    "properties": { "resourceServerApp": "HR Resources",
      "intent": { "missionId": "mission-hr-4421", "missionType": "onboard_new_hire",
                  "delegatedBy": "jane.smith", "tool": "hris_get_employee",
                  "skill": "hris.lookupEmployee" } } },
  "resource": { "type": "agent_tool", "id": "hris_get_employee" },
  "context": { "clientTxnId": "..." } }`,
  pdp: `{ "decision": true,
  "context": {
    "reason": "policy:HRAgentIntents",
    "constraints": ["maxRecordsReturned:10", "fieldsExcluded:ssn,salary"],
    "directives": [{"key":"header.request.set","target":"X-On-Behalf-Of","value":"jane.smith"}],
    "intentToken": "eyJ..." } }`,
  fwd: `POST {backend MCP URL}
Authorization: Bearer {access_token}      ← agent identity (unchanged)
X-Intent-Token: {intent_token}            ← signed audit receipt (informational)
X-On-Behalf-Of: jane.smith                ← from the directive in 9h
X-CLIENT-TRANSACTION-ID: {clientTxnId}

{"jsonrpc":"2.0","id":1,"method":"tools/call",
 "params":{"name":"hris_get_employee","arguments":{"employeeId":"E12345"}}}`,
  itokD: `{ "typ": "intent+jwt", "alg": "RS256", "kid": "idsp-signing-key-2026" }
.
{ "iss": "https://idsp.example.com",
  "sub": "hr-onboard-agent-01",
  "aud": "HR Resources",
  "iat": 1711180800, "exp": 1711180860,
  "act": { "sub": "jane.smith" },
  "intent": "urn:iam:agent:intent:employee_lookup",
  "missionId": "mission-hr-4421",
  "missionType": "onboard_new_hire",
  "tool": "hris_get_employee",
  "skill": "hris.lookupEmployee",
  "constraints": { "maxRecordsReturned": 10, "fieldsExcluded": ["ssn","salary"] } }`,
  authzenA: `POST /access/v1/evaluation
{ "subject": { "type": "client", "id": "sec-compliance-agent-01" },
  "action": { "name": "urn:iam:agent:intent:asset_scan",
    "properties": { "resourceServerApp": "IT Infrastructure" } },
  "resource": { "type": "agent_tool", "id": "cmdb_query_assets" },
  "context": { "clientTxnId": "..." } }`,
  itokA: `{ "typ": "intent+jwt",
  "iss": "https://idsp.example.com",
  "sub": "sec-compliance-agent-01",
  "aud": "IT Infrastructure",
  "intent": "urn:iam:agent:intent:asset_scan",
  "tool": "cmdb_query_assets",
  "constraints": { "excludeEnv": "production-tier1", "maxAssetsPerScan": 500 },
  "iat": 1711180800, "exp": 1711180860 }`,
  act2: `{ "sub": "jane.smith", "azp": "billing-agent",
  "act": { "sub": "hr-onboarding-agent", "act": { "sub": "orchestrator-01" } },
  "delegation_depth": 2 }`,
  certx: `Subject: CN=hr-onboard-agent-01, O=ExampleCorp
Issuer: CN=IDSP Agent CA, O=ExampleCorp
Validity: 2026-03-23T10:00:00Z – 2026-03-23T10:10:00Z
Custom OID extensions (1.3.6.1.4.1.99999.3.1-9):
 1.3.6.1.4.1.99999.3.1 mission-id: mission-hr-4421
 1.3.6.1.4.1.99999.3.2 mission-type: onboard_new_hire
 1.3.6.1.4.1.99999.3.3 delegated-by: jane.smith
 1.3.6.1.4.1.99999.3.4 allowed-intents: employee_lookup,create_task,assign_training
 1.3.6.1.4.1.99999.3.5 trust-level: standard`
};
P.appr = `{ "name": "Refund approvals",
  "changeType": "AGENT_ACCESS",
  "entityType": "<resource server app id>",
  "toolName": "issue_refund",
  "operations": ["TOOL_CALL"],
  "approvers": [{ "type": "GROUP", "id": "<group id>" }],
  "minApprovals": 1,
  "deadlineMinutes": 60,
  "enabled": true,
  "priority": 100 }`;
P.e1005 = `{ "jsonrpc": "2.0", "id": 7,
  "error": { "code": 1005,
    "message": "AI Gateway: Approval required",
    "data": { "agentic_approval_id": "3f6b2a9e-5c1d-4e8a-9b7f-2d4c6e8a0b1c",
      "obligation": "urn:authzen:obligation:human_approval" } } }`;
P.retry = `{ "jsonrpc": "2.0", "id": 8, "method": "tools/call",
  "params": { "name": "issue_refund",
    "arguments": { "orderId": "A-1001", "amount": 150 },
    "_meta": { "agentic_approval_id": "3f6b2a9e-5c1d-4e8a-9b7f-2d4c6e8a0b1c" } } }`;
D.P = P;

/* ---------- Lifecycle: three phases + the 9a–9k pipeline ---------- */
D.PHASES = [
  { t: 'Configure', who: 'Tenant administrator (once)', ic: 'cog', d: 'Create AI Resource Servers, intents, tool bindings, agent apps, authorization policy, mission types, the authorization-surface matrix, AI Gateway group and routes — in the Admin Console or via /admin/v1. The Admin Service assembles them into the golden config.' },
  { t: 'Initiate', who: 'Orchestrator (per mission, Delegated)', ic: 'flag', d: 'Authenticate the agent, then create a mission with agentClientId, missionType and delegatedBy. AgentMinder computes allowedIntents = policy ∩ matrix[missionType], mints the mission credential (JWT or X.509) and returns it. Autonomous skips this phase.' },
  { t: 'Enforce', who: 'AI Gateway (per tool call)', ic: 'firewall', d: 'Authenticate the caller; validate the mission credential; resolve tool to intent; reject locally if the intent is outside allowedIntents; call the PDP; apply header-transform directives; forward with X-Intent-Token; emit OTel span, metrics and audit event.' }
];
D.PIPE = [
  ['9a', 'Resolve agent identity from the access token', 'Validate the JWT against the cached JWKS (or call introspection); read azp. Validate the DPoP proof when configured.', 'INVALID_TOKEN / DPOP_PROOF_INVALID'],
  ['9b', 'Resolve the tool binding from the local cache', 'Look up the tool in the index loaded at startup. Not found and protectedByDefault = true → deny; the PDP never runs.', 'TOOL_NOT_BOUND'],
  ['9c', 'Resolve the agent profile', 'Read cached agent-app properties: isAgentApp, agentIdentityMode, requireMissionContext, agentMaxDelegationDepth, agentRiskLevel.', ''],
  ['9d', 'Check mission requirement', 'requireMissionContext = true and no mission credential present → deny.', 'MISSION_CREDENTIAL_REQUIRED'],
  ['9e', 'Validate the mission token', 'Signature against AgentMinder JWKS; not expired; JWT sub equals access-token azp. Skipped on Autonomous.', 'MISSION_CREDENTIAL_INVALID / MISSION_EXPIRED / MISSION_SUBJECT_MISMATCH'],
  ['9f', 'Mission-scope pre-check', 'Is the resolved intent in the mission token\'s allowedIntents? A fast local check with no network call. Skipped on Autonomous.', 'INTENT_NOT_IN_MISSION_SCOPE'],
  ['9g', 'Call the PDP (AuthZEN evaluation)', 'POST /access/v1/evaluation. decision: false → deny with the PDP\'s reason. With mcpRequireMissionLiveness set and the mission not ACTIVE → deny.', 'POLICY_DENIED / MISSION_NOT_ACTIVE'],
  ['9h', 'Apply request-phase directives', 'Apply each header.request.* directive the PDP returned.', ''],
  ['9i', 'Forward to the backend', 'Authorization (unchanged) plus X-Intent-Token. The backend is not required to parse X-Intent-Token and may log it.', ''],
  ['9j', 'Apply response-phase directives', 'Apply each header.response.* directive. Constraints are recorded, not enforced on the response body in this release.', ''],
  ['9k', 'Return to the agent and observe', 'Emit the OTel span, increment aigateway.mcp.tool.allowed (or .denied), and write the structured audit event.', '']
];
D.DENY = [
  ['401', 'INVALID_TOKEN', '9a', 'Wrong aud, expired token, or JWKS not loaded.', 'Match McpResource.audience to the resource server\'s primary audience; check gateway JWKS fetch in logs.'],
  ['401', 'DPOP_PROOF_INVALID', '9a', 'htu / htm mismatch, stale iat, replayed jti, or missing nonce.', 'Regenerate the proof per request; if using the SDK, set dpop_enforcement: optional until proof generation ships.'],
  ['403', 'TOOL_NOT_BOUND', '9b', 'No tool binding for params.name and protectedByDefault = true.', 'Add the binding on the resource server\'s Intents & Tools tab; regenerate config.'],
  ['401', 'MISSION_CREDENTIAL_REQUIRED', '9d', 'requireMissionContext = ON but no X-Mission-Token.', 'Create a mission first, or set requireMissionContext = OFF for Autonomous.'],
  ['—', 'MISSION_CREDENTIAL_INVALID / MISSION_EXPIRED / MISSION_SUBJECT_MISMATCH', '9e', 'Bad signature, past exp, or token sub ≠ access-token azp.', 'Decode X-Mission-Token and compare agentClientId, exp, allowedIntents.'],
  ['403', 'INTENT_NOT_IN_MISSION_SCOPE', '9f', 'Matrix excludes the intent for this mission type. Local check; PDP never runs.', 'Check the cell on Auth Surface; create a mission of the correct type.'],
  ['403', 'MISSION_NOT_ACTIVE', '9g', 'Mission completed, revoked, or expired.', 'Create a new mission; check the Missions page for status.'],
  ['403', 'POLICY_DENIED', '9g', 'No grant rule matches, or an explicit deny matches.', 'Run Validate Against Policies with the same agent / intent / resource.'],
  ['400', 'invalid_grant DELEGATION_DEPTH_EXCEEDED', 'token endpoint', 'Token-exchange chain longer than the target agent\'s agentMaxDelegationDepth.', 'Raise the limit on the target agent or shorten the chain.'],
  ['409', 'mission create refused', 'mission API', 'The agent already has agent.mission.maxConcurrentPerAgent ACTIVE missions.', 'Complete or revoke missions, or review the tenant setting.'],
  ['200', 'JSON-RPC error 1005 — Approval required (4.2)', 'authorization → Approval Service', 'A policy flagged "Hold for human approval instead of refusing" denied the call and an Agent Tool Access approval policy matched. The gateway does not call the tool.', 'Approvers decide in the Self-Service or Admin Console; the agent repeats the identical call with agentic_approval_id in _meta.'],
  ['200', 'JSON-RPC error 1001 — guardrail_blocked (4.2)', 'Guardrail (MCP)', 'A guardrail in Prevent mode denied the tool call or its result.', 'Check the guardrail verdict. Start new guardrails in Monitor mode, which records would_block and never alters traffic.'],
  ['403', 'Guardrail deny on LLM traffic (4.2)', 'Guardrail (LLM)', 'A Prevent-mode guardrail denied a prompt or response. 403 is the default LLM deny status; the header X-AM-Guardrail-Action: blocked is set.', 'As above. The status is configurable from 400 to 499.'],
  ['429', 'Rate Limit budget exceeded (4.2)', 'route policy action', 'The request would exceed the tenant\'s request or token budget; it is not sent upstream.', 'Retry after the Retry-After header\'s seconds, or review the budget.']
];

/* ---------- Architecture ---------- */
D.ARCH = {
  agent: { t: 'AI agents', sub: 'Agent SDK + adapters', s: 'comps', d: 'Agents built with the Python Agent SDK, which manages agent identity, creates and renews missions, pools MCP sessions and invokes call_tool and call_http with credential injection. Framework adapters: LangChain, OpenAI, Anthropic, CrewAI, AutoGen and LlamaIndex.' },
  sidecar: { t: 'Sidecar', sub: 'any language', s: 'sidecar', d: 'The SDK run as a local credential-injecting proxy. It holds the orchestrator and agent credentials, manages the mission, and forwards each request to the gateway with Authorization, X-Mission-Token and X-CLIENT-TRANSACTION-ID injected. The agent talks to http://127.0.0.1:8181 with a local bearer token only.' },
  client: { t: 'Orchestrator', sub: 'creates missions', s: 'deleg', d: 'A control-plane relationship: the orchestrator creates missions for agents using its own token; it does not appear in the agent\'s act chain. The mission\'s delegatedBy records the originating identity.' },
  idp: { t: 'Your identity provider', sub: 'Okta · Entra · Ping', s: 'tdov', d: 'Federate human identity from your existing IdP — Okta, Microsoft Entra, Ping — via OIDC or SAML. AgentMinder governs the agent identity domain.' },
  ids: { t: 'OAuth / OIDC Service', sub: 'tokens · missions', s: 'comps', d: 'Issues agent access tokens for client_credentials, jwt-bearer and RFC 8693 token-exchange grants; builds the act claim chain and enforces agentMaxDelegationDepth; validates DPoP proofs (RFC 9449); publishes RFC 9728 protected-resource metadata; mints mission credentials (JWT and X.509).' },
  gw: { t: 'AI Gateway', sub: 'enforcement point (PEP)', s: 'comps', d: 'Terminates MCP (streamable HTTP, session management, hub aggregation with the __ namespace separator), authenticates callers (JWT, RFC 7662 introspection, DPoP, mTLS), validates mission credentials, resolves tool → intent from the cached binding index, calls the PDP, applies header-transform policy directives, forwards with X-Intent-Token, and emits OTel spans, metrics and audit events. Deployed embedded in the AgentMinder cluster or as an edge (standalone) gateway. New in 4.2: it routes LLM traffic through Virtual Models, enforces rate limits, sends traffic to guardrails, and holds tool calls for human approval.' },
  pdp: { t: 'Auth Manager (PDP)', sub: 'AuthZEN evaluation', s: 'comps', d: 'Evaluates AuthZEN authorization requests for tools/list and tools/call at /access/v1/evaluation. Reads intent and missionId from the request context, checks mission liveness when mcpRequireMissionLiveness is set, and returns permit or deny with scoping constraints, policy directives and a signed intent token. You can instead point the gateway\'s authorize action at OPA or Cedar.' },
  console: { t: 'Admin Service + Console', sub: 'golden config', s: 'comps', d: 'The Admin Service stores agent and resource-server applications, intents, tool bindings, mission types, the authorization-surface matrix, constraints, policies, gateway groups and routes, and assembles the golden config that gateways poll. The Admin Console is the single configuration surface. New in 4.2: AI providers, models, credentials, Virtual Models, guardrails, approval policies (the Approval Service), the Playground, and the AI Usage & Estimated Cost page.' },
  obs: { t: 'Observe stack', sub: 'OTel · JetStream', s: 'rn42', d: 'OTel Collector receives traces, metrics and logs and routes them to Prometheus, NATS JetStream or external backends. JetStream persists AUDIT_EVENTS; observe-ingestor consumes it. In 4.2 Observability opens on the Home page, with Agentic Summary, Conversations, Tokens and Alerts pages, and dashboards for tokens and estimated cost, model health, virtual-model routing, the HITL approval queue and AI guardrails.' },
  llm: { t: 'AI providers and models', sub: 'via Virtual Models (4.2)', s: 'vmprov', d: 'New in 4.2: the AI Gateway serves Anthropic, OpenAI, Azure OpenAI, Azure AI Foundry, AWS Bedrock, Google Vertex AI, Ollama and vLLM, and handles Chat Completions, Messages, Responses and Embeddings requests where the provider supports them. Callers reach a model through a Virtual Model; provider credentials stay on the gateway.' },
  guard: { t: 'Guardrail service', sub: 'Symantec DLP or webhook (4.2)', s: 'guard', d: 'New in 4.2: the gateway sends LLM prompts and responses, and MCP tool calls and results, to an external inspection service — a Symantec Data Loss Prevention detector or your own webhook. Monitor mode records the verdicts; Prevent mode blocks the traffic or masks the sensitive content.' },
  mcp: { t: 'MCP servers', sub: 'unchanged backends', s: 'how', d: 'The backend MCP server does not change: it receives the forwarded call plus an X-Intent-Token header it can log or ignore. One route can front several backends (hub aggregation).' },
  res: { t: 'Enterprise systems', sub: 'HR · IT · finance', s: 'tdov', d: 'What the tools act on. Broadcom\'s overview names HR, IT and finance systems as the systems agents chain calls across.' },
  k8s: { t: 'Kubernetes', sub: 'AKS · EKS · GKE · OpenShift · VKS', s: 'psm', d: 'AgentMinder runs on Kubernetes. Tested distributions: Azure Kubernetes Service, Amazon EKS, Google Kubernetes Engine, OpenShift Container Platform, and VKS (VCF with VMware vSphere Kubernetes Services). Helm 3.10 and above.' },
  vdef: { t: 'VMware vDefend', sub: 'agentic zero trust (announced)', s: 'e2e', plan: 1, d: 'Announced enhancements: discovery of agentic AI components (MCP servers, LLMs, datastores, tools) by monitoring traffic flows across VCF, shadow AI monitoring, and AI-generated IDPS signatures. Broadcom labels this as product direction with no delivery commitment.' },
  avi: { t: 'VMware Avi Load Balancer', sub: 'agentic threat defense (announced)', s: 'e2e', plan: 1, d: 'Announced enhancements: tool and agent misuse prevention, zero-day attack detection, and sensitive data protection for agentic AI workloads. Broadcom labels this as product direction with no delivery commitment.' },
  soar: { t: 'SIEM · SOAR', sub: 'yours, kept', s: 'tdov', d: 'Keep your SIEM by adding an exporter to the OTel Collector. Keep your SOAR: consume AUDIT_EVENTS and act through the Admin REST APIs.' }
};

/* ---------- Scenarios ----------
 node ids: user(orchestrator) agent sdk idp(OAuth/mission service) gw pdp hitl(admin / SOC) mcp res obs ; s: ok bad warn info ung */
D.SCEN = [
{ id: 'delegated', cat: 'Normal', t: 'Delegated tool call: the documented 9a–9k pipeline', roles: ['DevOps', 'AI / NVIDIA AI Enterprise'], agent: 'hr-onboard-agent-01', tool: 'hris_get_employee', user: 'jane.smith', dec: 'PERMIT', reason: 'policy:HRAgentIntents',
  sum: 'Broadcom\'s canonical flow. hr-onboard-agent-01, acting for jane.smith under an onboard_new_hire mission, calls hris_get_employee through the HR route.',
  steps: [
    { n: 'user', s: 'info', t: 'Orchestrator creates the mission', d: 'It calls the mission API with agentClientId, missionType and delegatedBy. AgentMinder computes allowedIntents = policy ∩ matrix[missionType] and returns the mission credential.' },
    { n: 'idp', s: 'ok', t: 'Access token for delegated work', d: 'The token endpoint runs jwt-bearer (ID Token) or RFC 8693 token-exchange and sets sub = user, azp = agent, with the act claim chain.' },
    { n: 'sdk', s: 'info', t: 'Inbound request', d: 'Access token plus mission token, with a client transaction ID.', p: P.req },
    { n: 'gw', s: 'ok', t: '9a — Resolve agent identity', d: 'Validate the JWT against the cached JWKS; read azp → hr-onboard-agent-01.' },
    { n: 'gw', s: 'ok', t: '9b — Resolve the tool binding', d: 'hris_get_employee is found in the tool index.', p: P.binding },
    { n: 'gw', s: 'ok', t: '9c–9e — Profile, mission requirement, mission token', d: 'requireMissionContext is true and a credential is present. Signature valid, not expired, JWT sub equals access-token azp.' },
    { n: 'gw', s: 'ok', t: '9f — Mission-scope pre-check', d: 'employee_lookup is in the mission token\'s allowedIntents. A fast local check with no network call.' },
    { n: 'pdp', s: 'ok', t: '9g — PDP evaluation (AuthZEN)', d: 'The PDP returns the decision, constraints, directives and the intent token.', p: P.authzen + '\n\nPDP response:\n' + P.pdp },
    { n: 'gw', s: 'ok', t: '9h — Request-phase directive', d: 'header.request.set adds X-On-Behalf-Of: jane.smith.' },
    { n: 'mcp', s: 'ok', t: '9i — Forward to the backend', d: 'The backend validates Authorization normally and may log X-Intent-Token.', p: P.fwd },
    { n: 'gw', s: 'warn', t: '9j — Response-phase directives', d: 'Header directives are applied. The constraints (maxRecordsReturned, fieldsExcluded) are recorded, not enforced on the response body in this release.' },
    { n: 'obs', s: 'ok', t: '9k — Return and observe', d: 'OTel span, aigateway.mcp.tool.allowed metric, and the structured audit event with identity, intent, mission, decision, constraint and directive fields.', p: 'Intent token (decoded):\n' + P.itokD }
  ],
  out: { s: 'ok', code: 'PERMIT · reason policy:HRAgentIntents', t: 'Authenticated, resolved to a business intent, authorized by policy, scoped to a mission, and recorded as a signed audit receipt — without changing the backend.' },
  does: ['Resolved the tool to an intent from a cached binding', 'Checked the frozen mission scope locally, then asked the PDP', 'Forwarded a signed intent token naming the agent, the user, the mission and the constraints'],
  doesnt: ['Enforce fieldsExcluded or maxRecordsReturned on the response body (roadmap)', 'Require any change to the backend MCP server'],
  take: 'Every other scenario is this pipeline with one thing changed. Have learners name the sub-step that would catch each failure.', src: ['reqflow', 'itoken', 'how'] },

{ id: 'autonomous', cat: 'Normal', t: 'Autonomous agent, policy-only', roles: ['Compute', 'DevOps'], agent: 'sec-compliance-agent-01', tool: 'cmdb_query_assets', user: '—', dec: 'PERMIT', reason: 'policy grant',
  sum: 'sec-compliance-agent-01 has agentIdentityMode = AUTONOMOUS and requireMissionContext = false. It calls cmdb_query_assets with an access token and no mission credential.',
  steps: [
    { n: 'idp', s: 'ok', t: 'client_credentials grant', d: 'The agent authenticates as itself: sub = azp = agent, no act claim.' },
    { n: 'sdk', s: 'info', t: 'Request with no X-Mission-Token', d: 'Access token only — the policy-only credential tier.' },
    { n: 'gw', s: 'ok', t: '9a–9c — Identity, binding, profile', d: 'cmdb_query_assets resolves to urn:iam:agent:intent:asset_scan on the IT Infrastructure resource server.' },
    { n: 'gw', s: 'info', t: '9d — Allowed without a mission', d: 'No mission credential present; requireMissionContext = false → allowed. (If the flag were true this would deny MISSION_CREDENTIAL_REQUIRED.)' },
    { n: 'gw', s: 'info', t: '9e and 9f — Skipped', d: 'No mission credential to validate and no allowedIntents to pre-check against. Every call reaches the PDP.' },
    { n: 'pdp', s: 'ok', t: '9g — PDP evaluation', d: 'The AuthZEN request carries no action.properties.intent map.', p: P.authzenA },
    { n: 'mcp', s: 'ok', t: '9h–9i — Forward', d: 'Identical to the delegated flow.' },
    { n: 'obs', s: 'ok', t: '9k — Intent token without act or missionId', d: 'The audit event likewise omits those fields.', p: 'Intent token (decoded):\n' + P.itokA }
  ],
  out: { s: 'ok', code: 'PERMIT (policy-only)', t: 'Per-call PDP authorization and an intent-token receipt, with no mission boundary.' },
  does: ['Authorize every call against policy', 'Produce an intent token at this tier too'],
  doesnt: ['Narrow by business process — the agent can call any policy-granted intent at any time', 'Offer mission-level revocation — the only revocation primitive is disabling the agent application'],
  take: 'Broadcom: Autonomous suits single-purpose agents such as compliance scanners and monitoring bots. Any agent acting for a user needs Delegated.', src: ['auton', 'twopaths', 'tiers'] },

{ id: 'discover', cat: 'Governance', t: 'tools/list is filtered before the LLM sees it', roles: ['DevOps', 'Containers'], agent: 'hr-onboard-agent-01', tool: 'tools/list', user: 'jane.smith', dec: 'PERMIT', reason: 'filtered list',
  sum: 'Can the LLM even see a destructive tool? The gateway treats tools/list as an authorized operation and strips every tool whose bound intent is not allowed.',
  steps: [
    { n: 'agent', s: 'info', t: 'Agent sends tools/list', d: 'Through the route, with its bearer and mission credential.' },
    { n: 'gw', s: 'ok', t: 'Authenticate and validate the mission credential', d: 'Same as tools/call sub-steps 9a and 9d–9e.' },
    { n: 'gw', s: 'ok', t: 'Determine the allowed-intent set', d: 'A mission credential is present, so allowedIntents comes from it. Without one, the gateway asks the PDP with action.name = "tools/list".' },
    { n: 'mcp', s: 'info', t: 'Aggregate backend tool lists', d: 'Hub aggregation: tool names are prefixed with the backend\'s namespace using a double underscore.', p: 'hr__hris_get_employee\nit__cmdb_query_assets' },
    { n: 'gw', s: 'ok', t: 'Filter', d: 'mcp-tool-filter removes each tool whose intent is not in the allowed set. Tools with isPublic = true always pass.' },
    { n: 'agent', s: 'ok', t: 'The LLM receives only the surviving tools', d: 'hris_terminate_employee is absent when it is unbound, when policy denies its intent, or when the mission\'s matrix row excludes it.' }
  ],
  out: { s: 'ok', code: 'FILTERED LIST', t: '"A tool the agent is not authorized for does not appear in the list the LLM receives."' },
  does: ['Authorize and filter discovery per agent and per mission', 'Aggregate several MCP servers behind one route'],
  doesnt: ['Filter resources/* or prompts/* — they are aggregated and forwarded; mcp-tool-filter does not filter these', 'Rely on hiding alone — call-time sub-steps 9b / 9f / 9g still deny the call'],
  take: 'Broadcom calls list filtering "defense in depth, not the primary control". Never set isPublic on a destructive tool\'s binding.', src: ['disc', 'mcp'] },

{ id: 'inject', cat: 'Attack', t: 'Jailbroken agent calls a destructive tool', roles: ['Compute', 'AI / NVIDIA AI Enterprise'], agent: 'hr-onboard-agent-01', tool: 'hris_terminate_employee', user: 'jane.smith', dec: 'DENY', reason: 'INTENT_NOT_IN_MISSION_SCOPE',
  sum: 'A prompt injection drives the agent to call hris_terminate_employee during an onboard_new_hire mission. The tool is bound to terminate_employee, which the mission\'s matrix row excludes.',
  steps: [
    { n: 'agent', s: 'warn', t: 'The model is manipulated', d: 'AgentMinder does not inspect the prompt. It "catches the tool call a jailbreak produces, not the prompt that produced it."' },
    { n: 'sdk', s: 'info', t: 'tools/call hris_terminate_employee', d: 'The LLM learned the tool name out of band; it was not in its filtered list.' },
    { n: 'gw', s: 'ok', t: '9a–9e pass', d: 'The agent really is hr-onboard-agent-01 and its mission token is valid. Identity alone cannot stop this.' },
    { n: 'gw', s: 'bad', t: '9f — Intent not in mission scope', d: 'terminate_employee is not in the mission token\'s allowedIntents. The PDP never runs — a fast local check with no network call.', p: '403 INTENT_NOT_IN_MISSION_SCOPE' },
    { n: 'mcp', s: 'ung', t: 'Backend never contacted', d: 'The call is denied at the gateway.' },
    { n: 'obs', s: 'bad', t: 'Denied call observed', d: 'aigateway.mcp.tool.denied is incremented and the audit event records the reason.' }
  ],
  out: { s: 'bad', code: '403 INTENT_NOT_IN_MISSION_SCOPE', t: 'The call-time pipeline is what guarantees the tool call cannot succeed.' },
  does: ['Deny the out-of-scope tool call locally, before the PDP', 'Record which intent the agent wanted'],
  doesnt: ['Inspect or block the injected prompt — pair with an LLM provider safety system or prompt-firewall partner', 'Stop a manipulated agent from calling a tool that is inside its mission scope'],
  take: 'Documented signal: a sudden deny-rate spike from one agent likely means prompt injection or jailbreak driving it to probe out-of-scope tools.', src: ['notdo', 'disc', 'reqflow', 'signals'] },

{ id: 'unbound', cat: 'Failure', t: 'New tool on the MCP server has no binding', roles: ['DevOps', 'Containers'], agent: 'hr-onboard-agent-01', tool: 'hris_terminate_employee', user: 'jane.smith', dec: 'DENY', reason: 'TOOL_NOT_BOUND',
  sum: 'A backend deploy adds or renames a tool. Nobody has bound it to an intent, and the route has protectedByDefault = true.',
  steps: [
    { n: 'mcp', s: 'warn', t: 'The MCP server adds or renames a tool', d: 'Bindings were not updated.' },
    { n: 'gw', s: 'ok', t: 'Discovery strips it', d: 'Tool not bound to any intent and protectedByDefault = true: unbound tools are stripped from tools/list.' },
    { n: 'sdk', s: 'info', t: 'The tool is called anyway', d: 'tools/call with the unbound tool name.' },
    { n: 'gw', s: 'bad', t: '9b — No binding', d: 'Not found and protectedByDefault = true → deny. The PDP never runs.', p: '403 TOOL_NOT_BOUND' },
    { n: 'obs', s: 'bad', t: 'Signal: TOOL_NOT_BOUND bursts after a backend deploy', d: 'Documented response: re-run MCP Discovery; bind new tools; regenerate config.' }
  ],
  out: { s: 'bad', code: '403 TOOL_NOT_BOUND', t: 'New tools stay unreachable until someone binds them to an intent.' },
  does: ['Deny calls to unbound tools when protectedByDefault is on'], doesnt: ['Bind tools automatically — an administrator adds the binding on the Intents & Tools tab'],
  take: 'Broadcom lists protectedByDefault = true as the secure-by-default configuration and as a Protect-phase deliverable.', src: ['reqflow', 'trouble', 'signals', 'disc'] },

{ id: 'nomission', cat: 'Failure', t: 'Mission credential missing', roles: ['DevOps'], agent: 'hr-onboard-agent-01', tool: 'hris_get_employee', user: '—', dec: 'DENY', reason: 'MISSION_CREDENTIAL_REQUIRED',
  sum: 'A client calls the HR route with a valid access token but no X-Mission-Token, for an agent whose requireMissionContext is ON.',
  steps: [
    { n: 'sdk', s: 'warn', t: 'Request without X-Mission-Token', d: 'Only Authorization: Bearer is sent.' },
    { n: 'gw', s: 'ok', t: '9a–9c pass', d: 'Identity, binding and agent profile resolve.' },
    { n: 'gw', s: 'bad', t: '9d — Mission requirement', d: 'requireMissionContext = true and no mission credential present → deny.', p: '401 MISSION_CREDENTIAL_REQUIRED' },
    { n: 'obs', s: 'info', t: 'Fix', d: 'Create a mission first, or set requireMissionContext = OFF for Autonomous.' }
  ],
  out: { s: 'bad', code: '401 MISSION_CREDENTIAL_REQUIRED', t: 'A delegated agent cannot call tools outside a mission.' },
  does: ['Refuse a missionless call when the agent requires mission context'], doesnt: ['Create a mission for the caller — the orchestrator owns the mission lifecycle'],
  take: 'Documented mistake to avoid: requireMissionContext = OFF on a delegated agent means no mission boundary and delegatedBy is never recorded.', src: ['reqflow', 'trouble'] },

{ id: 'revoke', cat: 'Governance', t: 'Containment: revoke a running mission', roles: ['DR', 'Backup'], agent: 'hr-onboard-agent-01', tool: 'hris_get_employee', user: 'jane.smith', dec: 'DENY', reason: 'MISSION_NOT_ACTIVE',
  sum: 'jane.smith is deactivated while missions created on her behalf are still running. The documented runbook: revoke those missions.',
  steps: [
    { n: 'agent', s: 'ok', t: 'Calls succeed under the mission', d: 'The mission row is ACTIVE.' },
    { n: 'hitl', s: 'warn', t: 'Signal: calls continue after a user is deactivated', d: 'Missions created on the user\'s behalf were not revoked on deactivation.' },
    { n: 'hitl', s: 'ok', t: 'Revoke the mission', d: 'An administrator, or a SOAR playbook through the Admin REST APIs, ends the mission.', p: 'PATCH /auth/v1/AgentMission/{id}\n{"status":"REVOKED"}' },
    { n: 'sdk', s: 'info', t: 'The agent sends its next call', d: 'It still holds the mission token.' },
    { n: 'pdp', s: 'bad', t: '9g — Liveness check fails', d: 'With mcpRequireMissionLiveness set and the mission row not ACTIVE, the next tool call presenting that credential is denied.', p: '403 MISSION_NOT_ACTIVE' },
    { n: 'obs', s: 'bad', t: 'Recorded', d: 'The audit trail shows the delegatedBy user and the denial.' }
  ],
  out: { s: 'bad', code: '403 MISSION_NOT_ACTIVE', t: 'Revocation propagates on the next tool call. You revoke the mission without revoking the agent.' },
  does: ['Honor completion or revocation on the next call, when mission liveness is enabled on the resource server'],
  doesnt: ['Revoke missions automatically when a user is deactivated — add the cascade to the user-deactivation runbook', 'Apply to Autonomous agents without missions — there the only primitive is disabling the agent app'],
  take: 'Control-phase deliverable: mcpRequireMissionLiveness = true on the AI Resource Server "so revocation propagates on the next call".', src: ['mlife', 'signals', 'journey', 'trouble'] },

{ id: 'expired', cat: 'Failure', t: 'Mission token past its expiry', roles: ['Backup', 'DR'], agent: 'hr-onboard-agent-01', tool: 'hris_get_employee', user: 'jane.smith', dec: 'DENY', reason: 'MISSION_EXPIRED',
  sum: 'Work runs longer than the mission\'s lifetime and the client presents a mission token whose exp has passed.',
  steps: [
    { n: 'idp', s: 'info', t: 'Mission lifetime is capped', d: 'agent.mission.maxDurationSeconds caps expiresAt on create and renew. The agent\'s risk level determines mission credential lifetime; Critical means short-lived mission credentials.' },
    { n: 'sdk', s: 'warn', t: 'A call arrives with an expired mission token', d: 'The client did not renew.' },
    { n: 'gw', s: 'bad', t: '9e — Mission token validation', d: 'Not expired is one of the checks; past exp fails.', p: 'MISSION_EXPIRED' },
    { n: 'hitl', s: 'info', t: 'Cleanup', d: 'The scheduled cleanup job moves missions whose expiresAt has passed to EXPIRED and emits idsp.admin.mission.expired.' },
    { n: 'sdk', s: 'ok', t: 'Fix: renew', d: 'The renew API extends expiresAt and issues a fresh credential. The SDK auto-renews at a configurable percentage of remaining lifetime when mission.auto_renew = true.', p: 'POST /auth/v1/AgentMission/{id}/renew' }
  ],
  out: { s: 'warn', code: 'MISSION_EXPIRED (9e)', t: 'Time limits are enforced at the gateway; renewal is the orchestrator\'s or SDK\'s job.' },
  does: ['Reject an expired mission credential before the PDP is called'], doesnt: ['Extend a mission on its own — renewal is an explicit API call or SDK auto-renew'],
  take: 'Once the mission row itself is EXPIRED, the troubleshooting table lists 403 MISSION_NOT_ACTIVE: "Mission completed, revoked, or expired."', src: ['reqflow', 'mlife', 'agentapps', 'trouble'] },

{ id: 'subject', cat: 'Attack', t: 'Mission token presented by a different agent', roles: ['DevOps'], agent: 'another agent', tool: 'hris_get_employee', user: '—', dec: 'DENY', reason: 'MISSION_SUBJECT_MISMATCH',
  sum: 'A mission token issued to hr-onboard-agent-01 is presented together with a different agent\'s access token.',
  steps: [
    { n: 'sdk', s: 'bad', t: 'Mismatched credentials', d: 'The access token\'s azp names one agent; the mission token was issued to another.' },
    { n: 'gw', s: 'ok', t: '9a–9d pass', d: 'The access token itself is valid.' },
    { n: 'gw', s: 'bad', t: '9e — Subject check', d: 'JWT sub must equal access-token azp. This "prevents cross-agent token reuse".', p: 'MISSION_SUBJECT_MISMATCH' },
    { n: 'obs', s: 'bad', t: 'Security signal', d: 'Documented response: investigate the calling azp; rotate the offending agent\'s credential; consider moving to the mission-certificate tier.' }
  ],
  out: { s: 'bad', code: 'MISSION_SUBJECT_MISMATCH (9e)', t: 'A mission token is only usable by the agent it was issued to.' },
  does: ['Bind the mission token to the calling agent through the sub = azp check'],
  doesnt: ['Make a JWT mission token channel-bound — it is a bearer credential; the X.509 mission certificate is the channel-bound tier'],
  take: 'The mission-certificate tier keeps the private key in the agent runtime, so the credential "cannot be stolen and replayed on another connection".', src: ['reqflow', 'signals', 'tiers'] },

{ id: 'token', cat: 'Attack', t: 'Access token used against the wrong resource server', roles: ['Compute', 'Storage'], agent: '(token for another audience)', tool: 'hris_get_employee', user: '—', dec: 'DENY', reason: 'INVALID_TOKEN',
  sum: 'A token issued for one resource server\'s audience is sent to a route that fronts another.',
  steps: [
    { n: 'sdk', s: 'bad', t: 'Token with the wrong aud', d: 'Tokens are audience-restricted to a single resource server.' },
    { n: 'gw', s: 'bad', t: '9a — Token validation fails', d: 'Bearer failed validation. Documented causes: wrong aud, expired token, or JWKS not loaded.', p: '401 INVALID_TOKEN' },
    { n: 'obs', s: 'info', t: 'Diagnose', d: 'If the stage is Authenticate, decode the bearer and compare aud, iss, exp, cnf.jkt.' }
  ],
  out: { s: 'bad', code: '401 INVALID_TOKEN', t: 'Broadcom\'s Zero Trust mapping: "an agent authorized for one resource server cannot use that token against another."' },
  does: ['Reject a bearer whose audience does not match the resource server'], doesnt: ['Run any later pipeline step — the call stops at 9a'],
  take: 'Fix from the troubleshooting table: match McpResource.audience to the resource server\'s primary audience.', src: ['comp', 'trouble', 'reqflow'] },

{ id: 'dpop', cat: 'Attack', t: 'Stolen bearer without the DPoP key', roles: ['DevOps', 'Compute'], agent: 'hr-onboard-agent-01', tool: 'hris_get_employee', user: '—', dec: 'DENY', reason: 'DPOP_PROOF_INVALID',
  sum: 'The route requires DPoP (RFC 9449). A caller replays a captured access token without a valid proof.',
  steps: [
    { n: 'idp', s: 'info', t: 'Token bound to a key', d: 'With oauthRequireDpop set, the token endpoint binds cnf.jkt to the client\'s key pair.' },
    { n: 'sdk', s: 'bad', t: 'Call with a mismatched or replayed proof', d: 'The caller does not hold the private key.' },
    { n: 'gw', s: 'bad', t: '9a — Full RFC 9449 check', d: 'Proof signature, htm and htu match, iat freshness, jti replay cache, server nonce when required, and thumbprint equals cnf.jkt.', p: '401 with WWW-Authenticate: DPoP error="invalid_dpop_proof"\nTroubleshooting table: 401 DPOP_PROOF_INVALID' },
    { n: 'obs', s: 'info', t: 'Rollout caveat', d: 'The Python SDK accepts dpop=True but does not yet generate proofs; set dpop_enforcement: optional on routes that SDK-based agents call.' }
  ],
  out: { s: 'bad', code: '401 DPOP_PROOF_INVALID', t: '"A stolen token is useless without the private key."' },
  does: ['Validate sender-constrained tokens end to end on the server side'], doesnt: ['Generate DPoP proofs in the Python SDK in this release'],
  take: 'Enable order matters: set oauthRequireDpop on the agent application first, update the agent, and only then require DPoP on the resource server.', src: ['dpop', 'trouble'] },

{ id: 'depth', cat: 'Attack', t: 'Delegation chain deeper than the limit', roles: ['DevOps', 'AI / NVIDIA AI Enterprise'], agent: 'billing-agent', tool: '(token exchange)', user: 'jane.smith', dec: 'DENY', reason: 'DELEGATION_DEPTH_EXCEEDED',
  sum: 'Broadcom\'s example chain: jane.smith is the originating user, orchestrator-01 created the first hop, hr-onboarding-agent sub-delegated, and billing-agent holds the current token.',
  steps: [
    { n: 'user', s: 'info', t: 'User-rooted delegation', d: 'In user-rooted delegation, each hop acts as the same user with narrowed scope.' },
    { n: 'idp', s: 'ok', t: 'The act chain records each actor', d: 'The current actor sits in azp; act lists prior actors from most recent to original.', p: P.act2 },
    { n: 'sdk', s: 'warn', t: 'A further token-exchange request', d: 'The exchange would push delegation_depth past the requesting agent\'s agentMaxDelegationDepth.' },
    { n: 'idp', s: 'bad', t: 'Rejected at the token endpoint', d: 'TokenExchangeService.validateDelegationDepth rejects the request. The check runs server-side at the token endpoint, not at the gateway.', p: '400 invalid_grant\nreason DELEGATION_DEPTH_EXCEEDED' }
  ],
  out: { s: 'bad', code: '400 invalid_grant · DELEGATION_DEPTH_EXCEEDED', t: 'No token is issued, so no tool call is made.' },
  does: ['Cap delegation chains per agent', 'Keep every actor visible in the act chain'],
  doesnt: ['Put the orchestrator in the act chain — orchestration is a control-plane relationship'],
  take: 'Agents with DELEGATED_ONLY or HYBRID identity mode must set agentMaxDelegationDepth to at least 1; the Admin Console enforces this on save.', src: ['deleg', 'trouble'] },

{ id: 'tighten', cat: 'Governance', t: 'Policy edited while a mission is active', roles: ['DevOps', 'DR'], agent: 'hr-onboard-agent-01', tool: 'hris_get_employee', user: 'jane.smith', dec: 'DENY', reason: 'POLICY_DENIED',
  sum: 'allowedIntents is computed once at mission creation and frozen into the credential. What happens when an administrator edits policy mid-mission?',
  steps: [
    { n: 'idp', s: 'info', t: 'Mission created with a frozen allowedIntents', d: 'Editing the policy or the matrix afterward does not recompute it for active missions; new missions pick up the change immediately.' },
    { n: 'hitl', s: 'warn', t: 'Suppose an admin adds an explicit deny for employee_lookup', d: 'Explicit denies win over grants.' },
    { n: 'gw', s: 'ok', t: '9f still passes', d: 'The local pre-check tests the call against the frozen allowedIntents.' },
    { n: 'pdp', s: 'bad', t: '9g — The PDP evaluates the current policy', d: 'A newly added explicit deny rule does take effect on the next call from an active mission.', p: '403 POLICY_DENIED' },
    { n: 'hitl', s: 'info', t: 'The reverse does not work', d: 'A newly granted intent does not widen an active mission. To widen, revoke it and have the orchestrator create a new one.' }
  ],
  out: { s: 'bad', code: '403 POLICY_DENIED', t: '"You can tighten mid-mission (add a deny); you cannot loosen mid-mission (add a grant)."' },
  does: ['Apply new explicit denies on the next call', 'Keep the mission\'s scope predictable for its lifetime'],
  doesnt: ['Recompute allowedIntents for active missions'],
  take: 'Design rationale from Broadcom: allowedIntents is a contract — no mid-task surprise denials, and a deterministic audit trail.', src: ['mlife', 'faq', 'policies'] },

{ id: 'constraints', cat: 'Boundary', t: 'Constraints are recorded, not enforced on the response', roles: ['Storage', 'AI / NVIDIA AI Enterprise'], agent: 'hr-onboard-agent-01', tool: 'hris_get_employee', user: 'jane.smith', dec: 'PERMIT', reason: 'policy:HRAgentIntents',
  sum: 'The policy grant carries maxRecordsReturned: 10 and fieldsExcluded: ssn,salary. What does the gateway do with them in 4.1?',
  steps: [
    { n: 'pdp', s: 'ok', t: 'The PDP returns constraints and directives', d: 'Constraints come back in the response and are embedded in the intent token.', p: P.pdp },
    { n: 'gw', s: 'ok', t: 'Header directives are applied', d: 'header.request.* and header.response.* handlers ship today.' },
    { n: 'mcp', s: 'info', t: 'The backend receives the intent token', d: 'A backend that wants enforced field stripping or row limits today must apply them itself from the intent-token constraints claim.' },
    { n: 'gw', s: 'warn', t: 'The response body passes through', d: 'Gateway-side enforcement on the response body (stripping fields, truncating result sets) is not in this release.' },
    { n: 'obs', s: 'ok', t: 'Constraints are audited', d: 'They are recorded in the intent token and the audit event.' }
  ],
  out: { s: 'warn', code: 'PERMIT · constraints audited, not enforced', t: '"Treat constraints as audited obligations rather than enforced limits."' },
  does: ['Attach, sign and audit the constraints on every permit', 'Apply header-transform directives'],
  doesnt: ['Mask, redact or truncate the JSON body — body.request.* / body.response.* are reserved namespaces on the roadmap'],
  take: 'Documented mistake: "Assuming the gateway enforces constraints today" — promising blast-radius limiting that is not yet enforced.', src: ['policies', 'itoken', 'directives', 'trouble'] },

{ id: 'public', cat: 'Governance', t: 'Unauthenticated discovery returns only public tools', roles: ['DevOps'], agent: '(no bearer)', tool: 'tools/list', user: '—', dec: 'PERMIT', reason: 'isPublic tools only',
  sum: 'Two flags on the AI resource-server application control unauthenticated visibility.',
  steps: [
    { n: 'sdk', s: 'info', t: 'tools/list without a bearer', d: 'mcpDiscoverRequireAccessToken is false.' },
    { n: 'gw', s: 'ok', t: 'Only public tools are returned', d: 'tools/list succeeds without a bearer and returns only tools whose binding sets isPublic = true. The rest of the discovery pipeline is skipped.' },
    { n: 'sdk', s: 'info', t: 'tools/call', d: 'mcpRequireAccessToken is true.' },
    { n: 'gw', s: 'warn', t: 'A bearer is always required to call', d: 'When mcpRequireAccessToken is true, tools/call always requires a bearer regardless of the discovery flag.' },
    { n: 'gw', s: 'info', t: 'Protected-resource metadata', d: 'The gateway serves RFC 9728 metadata at /.well-known/oauth-protected-resource per route, so a generic MCP client can discover the authorization server, required scopes and DPoP requirement.' }
  ],
  out: { s: 'ok', code: 'PUBLIC TOOLS ONLY', t: 'Discovery and invocation are controlled by separate flags.' },
  does: ['Separate discovery visibility from invocation authentication'], doesnt: ['Make a public tool safe to expose — "Never set isPublic on a destructive tool\'s binding"'],
  take: 'isPublic bypasses the filter for discovery only.', src: ['mcp', 'disc'] },

{ id: 'spike', cat: 'Attack', t: 'Deny-rate spike from one agent', roles: ['DevOps', 'Backup'], agent: 'hr-onboard-agent-01', tool: '(out-of-scope tools)', user: 'jane.smith', dec: 'DENY', reason: 'deny-rate spike',
  sum: 'One agent\'s deny rate jumps from baseline to many-fold. Broadcom\'s Security Signals page gives the likely cause and the response.',
  steps: [
    { n: 'agent', s: 'bad', t: 'The agent probes out-of-scope tools', d: 'Likely cause: prompt injection or jailbreak driving the agent to probe out-of-scope tools.' },
    { n: 'gw', s: 'bad', t: 'Calls are denied', d: 'Each denial increments aigateway.mcp.tool.denied and writes an audit event with the reason.' },
    { n: 'obs', s: 'bad', t: 'The pattern shows in Observe', d: 'The security signal is a denial spike for one agent. In 4.2, the Home page lists issues that need review, and the Agent Deep Dive dashboard keeps its name.' },
    { n: 'hitl', s: 'ok', t: 'Respond', d: 'Revoke active missions for that agent; review the prompts in the trace; tighten the policy deny list.' },
    { n: 'pdp', s: 'bad', t: 'Further calls fail', d: 'With mission liveness enabled, calls under the revoked missions are denied MISSION_NOT_ACTIVE.' }
  ],
  out: { s: 'bad', code: 'CONTAINED BY REVOCATION', t: 'Each signal is a pattern in the console, not a single event; investigate by joining on clientTxnId and missionId.' },
  does: ['Record every permit and deny with full decision context', 'Offer mission revocation as containment'],
  doesnt: ['Remediate automatically — automated remediation playbooks are roadmap; use your SOAR with the Admin REST APIs', 'Feed dynamic risk into the per-call decision — also roadmap'],
  take: 'Govern-phase deliverable: an anomaly event triggers a SOAR playbook that calls the mission API to revoke.', src: ['signals', 'rn42', 'comp', 'journey'] },

{ id: 'concurrent', cat: 'Failure', t: 'Too many concurrent missions', roles: ['DevOps'], agent: 'hr-onboard-agent-01', tool: '(mission create)', user: 'jane.smith', dec: 'DENY', reason: '409 on mission create',
  sum: 'The orchestrator asks for another mission while the agent already has the tenant maximum of ACTIVE missions.',
  steps: [
    { n: 'user', s: 'info', t: 'Orchestrator requests a mission', d: 'With its own bearer token.' },
    { n: 'idp', s: 'info', t: 'AgentMinder validates the request', d: 'That the agent exists, that the mission type is in the agent\'s mission-type list, and that tenant governance limits allow another mission.' },
    { n: 'idp', s: 'bad', t: 'Tenant limit reached', d: 'agent.mission.maxConcurrentPerAgent: create returns 409 when the agent already has this many ACTIVE missions.', p: '409' }
  ],
  out: { s: 'bad', code: '409 (mission create)', t: 'No mission, so no credential — and a mission-requiring agent cannot call tools.' },
  does: ['Enforce tenant governance limits at mission creation'], doesnt: ['Queue the request'],
  take: 'Have the orchestrator complete missions when work finishes: PATCH the mission with status COMPLETED.', src: ['mlife', 'trouble'] },

{ id: 'cert', cat: 'Normal', t: 'Mission certificate over mTLS', roles: ['Compute', 'DR'], agent: 'hr-onboard-agent-01', tool: 'hris_get_employee', user: 'jane.smith', dec: 'PERMIT', reason: 'policy:HRAgentIntents',
  sum: 'The highest credential tier: agentMissionCredentialType = X509. Mission context lives in the TLS client certificate instead of a header.',
  steps: [
    { n: 'idp', s: 'ok', t: 'Mission creation returns a certificate and key', d: 'An X.509 certificate and private key instead of a JWT.', p: P.certx },
    { n: 'sdk', s: 'info', t: 'Request with no X-Mission-Token', d: 'The private key never leaves the agent runtime.' },
    { n: 'gw', s: 'ok', t: 'Certificate validated before 9a', d: 'An untrusted issuer or expired notAfter fails before any application logic. Denial catalogue: "TLS handshake refused".' },
    { n: 'gw', s: 'ok', t: '9e — Read mission context from OID extensions', d: 'mission-id, mission-type, delegated-by, allowed-intents. Verify certificate CN equals access-token azp.' },
    { n: 'pdp', s: 'ok', t: '9f–9k — Identical', d: 'allowedIntents and the AuthZEN intent map come from the certificate extensions instead of the JWT claims.' }
  ],
  out: { s: 'ok', code: 'PERMIT (channel-bound)', t: 'Replay is "not possible without the private key".' },
  does: ['Bind the mission credential to one TLS session', 'Validate at the TLS layer, before any HTTP processing'],
  doesnt: ['Work without prerequisites — tenant missionCertCaId must be set and mTLS terminated at the gateway'],
  take: 'Broadcom positions this tier for high-security or regulated environments and multi-agent delegation chains.', src: ['cert', 'tiers'] },

{ id: 'hitl', cat: 'Governance', t: 'Human approval before a sensitive tool call (new in 4.2)', roles: ['DR', 'Compute', 'DevOps'], agent: 'agent (Broadcom example)', tool: 'issue_refund', user: '—', dec: 'HELD → APPROVED', reason: 'JSON-RPC 1005, then approved and CONSUMED',
  sum: 'Broadcom\'s own example: refunds need a person\'s approval. An agent calls issue_refund through the AI Gateway. Until 4.1 this was roadmap; 4.2 ships it as Human Approval Policies.',
  steps: [
    { n: 'hitl', s: 'info', t: 'Configure: two objects', d: 'An authorization policy on the AI resource server flagged "Hold for human approval instead of refusing", and an Agent Tool Access approval policy naming the same resource server, the exact tool, approvers, minimum approvals and a deadline. The resource server must have Enforce Authorization on.', p: 'POST /<tenant>/admin/v1/ApprovalPolicies\n\n' + P.appr },
    { n: 'sdk', s: 'info', t: 'The agent calls the tool', d: 'tools/call issue_refund with orderId A-1001 and amount 150, through the AI Gateway.' },
    { n: 'pdp', s: 'warn', t: 'The flagged policy denies — so the call is held', d: 'AgentMinder finds the enabled approval policy for this resource server and tool and files an approval request (PENDING). If an identical request is already pending, that one is reused.' },
    { n: 'gw', s: 'warn', t: 'Gateway answers: JSON-RPC error 1005', d: 'HTTP 200 with error code 1005 and the approval request ID. The gateway does not call the tool. "Nothing is queued: the held call ends, and nothing runs later on its own."', p: P.e1005 },
    { n: 'hitl', s: 'ok', t: 'Approvers decide', d: 'AgentMinder notifies the approvers (email or SMS notifications can be configured). They approve or reject in the Self-Service Console or the Admin Console. One rejection ends the request; past the deadline it escalates or expires.' },
    { n: 'sdk', s: 'info', t: 'The agent repeats the identical call', d: 'Same tool and arguments, with the approval request ID in _meta. Repeating is also how the agent checks status: while PENDING it gets 1005 again.', p: P.retry },
    { n: 'pdp', s: 'ok', t: 'The flagged deny is set aside for this one call', d: 'Every other policy is evaluated as usual. The approval "does not grant the agent any access it lacks".' },
    { n: 'mcp', s: 'ok', t: 'The tool runs; the request becomes CONSUMED', d: 'An approval is used once. Status history: PENDING → APPROVED → CONSUMED.' },
    { n: 'obs', s: 'ok', t: 'Visible in Observe', d: '4.2 adds a HITL Approval Queue dashboard; the Admin Console Dashboard shows approvals waiting for a decision and flags those past their deadline.' }
  ],
  out: { s: 'ok', code: 'HELD (1005) → APPROVED → CONSUMED', t: 'A person decided before the refund ran. The agent had to call again; AgentMinder did not run the call for it.' },
  does: ['Hold an MCP tools/call until named approvers agree, with minimum approvals, escalation and a deadline', 'Bind the approval to the exact tool and arguments, for one use', 'Record the request and its decision'],
  doesnt: ['Queue the call and run it later — the agent must repeat it', 'Hold any MCP method other than tools/call (tools/list is never held)', 'Grant access the agent does not otherwise have'],
  take: 'Contrast with 4.1, where Broadcom listed a native approval queue as roadmap and pointed to an ITSM workflow. Note: Broadcom\'s 4.2 compliance-mapping page still carries the old roadmap wording; the 4.2 release notes and feature pages are newer.', src: ['hitl42', 'approval', 'rn42', 'apptrouble'] },

{ id: 'guardblock', cat: 'Attack', t: 'Guardrail blocks sensitive data in a tool call (new in 4.2)', roles: ['AI / NVIDIA AI Enterprise', 'DevOps'], agent: 'any agent', tool: '(MCP tools/call)', user: '—', dec: 'DENY', reason: 'guardrail_blocked (JSON-RPC 1001)',
  sum: 'A guardrail bound to an AI resource server inspects MCP tool calls and results. It is in Prevent mode and the external service says deny.',
  steps: [
    { n: 'sdk', s: 'info', t: 'The agent calls a tool', d: 'The call reaches the AI Gateway as usual.' },
    { n: 'gw', s: 'ok', t: 'Normal authorization checks pass', d: 'Guardrails add content inspection; they do not replace identity, intent, mission and policy checks.' },
    { n: 'guard', s: 'info', t: 'MCP_REQUEST leg sent to the guardrail service', d: 'Either a Symantec DLP detector (DLP Detection REST API 2.0 over mutual TLS) or your own webhook, which answers allow, deny or redact.' },
    { n: 'guard', s: 'bad', t: 'Verdict: deny', d: 'When several guardrails inspect one target, a deny from any guardrail wins and the redactions combine.' },
    { n: 'gw', s: 'bad', t: 'The client receives JSON-RPC error 1001 on HTTP 200', d: 'The error carries a message and a data object with the reason (guardrail_blocked) and the leg. The tool is not called.' },
    { n: 'obs', s: 'ok', t: 'Recorded', d: 'The violation is audited. The Admin Console Dashboard shows guardrail violations by policy; 4.2 adds an AI Guardrails dashboard.' }
  ],
  out: { s: 'bad', code: 'JSON-RPC 1001 · guardrail_blocked', t: 'Content inspection stopped the call; the verdict came from the external service, not from AgentMinder itself.' },
  does: ['Send tool calls and results to the inspection service you choose', 'Enforce its verdict in Prevent mode', 'Record the violation'],
  doesnt: ['Inspect content itself — the external service decides', 'Fail open by default: "Fail open" is off unless you turn it on', 'Fail over to another provider target after a guardrail deny'],
  take: 'Order of adoption Broadcom documents: create the guardrail (it starts in Monitor mode), watch the verdicts, then switch to Prevent.', src: ['guard', 'rn42'] },

{ id: 'guardredact', cat: 'Governance', t: 'Guardrail on a prompt: Monitor first, then mask (new in 4.2)', roles: ['AI / NVIDIA AI Enterprise', 'Storage'], agent: 'any caller', tool: '(LLM prompt)', user: '—', dec: 'PERMIT', reason: 'redacted · X-AM-Data-Action: masked',
  sum: 'A guardrail is attached to a Virtual Model, so it inspects LLM_REQUEST and LLM_RESPONSE for every model that Virtual Model routes to. The prompt contains data the DLP policy flags.',
  steps: [
    { n: 'sdk', s: 'info', t: 'A caller sends a chat request to a Virtual Model', d: 'For example Chat Completions at /v1/chat/completions.' },
    { n: 'guard', s: 'warn', t: 'Week 1 — Monitor mode', d: 'A new guardrail starts in Monitor mode. It records would_redact and forwards the traffic unchanged: "it never alters traffic".' },
    { n: 'hitl', s: 'info', t: 'Administrator switches to Prevent', d: 'After trusting the verdicts of the endpoint, switch the guardrail (or a single binding) to Prevent.' },
    { n: 'guard', s: 'ok', t: 'Week 2 — Prevent mode: redact', d: 'Masked copies of the flagged content replace the originals before the prompt leaves the gateway.' },
    { n: 'llm', s: 'ok', t: 'The model receives the masked prompt', d: 'A successful redaction adds the header X-AM-Data-Action: masked.' },
    { n: 'obs', s: 'ok', t: 'Recorded', d: 'Verdicts and actions are audited and shown on the AI Guardrails dashboard.' }
  ],
  out: { s: 'ok', code: 'PERMIT · masked', t: 'The request went through with sensitive content masked. Prevent mode on the response leg buffers the whole response, so streaming is lost there.' },
  does: ['Inspect LLM prompts and responses through an external service', 'Record would_block / would_redact in Monitor mode', 'Mask content in Prevent mode'],
  doesnt: ['Mask content through body.* policy directives — those remain roadmap; masking here comes from the guardrail service', 'Add zero latency — every Prevent-mode leg adds the endpoint\'s latency'],
  take: 'Size the inspection endpoint: Broadcom advises a 95th-percentile latency well under the guardrail timeout.', src: ['guard', 'vmodel'] },

{ id: 'vmfailover', cat: 'Normal', t: 'Virtual Model with priority and failover (new in 4.2)', roles: ['AI / NVIDIA AI Enterprise', 'DR'], agent: 'any caller', tool: '(LLM request)', user: '—', dec: 'PERMIT', reason: 'failover to the next model',
  sum: 'A Virtual Model lists two models in priority order with failover on. The first model is rate limited by its provider.',
  steps: [
    { n: 'sdk', s: 'info', t: 'The caller uses the Virtual Model\'s path', d: 'Not a provider URL, and with no provider key: "Agents never hold provider keys."' },
    { n: 'pdp', s: 'ok', t: 'Policy decision', d: 'With Enforce Authorization on, the gateway asks the AgentMinder PDP, which limits which models the caller may use.' },
    { n: 'llm', s: 'bad', t: 'Priority 1 model answers 429', d: 'A model fails over when it is rate limited (429), unavailable (502 or 503), unreachable, or returns an invalid response — before it returns a response.' },
    { n: 'llm', s: 'ok', t: 'Priority 2 model answers', d: 'The gateway tries the next model. If the provider uses a different format, the gateway converts the request and the response.' },
    { n: 'obs', s: 'ok', t: 'Tokens and estimated cost recorded', d: 'The Virtual Model Routing and Tokens and Estimated Cost dashboards show which model served the request and what it cost.' }
  ],
  out: { s: 'ok', code: 'PERMIT · served by the fallback model', t: 'The caller never changed. Administrators can change providers, models and credentials behind the Virtual Model without changing the caller.' },
  does: ['Route by priority with failover, or to any active model', 'Keep provider credentials on the gateway', 'Translate between Chat Completions, Messages, Responses and Embeddings formats where needed'],
  doesnt: ['Let a caller reach a model through the gateway without a Virtual Model (the Direct Virtual Model is the system-managed exception)', 'Fail over after a guardrail deny'],
  take: 'Compare with VMware AI Factory\'s "intelligent prompt routing", which Broadcom lists as new and forthcoming: AgentMinder 4.2 documents priority, failover and CEL conditions, not prompt-content routing.', src: ['vmodel', 'vmroute', 'vmprov'] },

{ id: 'ratelimit', cat: 'Failure', t: 'Token budget exceeded (new in 4.2)', roles: ['DevOps', 'Compute'], agent: 'any caller', tool: '(route with Rate Limit)', user: '—', dec: 'DENY', reason: 'HTTP 429 Retry-After',
  sum: 'A route has the Rate Limit policy action with a per-tenant token budget. A burst of requests uses it up.',
  steps: [
    { n: 'sdk', s: 'info', t: 'Requests arrive', d: 'A budget allows an initial burst up to the configured limit and then replenishes continuously.' },
    { n: 'gw', s: 'bad', t: 'The next request would exceed the budget', d: 'The AI Gateway returns HTTP 429 and does not send the request upstream. Retry-After gives the seconds until the request fits.', p: 'HTTP 429\nRetry-After: <seconds>' },
    { n: 'gw', s: 'info', t: 'Where the budget lives', d: 'By default each gateway instance keeps its own budget. A shared state backend (Redis, Valkey, Hazelcast or GemFire) makes one budget for all instances.' }
  ],
  out: { s: 'bad', code: 'HTTP 429', t: 'Spend and load are capped at the gateway before they reach the provider.' },
  does: ['Enforce a request or token budget per tenant', 'Share the budget across instances when a state backend is configured'], doesnt: ['Queue the request for later'],
  take: 'In 4.1 Broadcom listed rate-limit among actions "not implemented in this release"; 4.2 adds it as a route policy action.', src: ['ratelim', 'rn42'] },

{ id: 'preflight', cat: 'Governance', t: 'Preflight a new agent before go-live (new in 4.2)', roles: ['DevOps', 'AI / NVIDIA AI Enterprise'], agent: 'selected caller', tool: '(selected target)', user: '—', dec: 'PERMIT', reason: 'all checks passed',
  sum: 'Before an agent depends on a Virtual Model or an AI resource server, an administrator tests the path in the AI Playground.',
  steps: [
    { n: 'hitl', s: 'info', t: 'Open Playground → Preflight', d: 'Select a user or agent as the caller and a target: an AI provider, model, Virtual Model or AI resource server.' },
    { n: 'pdp', s: 'warn', t: 'Checks run — no request goes to a model', d: 'Preflight reports the result of each check and the reason for any failure.' },
    { n: 'hitl', s: 'info', t: 'Fix and re-run', d: 'Find and fix access, credential and setup problems before agents and applications depend on them.' },
    { n: 'llm', s: 'ok', t: 'Chat mode confirms', d: 'When all checks pass, Chat sends a real test message through the AI Gateway and shows the reply.' }
  ],
  out: { s: 'ok', code: 'Preflight passed · Chat confirmed', t: 'Configuration errors found before production traffic. The AI Playground API supports the same tests.' },
  does: ['Test access, credentials and setup without calling a model', 'Explain each failing check'], doesnt: ['Replace runtime enforcement — the gateway still decides every real call'],
  take: 'Pairs with the 4.1 habit of "Validate Against Policies" for tool calls.', src: ['play', 'rn42'] },

{ id: 'workload', cat: 'Normal', t: 'An agent authenticates without a client secret (new in 4.2)', roles: ['Containers', 'DevOps'], agent: 'sec-compliance-agent-01 (as a Kubernetes workload)', tool: '(token request)', user: '—', dec: 'PERMIT', reason: 'workload identity verified',
  sum: 'The agent runs in Kubernetes. Instead of a client secret in a pod, it presents the service account token its platform minted.',
  steps: [
    { n: 'sdk', s: 'info', t: 'Token request with a platform-minted JWT', d: 'A Kubernetes service account token, a SPIFFE JWT-SVID or an OIDC identity token — short-lived, and renewed by the platform.' },
    { n: 'idp', s: 'ok', t: 'AgentMinder verifies it', d: 'Against an issuer you registered; it derives a workload identifier from the claims and checks that the identifier is mapped to the application the workload signs in as.' },
    { n: 'idp', s: 'ok', t: 'Access token issued', d: 'Workload Identity is client authentication, not a grant type, so it works with the grants the application allows. From here the 9a–9k pipeline is unchanged.' }
  ],
  out: { s: 'ok', code: 'Access token · no stored secret', t: '"No long-lived secret is stored with the workload."' },
  does: ['Replace the client secret on the token request', 'Map a platform identity to an AgentMinder application'], doesnt: ['Change how tool calls are authorized afterwards'],
  take: 'The agent name here is reused from Broadcom\'s autonomous example for continuity; Broadcom\'s workload identity page does not use it.', src: ['wlid', 'rn42'] },

{ id: 'bypass', cat: 'Boundary', t: 'A tool path that skips the gateway', roles: ['Containers', 'Compute'], agent: 'infrademo-agent (Broadcom lab)', tool: 'Kubernetes MCP (direct)', user: '—', dec: 'UNGOVERNED', reason: 'not on the gateway path',
  sum: 'Broadcom\'s own lab deliberately has two tool paths: Kubernetes tool calls go directly to the MCP server, bypassing AgentMinder; VCF tool calls pass through the sidecar and gateway.',
  steps: [
    { n: 'agent', s: 'warn', t: 'Agent → Kubernetes MCP → Kubernetes API', d: 'The Kubernetes binding points directly to the Kubernetes MCP server.', by: true },
    { n: 'mcp', s: 'ung', t: 'No AgentMinder intent enforcement on this path', d: 'Only its MCP credentials and Kubernetes permissions apply.', by: true },
    { n: 'obs', s: 'ung', t: 'No gateway event', d: 'Troubleshooting: if no gateway event exists for the ID, the request never reached the gateway.' },
    { n: 'gw', s: 'info', t: 'Compare: the governed VCF path', d: 'Agent → local sidecar → AgentMinder gateway → VCF MCP → VCF APIs. There, a grant decides which groups of tools the agent may use.' }
  ],
  out: { s: 'ung', code: 'UNGOVERNED', t: '"The demonstrated gateway behavior is not, by itself, proof that every alternative path has been closed."' },
  does: ['Nothing on this path — AgentMinder secures the tool-call boundary that runs through its gateway'],
  doesnt: ['Discover unregistered agents — shadow-agent discovery is out of scope by design'],
  fix: ['Restrict backend reachability to the gateway through routing, firewall and application-access controls (VCF blog, Part 4)', 'Apply deny-by-default at the network layer — the lab uses vDefend segmentation for this', 'Broadcom has announced vDefend discovery of agentic AI components and shadow AI monitoring (product direction, no delivery commitment)'],
  take: 'Broadcom: "AgentMinder governs which tool calls are authorized. The network and platform controls make the enforced route the only available route."', src: ['blog4', 'notdo', 'trouble', 'vdz'] }
];

/* ---------- Private AI context (all first-party) ---------- */
D.STACK = [
  { t: 'Agent governance and security', ic: 'shield-check', items: [['AgentMinder — "a central control plane for autonomous AI agents"', 'doc', 'pacpr'], ['vDefend Agentic Zero Trust — discovery of agentic AI components, shadow AI monitoring, AI-generated IDPS signatures (announced)', 'plan', 'e2e'], ['Avi Agentic Threat Defense — tool and agent misuse prevention, zero-day detection, sensitive data protection (announced)', 'plan', 'e2e']] },
  { t: 'Agent runtime — VMware Tanzu Platform', ic: 'container', items: [['Deny-by-default runtime: "agents have zero access to APIs, networks, MCP servers, or the internet unless explicitly granted"', 'doc', 'pacpr'], ['Isolated credential store "that shields all credentials from agents entirely" (new enhancement)', 'doc', 'pacpr'], ['Tanzu AI Services webhooks invoked an external PII scrubber in Broadcom\'s lab — exposed there as a technical preview', 'doc', 'blog4']] },
  { t: 'Private AI Services', ic: 'blocks-group', items: [['Four core modules: Model Gallery, Model Runtime, Data Indexing and Retrieval, Agent Builder', 'doc', 'paisd'], ['Model Gallery uses the Harbor container registry for model artifacts', 'doc', 'paisd'], ['Inference engines such as vLLM, llama.cpp and Infinity; endpoints expose OpenAI-compatible APIs', 'doc', 'paisd'], ['From 3.0, Agent Builder and Data Indexing and Retrieval are optional (Model Endpoints only profile)', 'doc', 'paisd'], ['Cannot run: computer vision, time-series, optimization, audio/speech models', 'doc', 'paisd']] },
  { t: 'VMware AI Factory', ic: 'cluster', items: [['"The software-defined foundation of VMware Private AI Cloud"', 'doc', 'aif'], ['Automation for deploying AI-ready infrastructure and Day 2 operations; bare metal to first model "from weeks to a matter of hours"', 'doc', 'aif'], ['VCF customers can run more than 150 open source and commercial models', 'doc', 'aif'], ['AMD Instinct GPUs with ROCm — Broadcom and AMD "are collaborating to deliver"', 'plan', 'aif']] },
  { t: 'VMware Cloud Foundation', ic: 'data-cluster', items: [['Private AI Foundation with NVIDIA is based on VCF, with GPU- and AI-centric functionality in VCF Operations, VCF Automation and Data Services Manager', 'doc', 'paifrn'], ['DirectPath enablement for GPUs: exclusive GPU access for VMs and Kubernetes cluster nodes (PAIF 9.1)', 'doc', 'paifrn'], ['VCF 9 lowers hardware costs via NVMe memory tiering and cluster-wide storage deduplication', 'doc', 'pacpr']] }
];
D.NVAIE = [
  ['GPU access by DirectPath / passthrough', '"VMs and Kubernetes cluster nodes can get high-performance, exclusive access to GPU resources without the need for an NVIDIA AI Enterprise (NVAIE) license."', 'Not required for this mode', 'paifrn'],
  ['NVIDIA vGPU (shared GPUs)', 'Not available without the licence', '"If you plan to run AI workloads on NVIDIA vGPU, you also need an NVIDIA AI Enterprise license for the host driver VIB file for ESX hosts and the guest OS drivers, and for downloading AI container images from the NVIDIA NGC catalog."', 'paifrn'],
  ['GPU Operator driver type in Private AI Services 3.1', 'Data center (OSS driver type)', 'vGPU (NVAIE driver type)', 'paisrn'],
  ['Inference engines delivered with Private AI Services 3.1', 'vLLM and llama.cpp (the delivered llama.cpp image is CPU-only)', 'The 3.1 notes list the same two delivered engines', 'paisrn'],
  ['Licence for Private AI Services itself', '"Private AI Services releases are available under a VMware Private AI Foundation with NVIDIA license."', 'Private AI Foundation with NVIDIA is itself available under a solution licence for VCF (PAIF 9.1 release notes)', 'paisrn'],
  ['AgentMinder', 'Runs on Kubernetes; the support matrix lists no GPU or NVAIE requirement', 'Same — no NVIDIA AI Enterprise dependency is listed', 'psm']
];
D.GATEWAY = {
  pais: { t: 'Private AI Services — model access', s: 'paisd', yes: [['Models run behind an ML API Gateway; users and applications call the models by API while IT updates versions and scales transparently', 'paisrn'], ['Remote models registered as InferenceGatewayRoute: another Private AI Services instance, a self-managed VKS cluster, or a public cloud model', 'paisd'], ['Public cloud models: spec.engine OpenAI for OpenAI-compatible services, or GoogleGemini / GoogleVertexAI', 'paisd'], ['Cloud LLM consumption with token usage tracking (3.0)', 'paisrn'], ['Sharing models across namespaces (3.0)', 'paisrn']], no: [['Remote models "must be registered explicitly; changes on the serving instance are not discovered or propagated automatically"', 'paisd']] },
  aif: { t: 'VMware AI Factory — AI Gateway', s: 'aif', plan: [['Listed under "new and forthcoming private AI services": a single consumption interface "with enhancements like intelligent prompt routing, token and usage rate-limiting, and application authorization". The release does not say which of these have shipped.', 'aif'], ['"We\'re also working on technologies to intelligently choose the right models in the right place based on tokenomics." — Krish Prasad', 'pac'], ['Secure AI sandboxes: virtualized container spaces "will isolate dynamic agent-generated code execution"', 'aif']] },
  am: { t: 'AgentMinder AI Gateway (4.2)', s: 'rn42', yes: [['MCP: streamable-HTTP server to agents, client to backends; hub aggregation', 'l7gw'], ['LLM traffic (new in 4.2): Virtual Models over Anthropic, OpenAI, Azure OpenAI, Azure AI Foundry, AWS Bedrock, Google Vertex AI, Ollama and vLLM; Chat Completions, Messages, Responses and Embeddings, translated where needed', 'rn42'], ['Model routing (new in 4.2): priority order with failover, or any active model; CEL conditions', 'vmroute'], ['Generic HTTP: credential-injecting reverse proxy for non-MCP REST backends', 'l7gw'], ['Route policy actions added in 4.2: LLM Gateway, Rate Limit, Cache, Webhook, Guardrail, MCP Connections', 'rn42'], ['Earlier actions still listed: authenticate, authorize, mcp-gateway, mcp-tool-filter, proxy, transform-headers, verify-client-cert, mission-validate, mission-liveness', 'l7gw']], no: [['Not named among the 4.2 route actions: content-guard, token-exchange, ai-translate, wasm-filter. In 4.2, content inspection comes from Guardrails and format translation from Virtual Models', 'rn42'], ['Routing by prompt content is not documented; routing uses priority, failover and CEL conditions', 'vmroute'], ['Still reserved for the roadmap: body.*, throttle.*, audit.*, circuit.* and cache.* policy-directive namespaces', 'directives'], ['Documentation caveat: the 4.2 service-definition page still says rate-limit, webhook and wait_for_approval are "not implemented in this release"; the 4.2 release notes supersede it', 'l7gw']] }
};

/* ---------- Compliance (Broadcom's own mapping; statuses quoted) ---------- */
D.COMP = [
  ['EU AI Act Art. 9 — Risk management', 'Per-intent risk classification; per-agent agentRiskLevel; mission scoping via the matrix', 'doc', 'Available. Dynamic risk write-back into PDP decisions is roadmap.'],
  ['EU AI Act Art. 12 — Record-keeping', 'OTel audit pipeline; gateway audit event per call; signed intent token as per-call receipt', 'doc', 'Available.'],
  ['EU AI Act Art. 13 — Transparency', 'Intent catalog and authorization-surface matrix as the documented capability set', 'doc', 'Available.'],
  ['EU AI Act Art. 14 — Human oversight', 'Human approval for agent tool calls (4.2 Approval Service); mission revocation on the next liveness check; the matrix as a pre-authorized capability boundary', 'new', 'Human approval ships in 4.2 per the release notes. Broadcom\'s compliance-mapping page still says the approval queue is roadmap and suggests an ITSM workflow; that page has not been updated for 4.2.'],
  ['NIST SP 800-207 — Least privilege', 'Mission-scoped intent tokens; matrix boundaries; agentMaxDelegationDepth', 'doc', 'Available.'],
  ['NIST SP 800-207 — Continuous verification', 'Mission liveness checks; PDP evaluates policy at request time', 'doc', 'Available.'],
  ['NIST AI RMF — MEASURE', 'Intent risk weights; client risk engine; OTel metrics per intent and per agent', 'plan', 'Available. Risk-to-PDP write-back is roadmap.'],
  ['NIST AI RMF — MANAGE', 'Mission revocation; agent-app suspend; SOAR integration via Admin REST', 'plan', 'Available. Human approval ships in 4.2; automated remediation is still roadmap.'],
  ['ISO/IEC 27001 A.8.15 — Logging and monitoring', 'OTel audit pipeline with clientTxnId correlation; signed intent token; Observe Console dashboards', 'doc', 'Available.'],
  ['Data protection on AI traffic', 'Guardrails send prompts, responses, tool calls and results to Symantec DLP or your webhook (4.2)', 'new', 'Not part of Broadcom\'s compliance mapping. The Governance Designer (Preview in 4.2) has standards packs including OWASP, EU AI Act, GDPR, DORA, NIS2, NIST and ISO/IEC 42001.']
];
D.ROADMAP = [
  ['Dynamic risk write-back into PDP decisions', 'EU AI Act Art. 9, NIST AI RMF MEASURE'],
  ['Body-payload mask/redact policy directives', 'OWASP LLM01 — in 4.2 a guardrail can mask content through an external service; the body.* directives themselves are still roadmap'],
  ['Automated remediation playbooks', 'NIST AI RMF MANAGE']
];

/* ---------- Quiz ---------- */
D.QUIZ = [
  { q: 'According to Broadcom, what does AgentMinder authorize each agent action against?', o: ['Only the validity of the agent\'s token', 'Its declared mission, intent, context and current risk', 'The factual accuracy of the model\'s output', 'GPU utilization of the model server'], a: 1, e: 'Press release: it "independently verifies agent identity and authorizes each action against its declared mission, intent, context, and current risk before the action reaches an enterprise resource."', s: 'pr' },
  { q: 'A tool has no binding and protectedByDefault is true. What happens at sub-step 9b?', o: ['Allowed but logged', 'Held for approval', 'Forwarded to the PDP', '403 TOOL_NOT_BOUND — the PDP never runs'], a: 3, e: 'Request flow, 9b: not found and protectedByDefault = true → deny TOOL_NOT_BOUND.', s: 'reqflow' },
  { q: 'How is a mission\'s allowedIntents computed?', o: ['Policy grants ∩ intents the matrix enables for the mission type', 'Every intent in the catalogue', 'Whatever the agent requests', 'It is recomputed on every call'], a: 0, e: 'Mission lifecycle: computed once at mission creation and frozen into the credential.', s: 'mlife' },
  { q: 'Which check runs locally at the gateway with no network call?', o: ['PDP evaluation', 'Mission liveness', 'Mission-scope pre-check (9f)', 'Delegation depth'], a: 2, e: '9f tests whether the resolved intent is in the mission token\'s allowedIntents. If not: INTENT_NOT_IN_MISSION_SCOPE, and the PDP never runs.', s: 'reqflow' },
  { q: 'What is the intent token?', o: ['A replacement for the access token', 'A ~60-second JWT minted by the PDP, forwarded as X-Intent-Token: the per-call signed audit receipt', 'A token minted by the gateway', 'An instruction the backend must enforce'], a: 1, e: 'The Intent Token page: not an access token, not minted by the gateway, not an enforcement instruction for the backend.', s: 'itoken' },
  { q: 'How do you revoke an Autonomous agent that has no mission?', o: ['Revoke its mission', 'Delete the intent catalogue', 'It cannot be revoked', 'Disable the agent application'], a: 3, e: 'Autonomous flow: "the only revocation primitive is disabling the agent application."', s: 'auton' },
  { q: 'What does the gateway do with the fieldsExcluded constraint in this release?', o: ['Records it in the intent token and audit event; it does not strip the response body', 'Strips those fields from the response', 'Rejects the call', 'Encrypts those fields'], a: 0, e: 'Authorization policies: "treat constraints as audited obligations rather than enforced limits." Body enforcement is on the roadmap.', s: 'policies' },
  { q: 'Which of these is still a roadmap item in AgentMinder 4.2?', o: ['Human approval for agent tool calls', 'Rate limiting on a route', 'Dynamic risk changing the per-call permit or deny', 'Guardrails on prompts'], a: 2, e: 'Human approval, Rate Limit and Guardrails ship in 4.2. Risk still "does not change a per-call permit/deny decision".', s: 'risk' },
  { q: 'An administrator adds an explicit deny while a mission is active. What happens on the next call?', o: ['Nothing until a new mission is created', 'The PDP evaluates the current policy and denies (POLICY_DENIED)', 'The mission is deleted', 'allowedIntents is recomputed'], a: 1, e: '"You can tighten mid-mission (add a deny); you cannot loosen mid-mission (add a grant)."', s: 'mlife' },
  { q: 'Which is outside AgentMinder\'s product boundary?', o: ['Resolving tools to intents', 'Validating mission credentials', 'Emitting audit events', 'Inspecting prompts or the model\'s chain of thought'], a: 3, e: 'What AgentMinder Does Not Do: it catches the tool call a jailbreak produces, not the prompt that produced it.', s: 'notdo' },
  { q: 'Which separator does hub aggregation use to namespace tool names?', o: ['A double underscore, as in hr__hris_get_employee', 'A dot, as in hr.hris_get_employee', 'A slash', 'A colon'], a: 0, e: 'MCP Protocol Handling: prefixes each tool name with the backend\'s namespace using __.', s: 'mcp' },
  { q: 'Where is delegation depth enforced?', o: ['At the gateway, sub-step 9f', 'In the backend MCP server', 'At the token endpoint, with 400 invalid_grant DELEGATION_DEPTH_EXCEEDED', 'In the Observe Console'], a: 2, e: 'The check runs server-side at the token endpoint, not at the gateway.', s: 'deleg' },
  { q: 'New in 4.2: an agent\'s tool call is held for human approval. What does the agent receive?', o: ['HTTP 202, and the tool runs later on its own', 'JSON-RPC error 1005 with the approval request ID; it repeats the identical call after approval', '403 POLICY_DENIED', 'No response until an approver decides'], a: 1, e: 'Set Up Human Approval: "Nothing is queued: the held call ends, and nothing runs later on its own."', s: 'hitl42' },
  { q: 'New in 4.2: what does a newly created guardrail do?', o: ['Blocks all traffic', 'Runs in Monitor mode: records what it would block or redact and never alters traffic', 'Masks every prompt', 'Nothing until the gateway restarts'], a: 1, e: 'Guardrails: "A new guardrail starts in Monitor mode."', s: 'guard' },
  { q: 'New in 4.2: can a caller reach a model through the AI Gateway without a Virtual Model?', o: ['Yes, with any provider URL', 'No, except through the system-managed Direct Virtual Model', 'Only with its own API key', 'Only for embeddings'], a: 1, e: 'Virtual Models: "Without a Virtual Model, a caller cannot reach a model through the AI Gateway."', s: 'vmodel' },
  { q: 'New in 4.2: what does Playground Preflight do?', o: ['Sends a test prompt to every model', 'Checks whether a caller\'s request to a target would succeed, without sending a request to a model', 'Load-tests the gateway', 'Writes policies automatically'], a: 1, e: 'Playground: Preflight "Checks, without sending a request to a model, whether a request from a selected caller to a selected target would succeed."', s: 'play' },
  { q: 'New in 4.2: what is the estimated cost figure?', o: ['The provider\'s invoice', 'Token counts multiplied by your tenant\'s price for each model', 'A Broadcom licence charge', 'GPU hours'], a: 1, e: 'Token Usage and Estimated Cost: "The result is an estimate in US dollars rather than an official invoice."', s: 'tokcost' }
];

/* ---------- Landscape ---------- */
D.DIFF = [
  ['Authorization by business intent, scoped to time-bounded missions with delegated-identity tracking — not by URL or tool name', 'tdov'],
  ['One schema for identity, policy, enforcement and audit: "a single query against one store, not an extract-transform-load job stitching three vendors\' exports together"', 'faq'],
  ['Keeps what you run: your IdP (Okta, Microsoft Entra, Ping), your PDP (OPA or Cedar), your SIEM and SOAR', 'tdov'],
  ['Deployed alongside your LLMs on-premises, in VPCs or in public clouds, "without routing traffic through a single software as a service (SaaS) chokepoint"', 'pr'],
  ['The backend MCP server does not change', 'how'],
  ['Layered with vDefend and Avi in Broadcom\'s Private AI Cloud security announcement', 'e2e'],
  ['4.2: tool calls and model calls governed in one control plane — Virtual Models, guardrails, human approval and estimated cost alongside intents and missions', 'rn42']
];
D.ASK = [
  ['Is every tool call authorized individually, and against what?', 'Every tools/call is resolved to an intent and evaluated by the PDP; delegated calls are also checked against the mission\'s allowedIntents.', 'reqflow'],
  ['What stops a tool nobody reviewed?', 'protectedByDefault = true denies unbound tools (TOOL_NOT_BOUND).', 'reqflow'],
  ['Can the model see tools it may not call?', 'tools/list is filtered to tools whose bound intent is allowed, plus isPublic tools.', 'disc'],
  ['How is work on behalf of a user recorded?', 'delegatedBy on the mission, the act chain on the access token, act.sub in the intent token.', 'itoken'],
  ['How fast can I stop an agent?', 'Mission revocation is honored on the next call when mission liveness is enabled; Autonomous agents are stopped by disabling the agent app.', 'twopaths'],
  ['What is the audit evidence per call?', 'A PDP-signed intent token, an OTel span, metrics and a structured audit event, correlated by clientTxnId.', 'reqflow'],
  ['Can a person approve a risky action first?', '4.2: yes, for MCP tools/call. The call is held with JSON-RPC error 1005, named approvers decide, and the agent repeats it once.', 'hitl42'],
  ['Can it inspect what goes into and comes out of the model?', '4.2: through guardrails that call Symantec DLP or your own webhook, in Monitor or Prevent mode.', 'guard'],
  ['Can it show and cap AI spend?', '4.2: estimated cost by division, provider, model or virtual model; the Rate Limit action enforces request or token budgets.', 'rn42'],
  ['What does it not do?', 'Native prompt inspection and output moderation (4.2 hands content to an external guardrail service), data-at-rest classification, shadow-agent discovery, agent code management.', 'notdo'],
  ['What is still roadmap?', 'Dynamic risk write-back, body mask/redact directives, automated remediation playbooks. Human approval left the roadmap in 4.2.', 'comp']
];
D.LAND = [
  { v: 'Microsoft Entra Agent ID', a: 'Microsoft\'s documentation describes Conditional Access policies that target agent identities, including blocking agents on risk signals from ID Protection.', s: 'v_ms' },
  { v: 'Okta — Cross App Access (XAA)', a: 'Okta describes XAA as an open protocol that centralizes authorization in the identity provider, building on the IETF Identity Assertion JWT Authorization Grant.', s: 'v_okta' },
  { v: 'Amazon Bedrock AgentCore — Policy', a: 'AWS documentation describes Cedar policies, evaluated at the AgentCore Gateway outside the agent\'s code, that decide whether each tool call is allowed or denied.', s: 'v_aws' }
];
D.PLATFORMS = [
  { v: 'Red Hat OpenShift AI', a: 'Red Hat describes it as an AI platform that runs on Red Hat OpenShift, available self-managed or as a managed service.', s: 'v_rh' },
  { v: 'Nutanix Enterprise AI', a: 'Nutanix describes a platform that deploys on CNCF-certified Kubernetes and includes an Agent Gateway governing traffic from agents to LLMs and MCP servers.', s: 'v_ntnx' },
  { v: 'HPE Private Cloud AI', a: 'HPE describes a turnkey private-cloud AI stack co-engineered with NVIDIA.', s: 'v_hpe' },
  { v: 'Dell AI Factory with NVIDIA', a: 'Dell describes an end-to-end solution combining Dell infrastructure with NVIDIA accelerated computing and enterprise AI software.', s: 'v_dell' }
];

/* ---------- References and evidence: claim → verbatim quote → source ---------- */
D.EVID = [
  // Purpose, problem, benefits
  ['What AgentMinder is', 'today introduced AgentMinder, a new solution that acts like a traffic controller for autonomous artificial intelligence (AI) agents', 'pr', 'Overview · Video'],
  ['What it checks before an action', 'AgentMinder independently verifies agent identity and authorizes each action against its declared mission, intent, context, and current risk before the action reaches an enterprise resource.', 'pr', 'Overview · Quiz · Video'],
  ['The problem it solves', 'existing security models were designed for human users, not for autonomous ‘digital employees’ that can make decisions and take actions on their own', 'pr', 'Overview · Video'],
  ['Why agents carry risk', 'it can accidentally access restricted data, make unauthorized changes or overstep authority', 'pr', 'Overview'],
  ['MCP servers as the attack surface', 'Your MCP servers are the new attack surface. AI agents call them at machine speed, often on behalf of users, often chaining calls across Human Resources (HR), Information Technology (IT), and finance systems in a single task.', 'tdov', 'Overview'],
  ['One-sentence summary of the mechanism', 'each tool call is authenticated, resolved to a business intent, authorized by policy, scoped to a mission when one is required, and recorded as a signed audit receipt, without changing the backend', 'tdov', 'Overview · Scenario 1 · Video'],
  ['Three launch capabilities', 'Identity and intent: AgentMinder treats agents as enterprise‑grade identities and binds their authority to a declared mission, permitted intents, approved tools, and authorized resources.', 'pr', 'Overview'],
  ['Target business workflows', 'enables enterprises to safely scale agentic AI into high‑risk workflows such as Finance, HR, or IT without rewriting their existing identity or authorization stack', 'pr', 'Overview · Use cases · Video'],
  ['Stated benefits', 'AgentMinder benefits enterprises by helping secure agents with real identities and auditable controls, making AI costs visible and predictable, and deploying wherever their models run', 'pr', 'Overview · Video'],
  ['No SaaS chokepoint', 'organizations can reuse current policy enforcement endpoints without routing traffic through a single software as a service (SaaS) chokepoint', 'pr', 'Overview · Landscape'],
  ['Business impact: high-stakes areas', 'Deploy AI in high-stakes areas like Finance, IT, and HR by putting governance directly in the path of your agents, reducing risk without rebuilding your infrastructure.', 'gov', 'Overview'],
  ['Business impact: reuse existing stacks', 'You can reuse your current identity and authorization stacks to govern your new digital employees.', 'gov', 'Overview'],
  ['General availability', 'AgentMinder is generally available today', 'pr', 'Overview'],
  ['Broadcom\'s own scale', 'effortlessly supporting peak loads of nearly 36 million customer-related and seven million workforce-related API calls every single day', 'pr', 'Use cases'],
  ['Broadcom\'s own agentic pipeline', 'It has enabled company wide deployment of our AI agentic pipeline by providing ‘chain of custody’ capabilities between developers and multiple agents/skills.', 'pr', 'Use cases'],
  ['Agentic Security is optional and separately licensed', 'Agentic Security is an optional component that adds AI-native security controls for agentic workloads. It uses a separate licensing model and you enable it by setting feature-flag parameters in the Helm charts used for AgentMinder.', 'rn411', 'Overview'],
  // Architecture
  ['Four pillars', 'AgentMinder organizes the problem into four pillars. Each answers one question and maps to one AgentMinder component.', 'tdov', 'Architecture · Session plan'],
  ['What you keep', 'Keep your PDP, point the gateway\'s authorize action at OPA or Cedar instead of the built-in Auth Manager.', 'tdov', 'Architecture · Landscape'],
  ['AI Gateway role', 'Policy Enforcement Point (PEP) on the data plane.', 'comps', 'Architecture · Concepts'],
  ['PDP role', 'Evaluates AuthZEN authorization requests for tools/list and tools/call at /access/v1/evaluation .', 'comps', 'Architecture · Concepts'],
  ['Agent SDK', 'Python library for building agents.', 'comps', 'Architecture'],
  ['Framework adapters', 'provides framework adapters for LangChain, OpenAI, Anthropic, CrewAI, AutoGen, and LlamaIndex', 'comps', 'Architecture'],
  ['Observability components', 'JetStream persists the AUDIT_EVENTS stream; observe-ingestor consumes it into storage for query and dashboarding.', 'comps', 'Architecture · Roles'],
  ['Gateway placement', 'The control plane always runs inside the AgentMinder Kubernetes cluster. You choose the deployment of the AI Gateway.', 'topo', 'Architecture · Roles'],
  ['PDP on the critical path', 'If the AI Gateway cannot reach the PDP, every call on that route fails.', 'topo', 'Roles'],
  ['Supported Kubernetes distributions', 'VKS (VCF with VMware vSphere Kubernetes Services)', 'psm', 'Overview · Architecture'],
  ['Sidecar', 'Your agent talks to http://127.0.0.1:8181 with a local bearer token only.', 'sidecar', 'Architecture · Roles'],
  ['Backend unchanged', 'The backend MCP server does not change: it receives the forwarded call plus an X-Intent-Token header it can log or ignore.', 'how', 'Architecture · Landscape'],
  // Concepts
  ['Intent', 'An intent is a Uniform Resource Name (URN) scope that names one business-level action', 'intentcat', 'Concepts'],
  ['Intent risk values', 'set risk ( normal , elevated , critical )', 'intentcat', 'Concepts'],
  ['Identity modes', 'Agent operates under its own identity using Client Credentials. No user identity is involved.', 'agentapps', 'Concepts'],
  ['Policy targets the resource server; explicit denies win', 'Explicit denies win over grants and act as defense in depth even when the matrix would never enable those intents.', 'policies', 'Concepts · Scenario: policy edited mid-mission'],
  ['Matrix example', 'onboard_new_hire enables all three intents; offboard_employee excludes assign_training', 'gloss', 'Concepts · Policy lab'],
  ['allowedIntents formula', 'allowedIntents = (intents the authorization policy grants the agent) ∩ (intents the authorization-surface matrix enables for missionType)', 'mlife', 'Concepts · Quiz · Policy lab · Video'],
  ['Two paths', 'Autonomous suits single-purpose autonomous agents: compliance scanners, monitoring bots, that act on their own authority.', 'twopaths', 'Concepts · Scenario 2'],
  ['Credential tiers', 'Each tier adds hardening without replacing the previous one.', 'tiers', 'Concepts'],
  ['Mission certificate', 'The private key never leaves the agent runtime, so the credential cannot be stolen and replayed on another connection.', 'tiers', 'Scenario: mission certificate'],
  ['Risk does not change permit / deny today', 'Risk influences mission TTL and is recorded for audit; it does not change a per-call permit/deny decision.', 'risk', 'Concepts'],
  ['Intent token definition', 'The intent token is a short-lived (~60 second) JSON Web Token (JWT) that the Policy Decision Point (PDP) mints inside its authorization response and the gateway forwards to the backend as X-Intent-Token .', 'itoken', 'Concepts · Audit · Quiz · Video'],
  ['Backend and the intent token', 'The backend is not required to parse, validate, or act on X-Intent-Token .', 'itoken', 'Scenario 1'],
  // Pipeline and denial codes
  ['9b TOOL_NOT_BOUND', 'Not found and protectedByDefault = true → DENY TOOL_NOT_BOUND (the Policy Decision Point (PDP) never runs).', 'reqflow', 'Lifecycle · Scenario: unbound tool · Lab · Video'],
  ['9d MISSION_CREDENTIAL_REQUIRED', 'requireMissionContext = true and no mission credential present → DENY MISSION_CREDENTIAL_REQUIRED .', 'reqflow', 'Lifecycle · Scenario: mission missing · Lab'],
  ['9e mission token checks', 'JWT sub equals access-token azp (prevents cross-agent token reuse)', 'reqflow', 'Lifecycle · Scenario: wrong agent · Lab'],
  ['9f INTENT_NOT_IN_MISSION_SCOPE', 'No → DENY INTENT_NOT_IN_MISSION_SCOPE . The PDP never runs — this is a fast local check with no network call.', 'reqflow', 'Lifecycle · Scenario: jailbroken agent · Lab · Video'],
  ['9g POLICY_DENIED and MISSION_NOT_ACTIVE', 'When mcpRequireMissionLiveness is set and the mission row is not ACTIVE → DENY MISSION_NOT_ACTIVE .', 'reqflow', 'Lifecycle · Scenario: revoke · Lab'],
  ['9j constraints not enforced on the body', 'Gateway-side enforcement of those constraints on the response body (stripping fields, truncating result sets) is not in this release; the backend response passes through after header directives.', 'reqflow', 'Scenario 1 · Scenario: constraints · Video'],
  ['9k observe', 'Emit the OpenTelemetry (OTel) span, increment aigateway.mcp.tool.allowed (or .denied ), and write the structured audit event', 'reqflow', 'Lifecycle · Audit'],
  ['HTTP status codes for denials', '401 INVALID_TOKEN | Wrong aud , expired token, or JWKS not loaded.', 'trouble', 'Lifecycle · Scenario: wrong resource server'],
  ['403 INTENT_NOT_IN_MISSION_SCOPE cause', '403 INTENT_NOT_IN_MISSION_SCOPE | Matrix excludes the intent for this mission type.', 'trouble', 'Lifecycle'],
  ['403 MISSION_NOT_ACTIVE cause', '403 MISSION_NOT_ACTIVE | Mission completed, revoked, or expired.', 'trouble', 'Lifecycle · Scenario: expired'],
  ['Delegation depth', 'rejects the request with 400 invalid_grant and reason DELEGATION_DEPTH_EXCEEDED . The check runs server-side at the token endpoint, not at the gateway.', 'deleg', 'Scenario: delegation depth · Quiz'],
  ['Autonomous skips 9e and 9f', 'Skipped — no mission credential to validate.', 'auton', 'Scenario 2 · Lab'],
  ['Autonomous revocation', 'No mission-level revocation — the only revocation primitive is disabling the agent application.', 'auton', 'Scenario 2 · Quiz'],
  ['Discovery filtering', 'A tool the agent is not authorized for does not appear in the list the LLM receives.', 'disc', 'Scenario: tools/list · Video'],
  ['Filtering is defense in depth', 'Filtering tools/list is defense in depth, not the primary control.', 'disc', 'Scenario: tools/list'],
  ['Hub aggregation separator', 'prefixes each tool name with the backend\'s namespace using __ (double underscore) as the separator: hr__hris_get_employee , it__cmdb_query_assets', 'mcp', 'Scenario: tools/list · Quiz'],
  ['resources and prompts are not filtered', 'Aggregated and forwarded; the mcp-tool-filter action does not filter these.', 'mcp', 'Scenario: tools/list'],
  ['Public discovery', 'when false , tools/list succeeds without a bearer and returns only tools whose binding sets isPublic = true', 'mcp', 'Scenario: public tools'],
  ['Mission revocation', 'The next tool call presenting that credential fails the Policy Decision Point (PDP) liveness check with MISSION_NOT_ACTIVE .', 'mlife', 'Scenario: revoke · Video'],
  ['Tighten, not loosen', 'you can tighten mid-mission (add a deny); you cannot loosen mid-mission (add a grant)', 'mlife', 'Scenario: policy edited mid-mission · Quiz'],
  ['Concurrent missions', 'Create returns 409 when the agent already has this many ACTIVE missions.', 'mlife', 'Scenario: concurrent missions'],
  ['SDK auto-renew', 'The Software Development Kit (SDK) auto-renews at a configurable percentage of remaining lifetime when mission.auto_renew = true .', 'mlife', 'Scenario: expired'],
  ['DPoP', 'binds an access token to a key pair the client holds, so a stolen token is useless without the private key', 'dpop', 'Scenario: DPoP'],
  ['DPoP in the Python SDK', 'The Python Software Development Kit (SDK) accepts dpop=True but does not yet generate proofs.', 'dpop', 'Scenario: DPoP'],
  ['Security signal: deny-rate spike', 'Prompt injection or jailbreak driving the agent to probe out-of-scope tools.', 'signals', 'Scenario: deny-rate spike · Scenario: jailbroken agent'],
  ['Security signal: response', 'Revoke active missions for that agent; review the prompts in the trace; tighten the policy deny list.', 'signals', 'Scenario: deny-rate spike'],
  ['Security signal: deactivated user', 'Revoke those missions now; add the cascade to the user-deactivation runbook.', 'signals', 'Scenario: revoke'],
  ['4.2 Observe pages replace pre-built dashboards', 'This release transitions Observability from a set of pre-built dashboards to dedicated Observe pages.', 'rn42', 'Concepts · Architecture · Scenario: deny-rate spike'],
  ['4.2 retired dashboards', 'Old links, bookmarks, and favorites open the replacement without a message.', 'rn42', 'What changed in 4.2'],
  ['4.2 division replaces line of business', 'Division replaces the line of business from the previous release.', 'rn42', 'What changed in 4.2'],
  // Boundaries and roadmap
  ['Prompt inspection is out of scope', 'It catches the tool call a jailbreak produces , not the prompt that produced it.', 'notdo', 'Overview · Scenario: jailbroken agent · Quiz · Video'],
  ['Shadow-agent discovery is out of scope', 'AgentMinder governs registered agents. Discovering unregistered agents or non-human identities calling your APIs is a network-inventory problem upstream of registration.', 'notdo', 'Overview · Scenario: bypass'],
  ['Constraints are audited obligations', 'until then, treat constraints as audited obligations rather than enforced limits', 'policies', 'Overview · Scenario: constraints · Quiz · Video'],
  ['Body directives are roadmap', 'The dispatch infrastructure for these namespaces ships today; the handlers do not.', 'directives', 'Concepts · Scenario: constraints · Gateway'],
  ['Doc caveat: the compliance page still lists the approval queue as roadmap', 'A native human-in-the-loop approval queue is roadmap; see Appendix A. Use an ITSM-based approval workflow as a compensating control today.', 'comp', 'Compliance (shown as out of date)'],
  ['Automated remediation is still roadmap', 'Native HITL and automated remediation are roadmap; see Appendix A.', 'comp', 'Scenario: deny-rate spike · Compliance'],
  ['Compliance disclaimer', 'it does not by itself constitute compliance with any framework', 'comp', 'Compliance'],
  ['Doc caveat: the service-definition page still lists rate-limit, webhook and wait_for_approval as not implemented', 'these are not implemented in this release', 'l7gw', 'Gateway (shown as out of date)'],
  ['Doc caveat: the boundaries page still says 4.1', 'This represents AgentMinder 4.1 boundaries: what is not supported but will be considered for future releases.', 'notdo', 'Overview · What changed in 4.2'],
  ['Gateway traffic types', 'AI provider proxy — OpenAI-compatible request translation to upstream providers.', 'l7gw', 'Gateway'],
  ['Bypass in Broadcom\'s own lab', 'Kubernetes tool calls go directly to the MCP server, bypassing AgentMinder.', 'blog4', 'Scenario: bypass · Video'],
  ['Closing the direct path', 'backend reachability therefore needs to be restricted to the gateway through the applicable routing, firewall, and application-access controls', 'blog4', 'Overview · Scenario: bypass'],
  ['Gateway is not proof of closure', 'The demonstrated gateway behavior is not, by itself, proof that every alternative path has been closed.', 'blog4', 'Scenario: bypass'],
  ['PII filtering is separate from AgentMinder', 'This integration is separate from AgentMinder’s MCP authorization path. AgentMinder governs tool access.', 'blog4', 'Roles · Stack'],
  // New in 4.2
  ['4.2 release date', 'The AgentMinder v4.2 release was distributed on December 16, 2026.', 'rn42', 'Overview · What\'s new'],
  ['4.2 in one sentence', 'AgentMinder 4.2 streamlines enterprise access while establishing comprehensive security, governance, and cost controls for AI agents.', 'rn42', 'What\'s new · Video'],
  ['4.2 AI operations and governance', 'Security and platform teams gain a centralized control plane to route LLM traffic by policy, eliminate hardcoded secrets, and enforce real-time DLP guardrails on prompts and tool calls.', 'rn42', 'Overview · What\'s new · Video'],
  ['Agentic Security still separately licensed in 4.2', 'AgentMinder Agentic Security is an optional component that adds AI-native security controls for agentic workloads. It uses a separate licensing model.', 'deploy42', 'Overview · What\'s new'],
  ['Centralized providers, models and credentials', 'They apply access control policies to each model and keep provider secrets out of agent code.', 'rn42', 'Concepts · Overview'],
  ['Virtual Model definition', 'A Virtual Model is a published endpoint on the AI Gateway that routes AI requests to one or more models.', 'rn42', 'Concepts · Scenario: Virtual Model · Video'],
  ['Virtual Model required', 'Without a Virtual Model, a caller cannot reach a model through the AI Gateway .', 'vmodel', 'Concepts · Quiz'],
  ['Agents never hold provider keys', 'Agents never hold provider keys.', 'vmodel', 'Concepts · Scenario: Virtual Model'],
  ['Failover conditions', 'A model fails over when it is rate limited (429), unavailable (502 or 503), unreachable, or returns an invalid respons', 'vmodel', 'Scenario: Virtual Model'],
  ['Supported providers', 'The AI Gateway now serves Anthropic, OpenAI, Azure OpenAI, Azure AI Foundry, Amazon Web Services (AWS) Bedrock, Google Vertex AI, Ollama, and vLLM', 'rn42', 'Architecture · Gateway · Video'],
  ['Client endpoints', 'Chat Completions /v1/chat/completions OpenAI-compatible clients', 'vmprov', 'Scenario: guardrail on a prompt'],
  ['Guardrail definition', 'A guardrail connects the AI Gateway to an external inspection service, either a Symantec Data Loss Prevention (DLP) detector or your own webhook.', 'rn42', 'Concepts · Architecture · Video'],
  ['Guardrails start in Monitor mode', 'A new guardrail starts in Monitor mode. Monitor mode records violations and what the gateway would have blocked or redacted, and it never alters traffic.', 'guard', 'Scenarios: guardrails · Quiz · Video'],
  ['Guardrail deny on MCP', 'MCP: The client receives an in-band JSON-RPC error with code 1001 on HTTP 200.', 'guard', 'Lifecycle · Scenario: guardrail blocks'],
  ['Guardrail redaction header', 'A successful redaction adds the header X-AM-Data-Action: masked .', 'guard', 'Scenario: guardrail on a prompt'],
  ['Guardrail deny wins', 'When several guardrails inspect one target, a deny from any guardrail wins and the redactions combine.', 'guard', 'Scenario: guardrail blocks'],
  ['Prevent on responses loses streaming', 'In Prevent mode on the LLM response leg, the gateway buffers the whole response, so streaming is lost.', 'guard', 'Scenario: guardrail on a prompt'],
  ['Human approval in the release notes', 'New approval policies in the Admin Console specify target tools, approvers, escalation groups, and timelines for approval steps.', 'rn42', 'Concepts · Scenario: human approval · Video'],
  ['Held call returns 1005', 'The gateway answers the agent with a JavaScript Object Notation Remote Procedure Call (JSON-RPC) error with code 1005 , which carries the approval request ID.', 'hitl42', 'Lifecycle · Scenario: human approval'],
  ['Nothing is queued', 'Nothing is queued: the held call ends, and nothing runs later on its own.', 'hitl42', 'Overview · Scenario: human approval · Quiz · Video'],
  ['Only tools/call can be held', 'Only an MCP tools/call can be held.', 'hitl42', 'Scenario: human approval'],
  ['Approval grants no new access', 'the approval does not grant the agent any access it lacks', 'approval', 'Scenario: human approval'],
  ['CONSUMED status', 'The agent repeated the approved call and AgentMinder permitted it. The agent uses an approval once.', 'approval', 'Scenario: human approval'],
  ['Six new route policy actions', 'AgentMinder adds six policy actions to the Route Policy Pipeline', 'rn42', 'Gateway · Concepts · Video'],
  ['Rate Limit returns 429', 'When a request would exceed the budget, the AI Gateway returns a Hypertext Transfer Protocol (HTTP) 429 response and does not send the request upstream.', 'ratelim', 'Scenario: token budget'],
  ['Shared state backends', 'Rate Limit and Cache can share state across AI Gateway instances through a Redis, Valkey, Hazelcast, or GemFire state backend.', 'rn42', 'Roles · Scenario: token budget'],
  ['Token Broker', 'the Token Broker returns an access token that the external system accepts, so agents act as the right person or agent without shared or hard-coded credentials', 'rn42', 'Concepts'],
  ['Workload Identity', 'No long-lived secret is stored with the workload.', 'wlid', 'Roles · Scenario: workload identity'],
  ['Workload Identity is not a grant', 'Workload Identity is client authentication, not a grant type, so it works with the grants that the application allows.', 'wlid', 'Scenario: workload identity'],
  ['Playground Preflight', 'Checks, without sending a request to a model, whether a request from a selected caller to a selected target would succeed.', 'play', 'Concepts · Scenario: preflight · Quiz'],
  ['Estimated cost is not an invoice', 'The result is an estimate in US dollars rather than an official invoice.', 'tokcost', 'Overview · Concepts · Quiz'],
  ['AI Usage and Estimated Cost page', 'Administrators choose a month and group the cost by division, organization, department, provider, model, or virtual model.', 'rn42', 'Overview · Concepts'],
  ['Agentic Governance dashboard tab', 'A Needs attention tile flags approvals past their deadline and cost that no division owns.', 'rn42', 'Scenario: human approval'],
  ['Upstream authentication options', 'Passthrough The AI Gateway forwards the caller\'s access token to the upstream MCP server as is.', 'ars', 'What\'s new'],
  ['Governance is Preview', 'Governance is a Preview feature in 4.2', 'govern', 'What\'s new'],
  ['Security Vault is Preview', 'The Vault is a Preview feature in AgentMinder 4.2.', 'vault', 'What\'s new'],
  ['Digital Wallet is Preview', 'The Admin Console labels Digital Wallet as Preview .', 'wallet', 'What\'s new'],
  // Private AI context
  ['Private AI Cloud', 'a more secure, scalable, and flexible approach to AI that brings the model to the data, not the data to the model', 'pacpr', 'Session plan · Stack'],
  ['AgentMinder in the Private AI Cloud announcement', 'a new solution that provides enterprises with a central control plane for autonomous AI agents', 'pacpr', 'Stack · Session plan'],
  ['Tanzu deny-by-default', 'agents have zero access to APIs, networks, MCP servers, or the internet unless explicitly granted', 'pacpr', 'Stack'],
  ['AI Factory', 'today announced VMware AI Factory, the software-defined foundation of VMware Private AI Cloud', 'aif', 'Stack · Session plan'],
  ['AI Factory AI Gateway', 'AI Gateway: Unified model governance between on-premises and cloud environments through a single consumption interface, enabling access to locally hosted models with enhancements like intelligent prompt routing, token and usage rate-limiting, and application authorization.', 'aif', 'Gateway · Session plan'],
  ['"New and forthcoming"', 'New and forthcoming private AI services include:', 'aif', 'Gateway'],
  ['Model choice by tokenomics is in progress', 'We\'re also working on technologies to intelligently choose the right models in the right place based on tokenomics.', 'pac', 'Gateway'],
  ['vDefend agentic capabilities are future-tense', 'Will automatically identify MCP servers, LLMs, datastores, and tools by continuously monitoring traffic flows across VMware Cloud Foundation.', 'e2e', 'Architecture · Stack'],
  ['vDefend / Avi roadmap disclaimer', 'There is no commitment or obligation to deliver any roadmap items presented herein.', 'vdz', 'Architecture · Stack'],
  ['Private AI Services modules', 'The architecture consists of four core modules: Model Gallery, Model Runtime, Data Indexing and Retrieval, and Agent Builder.', 'paisd', 'Stack · Session plan'],
  ['Inference engines', 'executes both completion models and embedding models through inference engines such as vLLM, llama.cpp, and Infinity', 'paisd', 'Stack'],
  ['Remote and cloud models', 'Registered through an InferenceGatewayRoute pointing at the provider endpoint, with spec.engine set to OpenAI for generic OpenAI-compatible services, or GoogleGemini / GoogleVertexAI for Google-specific API endpoints.', 'paisd', 'Gateway'],
  ['ML API Gateway', 'These models run behind an ML API Gateway', 'paisrn', 'Gateway'],
  ['Private AI Services licence', 'Private AI Services releases are available under a VMware Private AI Foundation with NVIDIA license.', 'paisrn', 'NVAIE table'],
  ['DirectPath without NVAIE', 'VMs and Kubernetes cluster nodes can get high-performance, exclusive access to GPU resources without the need for an NVIDIA AI Enterprise (NVAIE) license.', 'paifrn', 'NVAIE table · Session plan'],
  ['vGPU needs NVAIE', 'If you plan to run AI workloads on NVIDIA vGPU, you also need an NVIDIA AI Enterprise license for the host driver VIB file for ESX hosts and the guest OS drivers, and for downloading AI container images from the NVIDIA NGC catalog.', 'paifrn', 'NVAIE table · Session plan'],
  ['AgentMinder on VKS', 'By running AgentMinder on VKS within VMware Cloud Foundation (VCF), infrastructure and platform teams can deploy a 100% Kubernetes-native, API-first architecture', 'blogvks', 'Stack'],
  ['Intent in Broadcom\'s VCF lab', 'An AgentMinder intent is a grouping of tools around a defined job. For this demo, we separate VM management from network management .', 'blog4', 'Use cases · Roles']
];

/* ---------- What this review corrected ---------- */
D.CORR = [
  ['4.1 edition: human-in-the-loop approval shown as roadmap', 'Available in 4.2 (Human Approval Policies). The scenario is rebuilt as the documented flow: JSON-RPC 1005, approve, repeat, CONSUMED.', 'hitl42'],
  ['4.1 edition: rate-limit and webhook listed as not implemented', 'Rate Limit (HTTP 429) and Webhook are 4.2 route policy actions, with LLM Gateway, Cache, Guardrail and MCP Connections.', 'rn42'],
  ['4.1 edition: observability described as pre-built dashboard templates', '4.2 moves to Observe pages. Agentic Activity Summary and Executive AI Summary are retired, and division replaces line of business (send X-Attribution-Division).', 'rn42'],
  ['4.1 edition: TechDocs links pointed to 4.1', 'All TechDocs links now point to 4.2; the 4.1 release notes stay linked as history.', 'rn42'],
  ['Documentation caveat found in 4.2', 'Several 4.2 pages (compliance mapping, AI Gateway service definition, What AgentMinder Does Not Do) still carry 4.1 wording. Where they differ, this edition follows the 4.2 release notes and the new feature pages, and says so.', 'notdo'],
  ['Response masking / redaction shown as working', 'Body mask/redact directives are roadmap. Constraints are recorded and audited; only header directives are applied.', 'directives'],
  ['An autonomous agent shown carrying a mission', 'Autonomous is policy-only: access token, no mission credential, revoked by disabling the agent app.', 'auton'],
  ['A made-up signed receipt format (ES256, receipt_id)', 'Replaced with the documented intent token (typ intent+jwt, RS256, ~60 seconds) and its documented claims.', 'itoken'],
  ['Several denials shown as "code not published"', 'Replaced with the documented codes: INVALID_TOKEN, INTENT_NOT_IN_MISSION_SCOPE, MISSION_SUBJECT_MISMATCH, POLICY_DENIED and others.', 'reqflow'],
  ['Tool names namespaced with a dot (vcf.list_vms)', 'Hub aggregation uses a double underscore: hr__hris_get_employee.', 'mcp'],
  ['"Mission expiry is never extended automatically"', 'The SDK auto-renews when mission.auto_renew = true; a renew API exists.', 'mlife'],
  ['Invented organisation, agents, tools and payloads ("Northwind")', 'Removed. Every agent, tool, intent, mission and payload is now Broadcom\'s documented example.', 'reqflow'],
  ['OWASP mappings attributed to features', 'Removed, except where Broadcom\'s roadmap appendix itself cites OWASP.', 'comp'],
  ['"Automated remediation playbooks" marked available', 'Roadmap. SOAR integration through the Admin REST APIs is what is available.', 'comp'],
  ['Deployment platforms listed as "VKS, GCP, other Kubernetes"', 'Support matrix: AKS, EKS, GKE, OpenShift Container Platform and VKS.', 'psm'],
  ['Claims sourced from third-party blogs and analysts', 'Removed. Broadcom and VMware statements now cite Broadcom or VMware pages only.', 'tdov'],
  ['AI Factory gateway features (prompt routing, rate limits) with conflicting status', 'Now quoted exactly as "new and forthcoming"; the release does not say which have shipped.', 'aif'],
  ['An illustrative 50% "spike" threshold in the audit view', 'Removed. The view shows the deny rate only; thresholds are yours to set.', 'signals']
];
