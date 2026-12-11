/* AgentMinder learning simulator — content data (fact-reviewed edition, 10 Dec 2026).
   Rule for this file: every statement about a Broadcom or VMware product is taken from a Broadcom / VMware
   first-party source that was opened and read, and is backed by a verbatim quote in D.EVID.
   Agents, users, tools, intents, missions and payloads are Broadcom's own documented worked examples
   (HR Onboarding and IT Infrastructure) — nothing in the sample catalogue is invented. */
window.D = {};
const TD = 'https://techdocs.broadcom.com/us/en/symantec-security-software/identity-security/agentminder/4-1/';
const td = (t, p) => ({ t: 'AgentMinder 4.1 docs — ' + t, u: TD + p + '.html', k: 'Broadcom TechDocs' });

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
  dash: td('AgentMinder Observability Dashboards', 'operate/observability/agentminder-dashboards'),
  audit: td('Agentic Security Audit Events', 'operate/observability/audit-events'),
  trouble: td('Agentic Security – Troubleshooting', 'troubleshooting/troubleshooting'),
  comp: td('Agentic Security Alignment with Compliance Initiatives', 'compliance-mapping'),
  sdk: td('SDK Overview and Installation', 'develop/developer-resources/sdk-overview-and-installation'),
  sidecar: td('Sidecar Mode', 'develop/developer-resources/sidecar-mode'),
  adapters: td('Framework Adapters', 'develop/developer-resources/framework-adapters'),
  l7gw: td('AgentMinder AI Gateway (service definition)', 'develop/developer-resources/service-definition/layer7-ai-gateway'),
  psm: td('Platform Support Matrix', 'deploy/Installing/platform-support-matrix'),
  rn41: td('Release Notes 4.1', 'releases/release-notes-4-1'),
  rn411: td('Release Notes 4.1.1', 'releases/release-notes-4-1-1'),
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

D.LABELS = { doc: ['Documented', 'L-doc'], ex: ['Broadcom example', 'L-ill'], plan: ['Roadmap', 'L-plan'], vend: ['Vendor-stated · unverified', 'L-rep'] };

/* ---------- Why AgentMinder exists ---------- */
D.WHY = [
  { t: 'The problem, in Broadcom\'s words', ic: 'warning-standard', s: 'pr', d: '"Existing security models were designed for human users, not for autonomous \'digital employees\' that can make decisions and take actions on their own." — Clayton Donley, VP and GM, Identity Management Security Division, Broadcom.' },
  { t: 'Why agents are different', ic: 'bolt', s: 'pr', d: 'Agentic AI "observes, thinks, makes decisions, and takes actions to reach a goal independently… it can accidentally access restricted data, make unauthorized changes or overstep authority."' },
  { t: 'The new attack surface', ic: 'target', s: 'tdov', d: '"Your MCP servers are the new attack surface. AI agents call them at machine speed, often on behalf of users, often chaining calls across Human Resources (HR), Information Technology (IT), and finance systems in a single task."' },
  { t: 'What governance needs', ic: 'shield-check', s: 'tdov', d: 'Three things working together: agent identity distinct from humans and ordinary OAuth clients; semantic authorization by intent, scoped to time-bounded missions; and closed-loop observability on one schema.' }
];
D.BENEFITS = [
  ['Deploy AI in high-stakes areas', '"Deploy AI in high-stakes areas like Finance, IT, and HR by putting governance directly in the path of your agents, reducing risk without rebuilding your infrastructure."', 'gov'],
  ['Operational trust', '"With full visibility and auditability, you eliminate “black box” scenarios and ensure every action is accounted for."', 'gov'],
  ['Reuse what you run', '"You can reuse your current identity and authorization stacks to govern your new digital employees."', 'gov'],
  ['Stated benefits at launch', '"…helping secure agents with real identities and auditable controls, making AI costs visible and predictable, and deploying wherever their models run–all in a single, integrated solution."', 'pr'],
  ['No single SaaS chokepoint', '"By integrating with existing authorization stacks via the AuthZEN standard, organizations can reuse current policy enforcement endpoints without routing traffic through a single software as a service (SaaS) chokepoint."', 'pr']
];
D.USECASES = [
  ['High-risk business workflows', 'Broadcom names "high-risk workflows such as Finance, HR, or IT" as the target for safely scaling agentic AI.', 'pr'],
  ['HR onboarding (Broadcom\'s worked example)', 'A delegated agent, hr-onboard-agent-01, looks up employees, creates tasks and assigns training for a user (jane.smith) under an onboard_new_hire mission.', 'gloss'],
  ['Autonomous compliance scanning (Broadcom\'s worked example)', 'sec-compliance-agent-01 queries assets through cmdb_query_assets on its own authority, policy-only, with no mission.', 'auton'],
  ['Infrastructure agents on VCF (Broadcom\'s lab)', 'An agent on Tanzu Platform reaches a VCF MCP service through the AgentMinder sidecar and gateway; a VM-management intent and a network-management intent are granted separately.', 'blog4'],
  ['Broadcom\'s own agentic pipeline', 'Broadcom reports company-wide deployment of its AI agentic pipeline on AgentMinder, with peak loads of nearly 36 million customer-related and seven million workforce-related API calls a day.', 'pr'],
  ['Governed agentic coding (described, not demonstrated)', 'The VCF blog says the same bind / grant pattern can separate inspection, testing and deployment capabilities for a coding agent.', 'blog4']
];

D.FACTS = [
  { k: 'Announced and generally available', v: '31 Aug 2026 · VMware Explore, Las Vegas', s: 'pr' },
  { k: 'Documentation reviewed', v: 'AgentMinder 4.1 (4.1.1 and 4.1.2 released)', s: 'rn411' },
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
  ['The identity platform is included in every deployment; Agentic Security is an optional, separately licensed component', 'rn411']
];
D.ISNOT = [
  ['Prompt or chain-of-thought inspection — it "catches the tool call a jailbreak produces, not the prompt that produced it"', 'notdo'],
  ['Agent code management and deployment — your agent\'s source code, framework and LLM choice remain yours', 'notdo'],
  ['LLM output content moderation (toxicity, bias, hallucination)', 'notdo'],
  ['Data-at-rest classification — it does not scan databases, object storage or file systems', 'notdo'],
  ['Shadow-agent discovery — it "governs registered agents"; finding unregistered agents is upstream of registration', 'notdo'],
  ['Response-body enforcement today — constraints such as fieldsExcluded are recorded and audited, not enforced by the gateway in this release', 'policies'],
  ['A native human-approval queue today — that is a roadmap item', 'comp'],
  ['A guard for paths that skip the gateway — backend reachability must be restricted to the gateway with network and platform controls', 'blog4']
];

/* ---------- Session plan (a suggested agenda; every bullet is sourced) ---------- */
D.AGENDA = [
  { t: 'Why private AI and why agent governance', m: 25, pts: ['VMware Private AI Cloud: "brings the model to the data, not the data to the model"', 'The operational trust gap: security models built for humans, not autonomous agents', 'Where AgentMinder sits: "a central control plane for autonomous AI agents"'], src: ['pacpr', 'pr'] },
  { t: 'VMware AI Factory and Private AI Services: architecture and components', m: 35, pts: ['VMware AI Factory: "the software-defined foundation of VMware Private AI Cloud"', 'Private AI Services modules: Model Gallery, Model Runtime, Data Indexing and Retrieval, Agent Builder', 'Inference engines vLLM, llama.cpp and Infinity behind OpenAI-compatible endpoints'], src: ['aif', 'paisd'] },
  { t: 'With and without NVIDIA AI Enterprise', m: 20, pts: ['DirectPath GPU access without an NVAIE licence (PAIF 9.1 release notes)', 'NVIDIA vGPU requires an NVIDIA AI Enterprise licence', 'Private AI Services is released under the Private AI Foundation with NVIDIA licence'], src: ['paifrn', 'paisrn'] },
  { t: 'Gateways and LLM routing: what is and is not supported', m: 25, pts: ['Private AI Services: models behind an ML API Gateway; remote and cloud models as InferenceGatewayRoute', 'AI Factory AI Gateway: prompt routing, rate limiting, application authorization listed under "new and forthcoming"', 'AgentMinder AI Gateway: MCP, AI provider proxy, generic HTTP; rate-limit and content-guard actions not implemented in this release'], src: ['paisd', 'aif', 'l7gw'] },
  { t: 'AgentMinder deep dive (this simulator)', m: 60, pts: ['Four pillars: Access, Gateway, Lifecycle, Observability', 'Two security paths and three credential tiers', 'The 9a–9k gateway pipeline and the denial catalogue, scenario by scenario'], src: ['tdov', 'twopaths', 'reqflow'] },
  { t: 'Deploying and operating it', m: 25, pts: ['Embedded or edge AI Gateway; gateway groups; golden config', 'Supported Kubernetes distributions and databases', 'Observe Console dashboards, security signals and SOAR hooks'], src: ['topo', 'psm', 'signals'] },
  { t: 'Boundaries, roadmap and other stacks', m: 20, pts: ['What AgentMinder does not do, and the four roadmap items', 'Adjacent Broadcom layers: vDefend, Avi, Tanzu Platform', 'Questions to ask of any agent-governance product'], src: ['notdo', 'comp', 'e2e'] },
  { t: 'Knowledge check and Q&A', m: 15, pts: ['Twelve questions, each answered from Broadcom documentation'], src: [] }
];
D.ROLES = [
  { r: 'Compute', ic: 'host', pts: [['AgentMinder runs on Kubernetes; the control plane always runs inside the AgentMinder cluster.', 'topo'], ['With enforcePolicies on, the gateway-to-PDP path is on the critical path of every authorized tools/call; if the gateway cannot reach the PDP, every call on that route fails.', 'topo'], ['In Broadcom\'s VCF lab, VM-management and network-management tools are separate intents granted separately.', 'blog4']] },
  { r: 'Containers', ic: 'container', pts: [['Tested distributions: AKS, EKS, GKE, OpenShift Container Platform and VKS; Helm 3.10 and above.', 'psm'], ['Embedded gateway: enable the aigateway Helm feature flag. Edge gateway: registers and polls for its golden config.', 'topo'], ['The sidecar listens on 127.0.0.1:8181 and injects Authorization, X-Mission-Token and X-CLIENT-TRANSACTION-ID.', 'sidecar']] },
  { r: 'Storage', ic: 'storage', pts: [['Supported databases: MySQL 8.0 / 8.4, Oracle 19c, PostgreSQL 15.14 / 17.10.', 'psm'], ['NATS JetStream persists the AUDIT_EVENTS stream; observe-ingestor consumes it into storage.', 'comps'], ['Observability in 4.1.1 includes a ClickHouse data store as part of the Agentic Security add-on.', 'rn411']] },
  { r: 'Backup', ic: 'backup-restore', pts: [['The retention scheduler purges terminal missions older than agent.mission.retentionDays.', 'trouble'], ['Route edits produce a new golden-config version; a group\'s Config Versions tab can diff and roll back.', 'routes'], ['An evidence package combines the matrix export, policy, sampled audit events, a decoded intent token and retention configuration.', 'comp']] },
  { r: 'DR', ic: 'refresh', pts: [['Broadcom describes a multi-region, active-active architecture supporting continuous uptime.', 'pr'], ['Mitigations for PDP reachability: deploy Auth Manager for high availability; a local-engine PDP can be configured for routes that tolerate it.', 'topo'], ['Gateway instances scale horizontally; session state is encoded in the Mcp-Session-Id header, so any instance in a group can serve any request.', 'topo']] },
  { r: 'DevOps', ic: 'terminal', pts: [['pip install agentminder (Python 3.10 or later); extras for langchain, openai, anthropic, crewai, autogen, llamaindex and sidecar.', 'sdk'], ['Every control-plane object can be created in the Admin Console or through /admin/v1 REST APIs.', 'how'], ['Start every investigation from the clientTxnId on the failing call.', 'trouble']] },
  { r: 'AI / NVIDIA AI Enterprise', ic: 'atom', pts: [['AgentMinder is "deployed alongside existing large language models (LLMs)—whether on-premises, in virtual private clouds (VPCs) or across public cloud environments".', 'pr'], ['The platform support matrix lists Kubernetes distributions, Helm and databases; it lists no GPU or NVIDIA AI Enterprise requirement.', 'psm'], ['Prompt inspection and LLM output moderation are out of scope; Broadcom\'s lab filters PII on the model path with Tanzu AI Services webhooks.', 'blog4']] }
];

/* ---------- Concepts (definitions follow the 4.1 glossary and concept pages) ---------- */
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
  { t: 'Constraints and directives', ic: 'filter', s: 'directives', d: 'Header-transform directives (header.request.*, header.response.*) are applied by the gateway today. Constraints such as maxRecordsReturned are recorded in the intent token and audit event; body mask/redact directives are reserved for the roadmap.' },
  { t: 'Risk', ic: 'warning-standard', s: 'risk', d: 'Agent risk level, intent risk and an optional client risk score. Today risk drives mission time-to-live and is recorded for audit; it does not change a per-call permit or deny decision.' },
  { t: 'Golden config and gateway groups', ic: 'cog', s: 'topo', d: 'The Admin Service assembles configuration into a versioned golden config that gateways poll. A gateway group is the unit of configuration scope; every instance in a group loads the same version and routes.' },
  { t: 'Observability', ic: 'line-chart', s: 'comps', d: 'OTel Collector, NATS JetStream AUDIT_EVENTS, observe-ingestor and the Observe Console with pre-built templates: agent inventory, mission and delegation activity, privileged-action monitoring, rogue-action detection.' },
  { t: 'Agent SDK and sidecar', ic: 'plugin', s: 'sdk', d: 'The Python SDK handles identity, missions, token caching, MCP session pooling, credential injection and telemetry. Sidecar mode runs it as a local credential-injecting proxy for agents in any language.' }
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
  ['409', 'mission create refused', 'mission API', 'The agent already has agent.mission.maxConcurrentPerAgent ACTIVE missions.', 'Complete or revoke missions, or review the tenant setting.']
];

/* ---------- Architecture ---------- */
D.ARCH = {
  agent: { t: 'AI agents', sub: 'Agent SDK + adapters', s: 'comps', d: 'Agents built with the Python Agent SDK, which manages agent identity, creates and renews missions, pools MCP sessions and invokes call_tool and call_http with credential injection. Framework adapters: LangChain, OpenAI, Anthropic, CrewAI, AutoGen and LlamaIndex.' },
  sidecar: { t: 'Sidecar', sub: 'any language', s: 'sidecar', d: 'The SDK run as a local credential-injecting proxy. It holds the orchestrator and agent credentials, manages the mission, and forwards each request to the gateway with Authorization, X-Mission-Token and X-CLIENT-TRANSACTION-ID injected. The agent talks to http://127.0.0.1:8181 with a local bearer token only.' },
  client: { t: 'Orchestrator', sub: 'creates missions', s: 'deleg', d: 'A control-plane relationship: the orchestrator creates missions for agents using its own token; it does not appear in the agent\'s act chain. The mission\'s delegatedBy records the originating identity.' },
  idp: { t: 'Your identity provider', sub: 'Okta · Entra · Ping', s: 'tdov', d: 'Federate human identity from your existing IdP — Okta, Microsoft Entra, Ping — via OIDC or SAML. AgentMinder governs the agent identity domain.' },
  ids: { t: 'OAuth / OIDC Service', sub: 'tokens · missions', s: 'comps', d: 'Issues agent access tokens for client_credentials, jwt-bearer and RFC 8693 token-exchange grants; builds the act claim chain and enforces agentMaxDelegationDepth; validates DPoP proofs (RFC 9449); publishes RFC 9728 protected-resource metadata; mints mission credentials (JWT and X.509).' },
  gw: { t: 'AI Gateway', sub: 'enforcement point (PEP)', s: 'comps', d: 'Terminates MCP (streamable HTTP, session management, hub aggregation with the __ namespace separator), authenticates callers (JWT, RFC 7662 introspection, DPoP, mTLS), validates mission credentials, resolves tool → intent from the cached binding index, calls the PDP, applies header-transform policy directives, forwards with X-Intent-Token, and emits OTel spans, metrics and audit events. Deployed embedded in the AgentMinder cluster or as an edge (standalone) gateway.' },
  pdp: { t: 'Auth Manager (PDP)', sub: 'AuthZEN evaluation', s: 'comps', d: 'Evaluates AuthZEN authorization requests for tools/list and tools/call at /access/v1/evaluation. Reads intent and missionId from the request context, checks mission liveness when mcpRequireMissionLiveness is set, and returns permit or deny with scoping constraints, policy directives and a signed intent token. You can instead point the gateway\'s authorize action at OPA or Cedar.' },
  console: { t: 'Admin Service + Console', sub: 'golden config', s: 'comps', d: 'The Admin Service stores agent and resource-server applications, intents, tool bindings, mission types, the authorization-surface matrix, constraints, policies, gateway groups and routes, and assembles the golden config that gateways poll. The Admin Console is the single configuration surface.' },
  obs: { t: 'Observe stack', sub: 'OTel · JetStream', s: 'comps', d: 'OTel Collector receives traces, metrics and logs and routes them to Prometheus, NATS JetStream or external backends. JetStream persists AUDIT_EVENTS; observe-ingestor consumes it; the Observe Console ships pre-built dashboard templates.' },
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
    { n: 'obs', s: 'bad', t: 'The pattern shows in the Observe Console', d: 'The rogue-action-detection template shows denial spikes, off-baseline intent mix and out-of-scope tool attempts.' },
    { n: 'hitl', s: 'ok', t: 'Respond', d: 'Revoke active missions for that agent; review the prompts in the trace; tighten the policy deny list.' },
    { n: 'pdp', s: 'bad', t: 'Further calls fail', d: 'With mission liveness enabled, calls under the revoked missions are denied MISSION_NOT_ACTIVE.' }
  ],
  out: { s: 'bad', code: 'CONTAINED BY REVOCATION', t: 'Each signal is a pattern in the console, not a single event; investigate by joining on clientTxnId and missionId.' },
  does: ['Record every permit and deny with full decision context', 'Offer mission revocation as containment'],
  doesnt: ['Remediate automatically — automated remediation playbooks are roadmap; use your SOAR with the Admin REST APIs', 'Feed dynamic risk into the per-call decision — also roadmap'],
  take: 'Govern-phase deliverable: an anomaly event triggers a SOAR playbook that calls the mission API to revoke.', src: ['signals', 'dash', 'comp', 'journey'] },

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

{ id: 'hitl', cat: 'Boundary', t: 'Human approval before a critical action: roadmap', roles: ['DR', 'Compute'], agent: 'hr-onboard-agent-01', tool: '(critical intent)', user: 'jane.smith', dec: 'ROADMAP', reason: 'no native approval queue in 4.1',
  sum: 'Can AgentMinder 4.1 pause a critical tool call until a person approves it? Not natively. This scenario shows what the documentation says instead.',
  steps: [
    { n: 'pdp', s: 'info', t: 'The PDP answers permit or deny', d: 'It returns permit or deny with constraints, directives and a signed intent token. The documented response carries a decision of true or false.' },
    { n: 'gw', s: 'warn', t: 'No approval action in the gateway', d: 'wait_for_approval appears in design documents but is listed among actions "not implemented in this release".' },
    { n: 'hitl', s: 'warn', t: 'Native HITL approval queue: roadmap', d: 'Broadcom\'s compliance mapping lists a native human-in-the-loop approval queue as a roadmap item.' },
    { n: 'hitl', s: 'ok', t: 'Documented compensating controls today', d: 'Use an ITSM-based approval workflow. The matrix acts as a pre-authorized capability boundary, and mission revocation propagates on the next liveness check.' },
    { n: 'obs', s: 'ok', t: 'Oversight after the fact', d: 'The privileged-action-monitor template shows calls to intents with risk elevated or critical, grouped by agent and outcome.' }
  ],
  out: { s: 'warn', code: 'ROADMAP', t: 'Do not present human-in-the-loop approval as a shipping AgentMinder 4.1 feature.' },
  does: ['Provide pre-authorized boundaries (policy and matrix) and fast revocation'], doesnt: ['Hold a call for human approval natively in this release'],
  take: 'The other roadmap items in the same appendix: dynamic risk write-back into PDP decisions, body-payload mask/redact directives, automated remediation playbooks.', src: ['comp', 'l7gw', 'comps', 'dash'] },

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
  am: { t: 'AgentMinder AI Gateway', s: 'l7gw', yes: [['MCP: streamable-HTTP server to agents, client to backends; hub aggregation', 'l7gw'], ['AI provider proxy: OpenAI-compatible request translation to upstream providers', 'l7gw'], ['Generic HTTP: credential-injecting reverse proxy for non-MCP REST backends', 'l7gw'], ['17 shipped policy actions, including authenticate, authorize, mcp-gateway, mcp-tool-filter, proxy, transform-headers, verify-client-cert, mission-validate and mission-liveness', 'l7gw']], no: [['Not implemented in this release: rate-limit, content-guard, token-exchange, ai-translate, wasm-filter, webhook, wait_for_approval', 'l7gw'], ['No model-selection or prompt-routing action is listed among the shipped actions', 'l7gw'], ['Reserved for the roadmap: body.*, throttle.*, audit.*, circuit.* and cache.* directive namespaces', 'directives']] }
};

/* ---------- Compliance (Broadcom's own mapping; statuses quoted) ---------- */
D.COMP = [
  ['EU AI Act Art. 9 — Risk management', 'Per-intent risk classification; per-agent agentRiskLevel; mission scoping via the matrix', 'doc', 'Available. Dynamic risk write-back into PDP decisions is roadmap.'],
  ['EU AI Act Art. 12 — Record-keeping', 'OTel audit pipeline; gateway audit event per call; signed intent token as per-call receipt', 'doc', 'Available.'],
  ['EU AI Act Art. 13 — Transparency', 'Intent catalog and authorization-surface matrix as the documented capability set', 'doc', 'Available.'],
  ['EU AI Act Art. 14 — Human oversight', 'Mission revocation on the next liveness check; the matrix as a pre-authorized capability boundary', 'plan', 'Available as compensating controls. A native human-in-the-loop approval queue is roadmap. Use an ITSM-based approval workflow today.'],
  ['NIST SP 800-207 — Least privilege', 'Mission-scoped intent tokens; matrix boundaries; agentMaxDelegationDepth', 'doc', 'Available.'],
  ['NIST SP 800-207 — Continuous verification', 'Mission liveness checks; PDP evaluates policy at request time', 'doc', 'Available.'],
  ['NIST AI RMF — MEASURE', 'Intent risk weights; client risk engine; OTel metrics per intent and per agent', 'plan', 'Available. Risk-to-PDP write-back is roadmap.'],
  ['NIST AI RMF — MANAGE', 'Mission revocation; agent-app suspend; SOAR integration via Admin REST', 'plan', 'Available. Native HITL and automated remediation are roadmap.'],
  ['ISO/IEC 27001 A.8.15 — Logging and monitoring', 'OTel audit pipeline with clientTxnId correlation; signed intent token; Observe Console dashboards', 'doc', 'Available.']
];
D.ROADMAP = [
  ['Dynamic risk write-back into PDP decisions', 'EU AI Act Art. 9, NIST AI RMF MEASURE'],
  ['Native human-in-the-loop (HITL) approval queue', 'EU AI Act Art. 14, NIST AI RMF MANAGE, OWASP LLM08'],
  ['Body-payload mask/redact policy directives', 'OWASP LLM01'],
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
  { q: 'Which of these is a roadmap item, not a shipping 4.1 capability?', o: ['tools/list filtering', 'Mission revocation', 'A native human-in-the-loop approval queue', 'Signed intent tokens'], a: 2, e: 'Compliance mapping, Appendix A lists four roadmap items, including the native HITL approval queue.', s: 'comp' },
  { q: 'An administrator adds an explicit deny while a mission is active. What happens on the next call?', o: ['Nothing until a new mission is created', 'The PDP evaluates the current policy and denies (POLICY_DENIED)', 'The mission is deleted', 'allowedIntents is recomputed'], a: 1, e: '"You can tighten mid-mission (add a deny); you cannot loosen mid-mission (add a grant)."', s: 'mlife' },
  { q: 'Which is outside AgentMinder\'s product boundary?', o: ['Resolving tools to intents', 'Validating mission credentials', 'Emitting audit events', 'Inspecting prompts or the model\'s chain of thought'], a: 3, e: 'What AgentMinder Does Not Do: it catches the tool call a jailbreak produces, not the prompt that produced it.', s: 'notdo' },
  { q: 'Which separator does hub aggregation use to namespace tool names?', o: ['A double underscore, as in hr__hris_get_employee', 'A dot, as in hr.hris_get_employee', 'A slash', 'A colon'], a: 0, e: 'MCP Protocol Handling: prefixes each tool name with the backend\'s namespace using __.', s: 'mcp' },
  { q: 'Where is delegation depth enforced?', o: ['At the gateway, sub-step 9f', 'In the backend MCP server', 'At the token endpoint, with 400 invalid_grant DELEGATION_DEPTH_EXCEEDED', 'In the Observe Console'], a: 2, e: 'The check runs server-side at the token endpoint, not at the gateway.', s: 'deleg' }
];

/* ---------- Landscape ---------- */
D.DIFF = [
  ['Authorization by business intent, scoped to time-bounded missions with delegated-identity tracking — not by URL or tool name', 'tdov'],
  ['One schema for identity, policy, enforcement and audit: "a single query against one store, not an extract-transform-load job stitching three vendors\' exports together"', 'faq'],
  ['Keeps what you run: your IdP (Okta, Microsoft Entra, Ping), your PDP (OPA or Cedar), your SIEM and SOAR', 'tdov'],
  ['Deployed alongside your LLMs on-premises, in VPCs or in public clouds, "without routing traffic through a single software as a service (SaaS) chokepoint"', 'pr'],
  ['The backend MCP server does not change', 'how'],
  ['Layered with vDefend and Avi in Broadcom\'s Private AI Cloud security announcement', 'e2e']
];
D.ASK = [
  ['Is every tool call authorized individually, and against what?', 'Every tools/call is resolved to an intent and evaluated by the PDP; delegated calls are also checked against the mission\'s allowedIntents.', 'reqflow'],
  ['What stops a tool nobody reviewed?', 'protectedByDefault = true denies unbound tools (TOOL_NOT_BOUND).', 'reqflow'],
  ['Can the model see tools it may not call?', 'tools/list is filtered to tools whose bound intent is allowed, plus isPublic tools.', 'disc'],
  ['How is work on behalf of a user recorded?', 'delegatedBy on the mission, the act chain on the access token, act.sub in the intent token.', 'itoken'],
  ['How fast can I stop an agent?', 'Mission revocation is honored on the next call when mission liveness is enabled; Autonomous agents are stopped by disabling the agent app.', 'twopaths'],
  ['What is the audit evidence per call?', 'A PDP-signed intent token, an OTel span, metrics and a structured audit event, correlated by clientTxnId.', 'reqflow'],
  ['What does it not do?', 'Prompt inspection, output moderation, data-at-rest classification, shadow-agent discovery, agent code management.', 'notdo'],
  ['What is roadmap?', 'Dynamic risk write-back, native HITL approval queue, body mask/redact directives, automated remediation playbooks.', 'comp']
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
  ['Dashboard templates', 'Denial spikes, off-baseline intent mix, and out-of-scope tool attempts.', 'dash', 'Scenario: deny-rate spike · Audit'],
  // Boundaries and roadmap
  ['Prompt inspection is out of scope', 'It catches the tool call a jailbreak produces , not the prompt that produced it.', 'notdo', 'Overview · Scenario: jailbroken agent · Quiz · Video'],
  ['Shadow-agent discovery is out of scope', 'AgentMinder governs registered agents. Discovering unregistered agents or non-human identities calling your APIs is a network-inventory problem upstream of registration.', 'notdo', 'Overview · Scenario: bypass'],
  ['Constraints are audited obligations', 'until then, treat constraints as audited obligations rather than enforced limits', 'policies', 'Overview · Scenario: constraints · Quiz · Video'],
  ['Body directives are roadmap', 'The dispatch infrastructure for these namespaces ships today; the handlers do not.', 'directives', 'Concepts · Scenario: constraints · Gateway'],
  ['Human-in-the-loop queue is roadmap', 'A native human-in-the-loop approval queue is roadmap; see Appendix A. Use an ITSM-based approval workflow as a compensating control today.', 'comp', 'Overview · Scenario: human approval · Compliance · Quiz · Video'],
  ['Four roadmap items', 'Native human-in-the-loop (HITL) approval queue', 'comp', 'Compliance'],
  ['Automated remediation is roadmap', 'Native HITL and automated remediation are roadmap; see Appendix A.', 'comp', 'Scenario: deny-rate spike · Compliance'],
  ['Compliance disclaimer', 'it does not by itself constitute compliance with any framework', 'comp', 'Compliance'],
  ['Gateway actions not implemented', 'these are not implemented in this release', 'l7gw', 'Scenario: human approval · Gateway'],
  ['Gateway traffic types', 'AI provider proxy — OpenAI-compatible request translation to upstream providers.', 'l7gw', 'Gateway'],
  ['Bypass in Broadcom\'s own lab', 'Kubernetes tool calls go directly to the MCP server, bypassing AgentMinder.', 'blog4', 'Scenario: bypass · Video'],
  ['Closing the direct path', 'backend reachability therefore needs to be restricted to the gateway through the applicable routing, firewall, and application-access controls', 'blog4', 'Overview · Scenario: bypass'],
  ['Gateway is not proof of closure', 'The demonstrated gateway behavior is not, by itself, proof that every alternative path has been closed.', 'blog4', 'Scenario: bypass'],
  ['PII filtering is separate from AgentMinder', 'This integration is separate from AgentMinder’s MCP authorization path. AgentMinder governs tool access.', 'blog4', 'Roles · Stack'],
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
  ['Human-in-the-loop approval queue shown as a working feature', 'It is a roadmap item. The scenario now teaches that, with the documented compensating controls.', 'comp'],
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
