export const dashboardKpis = [
  { title: "Search Time Saved", value: "42.5 hrs", change: "+12%", trend: "up" as const },
  { title: "Knowledge Reuse Rate", value: "78%", change: "+5.3%", trend: "up" as const },
  { title: "Decisions Retrieved", value: "1,247", change: "+23%", trend: "up" as const },
  { title: "Knowledge Gaps Detected", value: "18", change: "-4", trend: "down" as const },
];

export const activityTimeline = [
  { id: 1, user: "Sarah Chen", action: "searched for", target: "Q4 Revenue Projections", time: "2 min ago", type: "search" },
  { id: 2, user: "Mike Torres", action: "created decision record", target: "Cloud Migration Strategy", time: "15 min ago", type: "decision" },
  { id: 3, user: "AI System", action: "detected knowledge gap in", target: "SOC 2 Compliance Docs", time: "32 min ago", type: "gap" },
  { id: 4, user: "Emily Park", action: "drafted document", target: "Q1 Board Report", time: "1 hr ago", type: "draft" },
  { id: 5, user: "James Liu", action: "was identified as expert in", target: "Kubernetes Infrastructure", time: "2 hrs ago", type: "expert" },
  { id: 6, user: "Lisa Wang", action: "updated decision", target: "Vendor Selection – CRM", time: "3 hrs ago", type: "decision" },
];

export const trendData = [
  { month: "Sep", searches: 320, decisions: 45, gaps: 28 },
  { month: "Oct", searches: 410, decisions: 52, gaps: 24 },
  { month: "Nov", searches: 380, decisions: 48, gaps: 22 },
  { month: "Dec", searches: 520, decisions: 61, gaps: 19 },
  { month: "Jan", searches: 580, decisions: 70, gaps: 18 },
  { month: "Feb", searches: 640, decisions: 78, gaps: 15 },
];

export const departmentUsage = [
  { name: "Engineering", usage: 92 },
  { name: "Product", usage: 85 },
  { name: "Marketing", usage: 68 },
  { name: "Sales", usage: 74 },
  { name: "HR", usage: 56 },
  { name: "Finance", usage: 61 },
  { name: "Legal", usage: 43 },
  { name: "Operations", usage: 70 },
];

export const aiInsights = [
  { id: 1, title: "Consolidate duplicate SOPs", description: "3 overlapping SOPs detected in Engineering dept. Merging could save ~4hrs/week in review time.", priority: "high" },
  { id: 2, title: "Expert availability alert", description: "Key Kubernetes expert James Liu has limited availability next sprint. Consider knowledge transfer.", priority: "medium" },
  { id: 3, title: "Decision pattern detected", description: "Vendor selection decisions follow a consistent 3-week cycle. Template could accelerate by 40%.", priority: "low" },
];

export const searchSuggestions = [
  "What is our cloud migration strategy?",
  "Show me Q4 revenue projections",
  "Who is the expert on GDPR compliance?",
  "Find SOPs for incident response",
  "What decisions were made about the CRM vendor?",
];

export const mockSearchResult = {
  query: "What is our cloud migration strategy?",
  confidence: 0.92,
  answer: `Based on the organizational knowledge base, our cloud migration strategy follows a **phased hybrid-cloud approach** decided in Q3 2025.\n\n**Key Points:**\n1. **Phase 1** (Complete): Migrate non-critical workloads to AWS\n2. **Phase 2** (In Progress): Core services migration with zero-downtime requirements\n3. **Phase 3** (Planned): Legacy system decommission and full cloud-native transition\n\nThe strategy was approved by the CTO and VP Engineering, with an estimated completion by Q2 2026. Budget allocation: $2.4M over 18 months.`,
  sources: [
    { title: "Cloud Migration Decision Record", date: "2025-08-15", department: "Engineering", type: "Decision" },
    { title: "Infrastructure Roadmap 2025-2026", date: "2025-07-22", department: "Engineering", type: "Document" },
    { title: "Q3 Tech Strategy Meeting Notes", date: "2025-09-01", department: "Leadership", type: "Meeting Notes" },
  ],
  relatedDocs: [
    { title: "AWS Cost Analysis Report", relevance: 0.87 },
    { title: "Zero-Downtime Migration Playbook", relevance: 0.82 },
    { title: "Cloud Security Compliance Guide", relevance: 0.76 },
  ],
};

export const decisions = [
  { id: 1, title: "Cloud Migration Strategy", date: "2025-08-15", department: "Engineering", confidence: 0.92, stakeholders: ["CTO", "VP Engineering", "Lead Architect"], status: "Implemented", rationale: "To improve scalability and reduce infrastructure costs by 35% over 2 years." },
  { id: 2, title: "CRM Vendor Selection – Salesforce", date: "2025-07-10", department: "Sales", confidence: 0.88, stakeholders: ["VP Sales", "CRO", "IT Director"], status: "In Progress", rationale: "Salesforce selected for enterprise-grade features and existing ecosystem integrations." },
  { id: 3, title: "Remote Work Policy Update", date: "2025-06-20", department: "HR", confidence: 0.95, stakeholders: ["CHRO", "CEO", "Legal Counsel"], status: "Implemented", rationale: "Hybrid 3-day office policy to balance collaboration and flexibility." },
  { id: 4, title: "Q1 Marketing Budget Reallocation", date: "2025-05-15", department: "Marketing", confidence: 0.79, stakeholders: ["CMO", "CFO"], status: "Implemented", rationale: "Shifted 30% of budget from events to digital channels based on ROI analysis." },
  { id: 5, title: "SOC 2 Compliance Timeline", date: "2025-09-01", department: "Legal", confidence: 0.85, stakeholders: ["CISO", "Legal Counsel", "CTO"], status: "Pending", rationale: "Accelerated SOC 2 Type II certification to meet enterprise client requirements." },
  { id: 6, title: "New Product Line Launch", date: "2025-04-10", department: "Product", confidence: 0.81, stakeholders: ["CPO", "VP Engineering", "CMO"], status: "Implemented", rationale: "Market analysis indicated 40% growth opportunity in adjacent vertical." },
];

export const experts = [
  { id: 1, name: "James Liu", role: "Principal Engineer", department: "Engineering", skills: ["Kubernetes", "AWS", "Terraform", "Go"], score: 96, projects: ["Cloud Migration", "Platform V2"], available: true, avatar: "JL" },
  { id: 2, name: "Sarah Chen", role: "Data Science Lead", department: "Analytics", skills: ["Python", "ML/AI", "SQL", "Spark"], score: 94, projects: ["Recommendation Engine", "Churn Prediction"], available: true, avatar: "SC" },
  { id: 3, name: "Michael Torres", role: "Senior Product Manager", department: "Product", skills: ["Strategy", "Agile", "Analytics", "UX Research"], score: 91, projects: ["Product V3", "Customer Portal"], available: false, avatar: "MT" },
  { id: 4, name: "Emily Park", role: "Legal Counsel", department: "Legal", skills: ["GDPR", "SOC 2", "Contract Law", "IP"], score: 89, projects: ["Compliance Framework", "Data Governance"], available: true, avatar: "EP" },
  { id: 5, name: "David Kim", role: "Marketing Director", department: "Marketing", skills: ["Brand Strategy", "Content", "SEO", "Analytics"], score: 87, projects: ["Brand Refresh", "Content Hub"], available: true, avatar: "DK" },
  { id: 6, name: "Lisa Wang", role: "Finance Manager", department: "Finance", skills: ["FP&A", "Modeling", "Forecasting", "M&A"], score: 85, projects: ["Budget Planning", "Cost Optimization"], available: false, avatar: "LW" },
];

export const knowledgeGaps = [
  { id: 1, area: "Incident Response", department: "Engineering", severity: "Critical", description: "No updated SOP for P0 incidents since org restructuring.", lastUpdated: "2024-11-15" },
  { id: 2, area: "GDPR Data Processing", department: "Legal", severity: "High", description: "Data processing agreements missing for 3 new vendors.", lastUpdated: "2025-01-20" },
  { id: 3, area: "Onboarding Procedures", department: "HR", severity: "High", description: "Engineering onboarding guide references deprecated tooling.", lastUpdated: "2024-09-01" },
  { id: 4, area: "API Documentation", department: "Engineering", severity: "Medium", description: "Public API v3 endpoints lack examples and error codes.", lastUpdated: "2025-02-10" },
  { id: 5, area: "Sales Playbook", department: "Sales", severity: "Medium", description: "Enterprise segment playbook doesn't cover new product line.", lastUpdated: "2025-03-01" },
];

export const radarData = [
  { subject: "SOPs", Engineering: 85, Product: 70, Marketing: 60, Sales: 55, fullMark: 100 },
  { subject: "Decisions", Engineering: 90, Product: 85, Marketing: 65, Sales: 75, fullMark: 100 },
  { subject: "Docs", Engineering: 75, Product: 80, Marketing: 90, Sales: 60, fullMark: 100 },
  { subject: "Training", Engineering: 60, Product: 55, Marketing: 70, Sales: 80, fullMark: 100 },
  { subject: "Processes", Engineering: 80, Product: 75, Marketing: 50, Sales: 65, fullMark: 100 },
  { subject: "Reviews", Engineering: 70, Product: 65, Marketing: 55, Sales: 70, fullMark: 100 },
];

export const connectors = [
  { id: 1, name: "Google Drive", icon: "📁", status: "connected", lastSync: "2 min ago", docs: 1247 },
  { id: 2, name: "Notion", icon: "📝", status: "connected", lastSync: "15 min ago", docs: 834 },
  { id: 3, name: "Confluence", icon: "📘", status: "disconnected", lastSync: "Never", docs: 0 },
  { id: 4, name: "SharePoint", icon: "🔷", status: "connected", lastSync: "1 hr ago", docs: 562 },
];

export const auditLogs = [
  { id: 1, user: "Admin", action: "Connected", entity: "Google Drive", date: "2025-04-14 09:30" },
  { id: 2, user: "Sarah Chen", action: "Exported", entity: "Q4 Report", date: "2025-04-14 09:15" },
  { id: 3, user: "System", action: "Auto-sync", entity: "Notion workspace", date: "2025-04-14 09:00" },
  { id: 4, user: "Mike Torres", action: "Created", entity: "Decision Record #47", date: "2025-04-13 17:45" },
  { id: 5, user: "Admin", action: "Role changed", entity: "Emily Park → Manager", date: "2025-04-13 16:30" },
];
