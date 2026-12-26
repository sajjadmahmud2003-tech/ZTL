export interface SeedSkill {
  id: string;
  name_en: string;
  name_bn: string;
  category: string;
  aliases: string[];
}

export const SKILLS_SEED: SeedSkill[] = [
  // Software & Web (15)
  { id: "sk_js", name_en: "JavaScript", name_bn: "জাভাস্ক্রিপ্ট", category: "Software", aliases: ["js", "ecmascript", "vanilla js", "জাভাস্ক্রিপ্ট"] },
  { id: "sk_ts", name_en: "TypeScript", name_bn: "টাইপস্ক্রিপ্ট", category: "Software", aliases: ["ts", "typescript", "টাইপস্ক্রিপ্ট"] },
  { id: "sk_react", name_en: "React", name_bn: "রিঅ্যাক্ট", category: "Software", aliases: ["reactjs", "react.js", "react js", "রিঅ্যাক্ট"] },
  { id: "sk_next", name_en: "Next.js", name_bn: "নেক্সট.জেএস", category: "Software", aliases: ["nextjs", "next js", "next"] },
  { id: "sk_node", name_en: "Node.js", name_bn: "নোড.জেএস", category: "Software", aliases: ["nodejs", "node js", "express.js", "expressjs"] },
  { id: "sk_python", name_en: "Python", name_bn: "পাইথন", category: "Software", aliases: ["py", "python3", "পাইথন"] },
  { id: "sk_django", name_en: "Django / FastAPI", name_bn: "জ্যাঙ্গো / ফাস্টএপিআই", category: "Software", aliases: ["django", "fastapi", "python backend"] },
  { id: "sk_java", name_en: "Java", name_bn: "জাভা", category: "Software", aliases: ["java ee", "spring boot", "springboot"] },
  { id: "sk_csharp", name_en: "C# / .NET", name_bn: "সি# / .নেট", category: "Software", aliases: ["c#", "dotnet", ".net core", "asp.net"] },
  { id: "sk_php", name_en: "PHP / Laravel", name_bn: "পিএইচপি / লারাভেল", category: "Software", aliases: ["php", "laravel", "লারাভেল"] },
  { id: "sk_sql", name_en: "SQL", name_bn: "এসকিউএল", category: "Data", aliases: ["mysql", "postgresql", "postgres", "mssql", "rdbms", "এসকিউএল"] },
  { id: "sk_nosql", name_en: "MongoDB / NoSQL", name_bn: "মঙ্গোডিবি / নো-এসকিউএল", category: "Data", aliases: ["mongodb", "mongo", "nosql", "redis"] },
  { id: "sk_rest", name_en: "REST API Design", name_bn: "রেস্ট এপিআই ডিজাইন", category: "Software", aliases: ["rest api", "restful", "api integration", "graphql"] },
  { id: "sk_git", name_en: "Git & Version Control", name_bn: "গিট ও ভার্সন কন্ট্রোল", category: "Software", aliases: ["git", "github", "gitlab", "version control"] },
  { id: "sk_testing", name_en: "Software Testing & QA", name_bn: "সফটওয়্যার টেস্টিং ও কিউএ", category: "Software", aliases: ["qa", "unit testing", "automated testing", "selenium", "playwright", "jest"] },

  // Cloud, DevOps & Security (10)
  { id: "sk_docker", name_en: "Docker & Containers", name_bn: "ডকার ও কন্টেইনার", category: "Cloud & DevOps", aliases: ["docker", "containerization", "docker compose"] },
  { id: "sk_k8s", name_en: "Kubernetes", name_bn: "কুবারনেটিস", category: "Cloud & DevOps", aliases: ["k8s", "kubernetes", "helm"] },
  { id: "sk_aws", name_en: "Cloud Computing (AWS/GCP)", name_bn: "ক্লাউড কম্পিউটিং", category: "Cloud & DevOps", aliases: ["aws", "gcp", "azure", "cloud deployment", "ec2", "s3"] },
  { id: "sk_cicd", name_en: "CI/CD Pipelines", name_bn: "সিআই/সিডি পাইপলাইন", category: "Cloud & DevOps", aliases: ["ci/cd", "github actions", "jenkins", "devops"] },
  { id: "sk_linux", name_en: "Linux Administration", name_bn: "লিনাক্স অ্যাডমিনিস্ট্রেশন", category: "Cloud & DevOps", aliases: ["linux", "ubuntu", "bash", "shell scripting"] },
  { id: "sk_cyber", name_en: "Cybersecurity & OWASP", name_bn: "সাইবার নিরাপত্তা", category: "Security", aliases: ["cybersecurity", "owasp", "infosec", "application security", "vapt"] },
  { id: "sk_network", name_en: "Networking & TCP/IP", name_bn: "নেটওয়ার্কিং", category: "Infrastructure", aliases: ["networking", "tcp/ip", "ccna", "routing", "dns"] },
  { id: "sk_telecom", name_en: "Telecom Core & 4G/5G", name_bn: "টেলিকম কোর ও ৪জি/৫জি", category: "Infrastructure", aliases: ["4g", "5g", "lte", "telecom", "noc"] },
  { id: "sk_mobile", name_en: "Mobile App Dev (Flutter)", name_bn: "মোবাইল অ্যাপ ডেভেলপমেন্ট", category: "Software", aliases: ["flutter", "dart", "react native", "android"] },
  { id: "sk_uiux", name_en: "UI/UX & Figma", name_bn: "ইউআই/ইউএক্স ডিজাইন", category: "Design", aliases: ["ui/ux", "figma", "wireframing", "prototyping"] },

  // Data, AI & Analytics (10)
  { id: "sk_excel", name_en: "Advanced Excel", name_bn: "অ্যাডভান্সড এক্সেল", category: "Analytics", aliases: ["excel", "ms excel", "pivot table", "vlookup", "xlookup", "এক্সেল"] },
  { id: "sk_powerbi", name_en: "Power BI & Dashboards", name_bn: "পাওয়ার বিআই ও ড্যাশবোর্ড", category: "Analytics", aliases: ["power bi", "powerbi", "tableau", "bi dashboard", "data visualization"] },
  { id: "sk_data_analysis", name_en: "Data Analysis & Pandas", name_bn: "ডেটা অ্যানালাইসিস", category: "Data", aliases: ["data analysis", "pandas", "numpy", "data cleaning", "ডেটা অ্যানালাইসিস"] },
  { id: "sk_ml", name_en: "Machine Learning", name_bn: "মেশিন লার্নিং", category: "AI & Data", aliases: ["ml", "machine learning", "scikit-learn", "predictive modeling"] },
  { id: "sk_nlp", name_en: "LLM & Prompt Engineering", name_bn: "এলএলএম ও প্রম্পট ইঞ্জিনিয়ারিং", category: "AI & Data", aliases: ["llm", "genai", "prompt engineering", "rag", "nlp"] },
  { id: "sk_stats", name_en: "Applied Statistics", name_bn: "ফলিত পরিসংখ্যান", category: "Data", aliases: ["statistics", "hypothesis testing", "regression", "spss"] },
  { id: "sk_etl", name_en: "Data Engineering & ETL", name_bn: "ডেটা ইঞ্জিনিয়ারিং ও ইটিএল", category: "Data", aliases: ["etl", "data pipeline", "airflow", "spark"] },
  { id: "sk_sys_design", name_en: "System Design", name_bn: "সিস্টেম ডিজাইন", category: "Software", aliases: ["system design", "microservices", "scalable architecture"] },
  { id: "sk_dsa", name_en: "Data Structures & Algorithms", name_bn: "ডেটা স্ট্রাকচার ও অ্যালগরিদম", category: "Computer Science", aliases: ["dsa", "algorithms", "data structures", "problem solving"] },
  { id: "sk_agile", name_en: "Agile & Scrum", name_bn: "অ্যাজাইল ও স্ক্রাম", category: "Management", aliases: ["agile", "scrum", "jira", "sprint planning"] },

  // Business, Finance, RMG & E-Commerce (25)
  { id: "sk_fin_model", name_en: "Financial Modeling", name_bn: "ফিন্যান্সিয়াল মডেলিং", category: "Finance", aliases: ["financial modeling", "valuation", "dcf", "forecasting"] },
  { id: "sk_accounting", name_en: "Accounting & IFRS", name_bn: "হিসাববিজ্ঞান ও আইএফআরএস", category: "Finance", aliases: ["accounting", "ifrs", "tally", "bookkeeping", "ledger"] },
  { id: "sk_credit_risk", name_en: "Credit Risk Analysis", name_bn: "ক্রেডিট রিস্ক অ্যানালাইসিস", category: "Banking", aliases: ["credit risk", "loan underwriting", "credit assessment", "sme banking"] },
  { id: "sk_aml", name_en: "AML / KYC Compliance", name_bn: "এএমএল / কেওয়াইসি কমপ্লায়েন্স", category: "Banking", aliases: ["aml", "kyc", "bangladesh bank compliance", "anti money laundering"] },
  { id: "sk_fintech", name_en: "Digital Payments & MFS", name_bn: "ডিজিটাল পেমেন্ট ও এমএফএস", category: "Banking", aliases: ["mfs", "bkash", "nagad", "digital payments", "payment gateway"] },
  { id: "sk_erp", name_en: "ERP Systems (SAP/Odoo)", name_bn: "ইআরপি সিস্টেম", category: "Enterprise", aliases: ["erp", "sap", "odoo", "oracle erp"] },
  { id: "sk_supply_chain", name_en: "Supply Chain Management", name_bn: "সাপ্লাই চেইন ম্যানেজমেন্ট", category: "Operations", aliases: ["supply chain", "logistics", "inventory control", "সাপ্লাই চেইন"] },
  { id: "sk_merchandising", name_en: "RMG Merchandising", name_bn: "আরএমজি মার্চেন্ডাইজিং", category: "Garments & RMG", aliases: ["merchandising", "garments merchandising", "apparel costing", "bom", "মার্চেন্ডাইজিং"] },
  { id: "sk_export_lc", name_en: "Export-Import & L/C", name_bn: "রপ্তানি-আমদানি ও এল/সি", category: "Garments & RMG", aliases: ["l/c", "letter of credit", "export import", "commercial", "customs"] },
  { id: "sk_rmg_qa", name_en: "RMG Quality & IE", name_bn: "আরএমজি কোয়ালিটি ও আইই", category: "Garments & RMG", aliases: ["industrial engineering", "aql", "garments quality", "lean manufacturing"] },
  { id: "sk_compliance", name_en: "Factory ESG & Compliance", name_bn: "কারখানা কমপ্লায়েন্স ও ইএসজি", category: "Garments & RMG", aliases: ["esg", "social compliance", "accord", "rsc", "osha"] },
  { id: "sk_dig_mkt", name_en: "Digital Marketing", name_bn: "ডিজিটাল মার্কেটিং", category: "Marketing", aliases: ["digital marketing", "meta ads", "google ads", "ডিজিটাল মার্কেটিং"] },
  { id: "sk_seo", name_en: "SEO & Growth Analytics", name_bn: "এসইও ও গ্রোথ অ্যানালাইটিক্স", category: "Marketing", aliases: ["seo", "sem", "google analytics", "ga4", "conversion optimization"] },
  { id: "sk_ecom", name_en: "E-Commerce Operations", name_bn: "ই-কমার্স অপারেশনস", category: "E-Commerce", aliases: ["e-commerce", "ecommerce", "marketplace ops", "catalog management", "ই-কমার্স"] },
  { id: "sk_crm", name_en: "CRM & Customer Success", name_bn: "সিআরএম ও কাস্টমার সাকসেস", category: "Business", aliases: ["crm", "hubspot", "salesforce", "customer retention"] },
  { id: "sk_b2b_sales", name_en: "B2B Sales & Key Accounts", name_bn: "বিটুবি সেলস", category: "Business", aliases: ["b2b sales", "key account", "lead generation", "negotiation"] },
  { id: "sk_pm", name_en: "Product Management", name_bn: "প্রোডাক্ট ম্যানেজমেন্ট", category: "Management", aliases: ["product management", "prd", "user stories", "roadmap"] },
  { id: "sk_proj_mgmt", name_en: "Project Management", name_bn: "প্রজেক্ট ম্যানেজমেন্ট", category: "Management", aliases: ["project management", "gantt", "stakeholder management"] },
  { id: "sk_hr", name_en: "HR & Talent Acquisition", name_bn: "এইচআর ও ট্যালেন্ট অ্যাকুইজিশন", category: "Business", aliases: ["hris", "recruitment", "bangladesh labour act", "payroll"] },
  { id: "sk_bi_comm", name_en: "Business Communication", name_bn: "ব্যবসায়িক যোগাযোগ", category: "Soft Skills", aliases: ["business communication", "presentation", "report writing", "ইংরেজি ও বাংলা যোগাযোগ"] },
  { id: "sk_bangla_tech", name_en: "Bangla & English Documentation", name_bn: "বাংলা ও ইংরেজি ডকুমেন্টেশন", category: "Soft Skills", aliases: ["bangla documentation", "bilingual", "technical writing", "বাংলা রিপোর্ট"] },
  { id: "sk_procurement", name_en: "Procurement & Vendor Mgmt", name_bn: "প্রকিউরমেন্ট ও ভেন্ডর ব্যবস্থাপনা", category: "Operations", aliases: ["procurement", "sourcing", "vendor negotiation", "rfq"] },
  { id: "sk_audit", name_en: "Internal Audit & Risk", name_bn: "অভ্যন্তরীণ নিরীক্ষা ও ঝুঁকি", category: "Finance", aliases: ["internal audit", "risk management", "vat", "taxation"] },
  { id: "sk_market_res", name_en: "Market Research", name_bn: "মার্কেট রিসার্চ", category: "Marketing", aliases: ["market research", "consumer survey", "competitor analysis"] },
  { id: "sk_ops_kpi", name_en: "Operations KPI Tracking", name_bn: "অপারেশনস কেপিআই ট্র্যাকিং", category: "Operations", aliases: ["kpi", "sla", "process optimization", "sop"] },
];

export const INSTITUTIONS_SEED = [
  {
    id: "inst_dmpu",
    name: "Dhaka Metro Private University (Synthetic)",
    type: "Private University",
    district: "Dhaka",
  },
  {
    id: "inst_nu_dhaka",
    name: "Mirpur Commerce & Tech College (NU Affiliated, Synthetic)",
    type: "National University Affiliated College",
    district: "Dhaka",
  },
];

export const PROGRAMS_SEED = [
  {
    id: "prog_bsc_cse",
    institution_id: "inst_dmpu",
    name: "BSc CSE (sample)",
    max_credits: 40,
  },
  {
    id: "prog_bba",
    institution_id: "inst_nu_dhaka",
    name: "BBA (sample)",
    max_credits: 40,
  },
];

export const COURSES_SEED = [
  // 12 BSc CSE courses (36 credits total; max_credits 40)
  {
    id: "CSE-101",
    program_id: "prog_bsc_cse",
    title: "Structured Programming & Algorithms",
    credits: 3,
    outcomes: "Write modular programs, implement arrays, trees, graphs and analyze complexity.",
    skills: [
      { skill_id: "sk_python", level: 2 },
      { skill_id: "sk_dsa", level: 3 },
      { skill_id: "sk_git", level: 2 },
    ],
  },
  {
    id: "CSE-102",
    program_id: "prog_bsc_cse",
    title: "Object-Oriented Design in Java",
    credits: 3,
    outcomes: "Apply OOP principles, collections, and basic unit testing in Java.",
    skills: [
      { skill_id: "sk_java", level: 3 },
      { skill_id: "sk_testing", level: 1 },
    ],
  },
  {
    id: "CSE-201",
    program_id: "prog_bsc_cse",
    title: "Database Management Systems",
    credits: 3,
    outcomes: "Design relational schemas, normalization, and complex SQL queries.",
    skills: [
      { skill_id: "sk_sql", level: 3 },
      { skill_id: "sk_nosql", level: 1 },
    ],
  },
  {
    id: "CSE-204",
    program_id: "prog_bsc_cse",
    title: "Web Technologies & JavaScript",
    credits: 3,
    outcomes: "Build interactive browser UIs with HTML, CSS, JavaScript, and introductory React.",
    skills: [
      { skill_id: "sk_js", level: 3 },
      { skill_id: "sk_react", level: 2 },
      { skill_id: "sk_uiux", level: 2 },
    ],
  },
  {
    id: "CSE-210",
    program_id: "prog_bsc_cse",
    title: "Computer Networks & Operating Systems",
    credits: 3,
    outcomes: "Configure TCP/IP networking and manage processes on Linux.",
    skills: [
      { skill_id: "sk_network", level: 3 },
      { skill_id: "sk_linux", level: 2 },
    ],
  },
  {
    id: "CSE-301",
    program_id: "prog_bsc_cse",
    title: "Software Engineering & Agile Practice",
    credits: 3,
    outcomes: "Deliver software in sprints using Git workflows and requirements specs.",
    skills: [
      { skill_id: "sk_agile", level: 2 },
      { skill_id: "sk_git", level: 3 },
      { skill_id: "sk_testing", level: 2 },
    ],
  },
  {
    id: "CSE-305",
    program_id: "prog_bsc_cse",
    title: "Backend Web Services",
    credits: 3,
    outcomes: "Build REST APIs with Node.js and relational databases.",
    skills: [
      { skill_id: "sk_node", level: 2 },
      { skill_id: "sk_rest", level: 2 },
    ],
  },
  {
    id: "CSE-312",
    program_id: "prog_bsc_cse",
    title: "Probability, Statistics & Data Modeling",
    credits: 3,
    outcomes: "Apply statistical inference and exploratory data analysis in Python.",
    skills: [
      { skill_id: "sk_stats", level: 3 },
      { skill_id: "sk_data_analysis", level: 2 },
    ],
  },
  {
    id: "CSE-320",
    program_id: "prog_bsc_cse",
    title: "Information Security Fundamentals",
    credits: 3,
    outcomes: "Identify OWASP Top 10 risks and secure authentication flows.",
    skills: [{ skill_id: "sk_cyber", level: 2 }],
  },
  {
    id: "CSE-401",
    program_id: "prog_bsc_cse",
    title: "Introduction to Machine Learning",
    credits: 3,
    outcomes: "Train and evaluate supervised learning models.",
    skills: [
      { skill_id: "sk_ml", level: 2 },
      { skill_id: "sk_python", level: 3 },
    ],
  },
  {
    id: "CSE-405",
    program_id: "prog_bsc_cse",
    title: "Mobile & Cross-Platform Labs",
    credits: 3,
    outcomes: "Prototype mobile interfaces with Flutter.",
    skills: [{ skill_id: "sk_mobile", level: 2 }],
  },
  {
    id: "CSE-410",
    program_id: "prog_bsc_cse",
    title: "Technical Communication & Capstone",
    credits: 3,
    outcomes: "Present bilingual project documentation and system demos.",
    skills: [
      { skill_id: "sk_bi_comm", level: 3 },
      { skill_id: "sk_bangla_tech", level: 3 },
    ],
  },

  // 12 BBA courses (36 credits total; max_credits 40)
  {
    id: "BBA-101",
    program_id: "prog_bba",
    title: "Financial Accounting & Reporting",
    credits: 3,
    outcomes: "Prepare financial statements aligned with IFRS fundamentals.",
    skills: [
      { skill_id: "sk_accounting", level: 3 },
      { skill_id: "sk_excel", level: 2 },
    ],
  },
  {
    id: "BBA-105",
    program_id: "prog_bba",
    title: "Business Statistics & Quantitative Methods",
    credits: 3,
    outcomes: "Analyze business samples using regression and descriptive statistics.",
    skills: [
      { skill_id: "sk_stats", level: 2 },
      { skill_id: "sk_excel", level: 3 },
    ],
  },
  {
    id: "BBA-201",
    program_id: "prog_bba",
    title: "Corporate Finance & Valuation",
    credits: 3,
    outcomes: "Build cash-flow forecasts and capital budgeting models.",
    skills: [
      { skill_id: "sk_fin_model", level: 2 },
      { skill_id: "sk_audit", level: 2 },
    ],
  },
  {
    id: "BBA-204",
    program_id: "prog_bba",
    title: "Marketing Management & Consumer Insights",
    credits: 3,
    outcomes: "Design market surveys and positioning strategies.",
    skills: [
      { skill_id: "sk_market_res", level: 3 },
      { skill_id: "sk_dig_mkt", level: 2 },
    ],
  },
  {
    id: "BBA-210",
    program_id: "prog_bba",
    title: "Operations & Supply Chain Essentials",
    credits: 3,
    outcomes: "Manage inventory cycles, vendor RFQs, and KPI tracking.",
    skills: [
      { skill_id: "sk_supply_chain", level: 2 },
      { skill_id: "sk_procurement", level: 2 },
      { skill_id: "sk_ops_kpi", level: 2 },
    ],
  },
  {
    id: "BBA-301",
    program_id: "prog_bba",
    title: "Commercial Banking & Credit Operations",
    credits: 3,
    outcomes: "Assess SME creditworthiness and compliance rules.",
    skills: [
      { skill_id: "sk_credit_risk", level: 2 },
      { skill_id: "sk_aml", level: 2 },
    ],
  },
  {
    id: "BBA-305",
    program_id: "prog_bba",
    title: "Export-Import & RMG Trade Practice",
    credits: 3,
    outcomes: "Process Letters of Credit and apparel costing basics.",
    skills: [
      { skill_id: "sk_export_lc", level: 2 },
      { skill_id: "sk_merchandising", level: 2 },
    ],
  },
  {
    id: "BBA-310",
    program_id: "prog_bba",
    title: "Human Resource Management",
    credits: 3,
    outcomes: "Apply Bangladesh Labour Act concepts and recruitment workflows.",
    skills: [
      { skill_id: "sk_hr", level: 3 },
      { skill_id: "sk_compliance", level: 2 },
    ],
  },
  {
    id: "BBA-315",
    program_id: "prog_bba",
    title: "Enterprise Systems & Business Analytics",
    credits: 3,
    outcomes: "Query business tables and inspect ERP workflows.",
    skills: [
      { skill_id: "sk_erp", level: 2 },
      { skill_id: "sk_sql", level: 1 },
    ],
  },
  {
    id: "BBA-401",
    program_id: "prog_bba",
    title: "B2B Sales & Key Account Management",
    credits: 3,
    outcomes: "Structure enterprise sales pipelines and CRM follow-ups.",
    skills: [
      { skill_id: "sk_b2b_sales", level: 3 },
      { skill_id: "sk_crm", level: 2 },
    ],
  },
  {
    id: "BBA-405",
    program_id: "prog_bba",
    title: "Project & Product Planning",
    credits: 3,
    outcomes: "Coordinate cross-functional schedules and deliverables.",
    skills: [
      { skill_id: "sk_proj_mgmt", level: 2 },
      { skill_id: "sk_pm", level: 1 },
    ],
  },
  {
    id: "BBA-410",
    program_id: "prog_bba",
    title: "Bilingual Business Communication",
    credits: 3,
    outcomes: "Draft executive memos and client presentations in Bangla and English.",
    skills: [
      { skill_id: "sk_bi_comm", level: 3 },
      { skill_id: "sk_bangla_tech", level: 3 },
    ],
  },
];

// Candidate proposed courses for What-If Course Planner (F4)
export const PROPOSED_COURSE_CATALOG = [
  {
    id: "PROP-CSE-450",
    program_id: "prog_bsc_cse",
    title: "Cloud DevOps, TypeScript & CI/CD Lab",
    credits: 3,
    outcomes: "Build type-safe full-stack apps with TypeScript, Docker, AWS/GCP, and GitHub Actions CI/CD.",
    skills: [
      { skill_id: "sk_ts", level: 4 },
      { skill_id: "sk_docker", level: 3 },
      { skill_id: "sk_aws", level: 3 },
      { skill_id: "sk_cicd", level: 3 },
      { skill_id: "sk_rest", level: 3 },
      { skill_id: "sk_next", level: 3 },
    ],
  },
  {
    id: "PROP-CSE-455",
    program_id: "prog_bsc_cse",
    title: "Applied Data Engineering, BI & LLM Systems",
    credits: 3,
    outcomes: "Design ETL pipelines, Power BI dashboards, Kubernetes deploys, and grounded LLM workflows.",
    skills: [
      { skill_id: "sk_powerbi", level: 3 },
      { skill_id: "sk_etl", level: 3 },
      { skill_id: "sk_nlp", level: 3 },
      { skill_id: "sk_k8s", level: 3 },
      { skill_id: "sk_python", level: 4 },
    ],
  },
  {
    id: "PROP-CSE-499",
    program_id: "prog_bsc_cse",
    title: "Comprehensive Enterprise Cloud Residency (Over-Credit Test)",
    credits: 6,
    outcomes: "Intensive 6-credit residency exceeding the 40-credit cap to test credit-limit blocking.",
    skills: [
      { skill_id: "sk_k8s", level: 4 },
      { skill_id: "sk_sys_design", level: 4 },
    ],
  },
  {
    id: "PROP-BBA-450",
    program_id: "prog_bba",
    title: "Power BI, Digital Payments & E-Commerce Analytics",
    credits: 3,
    outcomes: "Build Power BI dashboards, track SEO/e-commerce funnels, and analyze MFS/FinTech KPIs.",
    skills: [
      { skill_id: "sk_powerbi", level: 3 },
      { skill_id: "sk_ecom", level: 3 },
      { skill_id: "sk_seo", level: 3 },
      { skill_id: "sk_fintech", level: 3 },
      { skill_id: "sk_sql", level: 3 },
    ],
  },
  {
    id: "PROP-BBA-455",
    program_id: "prog_bba",
    title: "RMG ESG Compliance & Lean Industrial Analytics",
    credits: 3,
    outcomes: "Lead apparel merchandising BOM costing, AQL quality audits, and factory ESG reporting.",
    skills: [
      { skill_id: "sk_merchandising", level: 4 },
      { skill_id: "sk_rmg_qa", level: 3 },
      { skill_id: "sk_compliance", level: 3 },
      { skill_id: "sk_excel", level: 4 },
    ],
  },
  {
    id: "PROP-BBA-499",
    program_id: "prog_bba",
    title: "Global Trade & Banking Immersion (Over-Credit Test)",
    credits: 6,
    outcomes: "6-credit immersion exceeding the 40-credit cap to test credit-limit blocking.",
    skills: [{ skill_id: "sk_credit_risk", level: 4 }],
  },
];

export const EMPLOYERS_SEED = [
  { id: "emp_01", name: "Padma Stack Software Ltd (Synthetic)", sector: "IT", district: "Dhaka" },
  { id: "emp_02", name: "BanglaCloud Systems (Synthetic)", sector: "IT", district: "Dhaka" },
  { id: "emp_03", name: "Chattogram Port Tech Solutions (Synthetic)", sector: "IT", district: "Chattogram" },
  { id: "emp_04", name: "Surma FinTech Labs (Synthetic)", sector: "Banking", district: "Dhaka" },
  { id: "emp_05", name: "Meghna Commercial Bank PLC (Synthetic)", sector: "Banking", district: "Dhaka" },
  { id: "emp_06", name: "Karnaphuli Islami Finance (Synthetic)", sector: "Banking", district: "Chattogram" },
  { id: "emp_07", name: "Shitalakshya Apparels Ltd (Synthetic)", sector: "Garments/RMG", district: "Gazipur" },
  { id: "emp_08", name: "Tongi Knitwear & Exports (Synthetic)", sector: "Garments/RMG", district: "Gazipur" },
  { id: "emp_09", name: "Bay Textile Group (Synthetic)", sector: "Garments/RMG", district: "Chattogram" },
  { id: "emp_10", name: "Delta Garments Sourcing (Synthetic)", sector: "Garments/RMG", district: "Dhaka" },
  { id: "emp_11", name: "DeshLink Telecom Ltd (Synthetic)", sector: "Telecom", district: "Dhaka" },
  { id: "emp_12", name: "Bengal Fiber & 5G Corp (Synthetic)", sector: "Telecom", district: "Dhaka" },
  { id: "emp_13", name: "HaatBazaar Digital Commerce (Synthetic)", sector: "E-Commerce", district: "Dhaka" },
  { id: "emp_14", name: "BazarExpress Logistics (Synthetic)", sector: "E-Commerce", district: "Gazipur" },
  { id: "emp_15", name: "PortCity Online Mart (Synthetic)", sector: "E-Commerce", district: "Chattogram" },
];

export interface SeedPosting {
  id: string;
  employer_id: string;
  title: string;
  text: string;
  days_ago: number;
  status: "approved" | "pending" | "needs_review" | "rejected";
  flags: string[];
  skills: Array<{
    skill_id: string;
    level: number;
    type: "required" | "preferred";
    evidence_sentence: string;
  }>;
}

export const POSTINGS_SEED: SeedPosting[] = [
  // IT (10 postings)
  {
    id: "post_01",
    employer_id: "emp_01",
    title: "Junior Full-Stack Engineer (Dhaka)",
    text: "Padma Stack Software is hiring a Junior Full-Stack Engineer in Banani, Dhaka. Required: working proficiency in TypeScript and React for client dashboards. Required: Node.js and REST API Design at working level. Preferred: Docker & Containers experience for local dev.",
    days_ago: 4,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_ts", level: 3, type: "required", evidence_sentence: "Required: working proficiency in TypeScript and React for client dashboards." },
      { skill_id: "sk_react", level: 3, type: "required", evidence_sentence: "Required: working proficiency in TypeScript and React for client dashboards." },
      { skill_id: "sk_node", level: 3, type: "required", evidence_sentence: "Required: Node.js and REST API Design at working level." },
      { skill_id: "sk_rest", level: 3, type: "required", evidence_sentence: "Required: Node.js and REST API Design at working level." },
      { skill_id: "sk_docker", level: 2, type: "preferred", evidence_sentence: "Preferred: Docker & Containers experience for local dev." },
    ],
  },
  {
    id: "post_02",
    employer_id: "emp_02",
    title: "Cloud & DevOps Associate",
    text: "BanglaCloud Systems seeks a Cloud & DevOps Associate. Must have working skills in Docker & Containers, CI/CD Pipelines with GitHub Actions, and Linux Administration. Cloud Computing (AWS/GCP) is required at working level. Kubernetes is preferred.",
    days_ago: 8,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_docker", level: 3, type: "required", evidence_sentence: "Must have working skills in Docker & Containers, CI/CD Pipelines with GitHub Actions, and Linux Administration." },
      { skill_id: "sk_cicd", level: 3, type: "required", evidence_sentence: "Must have working skills in Docker & Containers, CI/CD Pipelines with GitHub Actions, and Linux Administration." },
      { skill_id: "sk_linux", level: 3, type: "required", evidence_sentence: "Must have working skills in Docker & Containers, CI/CD Pipelines with GitHub Actions, and Linux Administration." },
      { skill_id: "sk_aws", level: 3, type: "required", evidence_sentence: "Cloud Computing (AWS/GCP) is required at working level." },
      { skill_id: "sk_k8s", level: 2, type: "preferred", evidence_sentence: "Kubernetes is preferred." },
    ],
  },
  {
    id: "post_03",
    employer_id: "emp_01",
    title: "Backend Python Engineer (Django / FastAPI)",
    text: "We need a Python developer for fintech APIs. Required: Python at advanced level, Django / FastAPI at working level, and SQL queries on PostgreSQL. Preferred: Automated Software Testing & QA and Git & Version Control.",
    days_ago: 12,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_python", level: 4, type: "required", evidence_sentence: "Required: Python at advanced level, Django / FastAPI at working level, and SQL queries on PostgreSQL." },
      { skill_id: "sk_django", level: 3, type: "required", evidence_sentence: "Required: Python at advanced level, Django / FastAPI at working level, and SQL queries on PostgreSQL." },
      { skill_id: "sk_sql", level: 3, type: "required", evidence_sentence: "Required: Python at advanced level, Django / FastAPI at working level, and SQL queries on PostgreSQL." },
      { skill_id: "sk_testing", level: 2, type: "preferred", evidence_sentence: "Preferred: Automated Software Testing & QA and Git & Version Control." },
      { skill_id: "sk_git", level: 3, type: "preferred", evidence_sentence: "Preferred: Automated Software Testing & QA and Git & Version Control." },
    ],
  },
  {
    id: "post_04",
    employer_id: "emp_03",
    title: "Frontend React / Next.js Developer (Chattogram)",
    text: "Chattogram Port Tech Solutions is recruiting a Frontend Developer. Required: TypeScript, React, and Next.js at working level. Preferred: UI/UX & Figma prototyping and REST API integration.",
    days_ago: 16,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_ts", level: 3, type: "required", evidence_sentence: "Required: TypeScript, React, and Next.js at working level." },
      { skill_id: "sk_react", level: 3, type: "required", evidence_sentence: "Required: TypeScript, React, and Next.js at working level." },
      { skill_id: "sk_next", level: 3, type: "required", evidence_sentence: "Required: TypeScript, React, and Next.js at working level." },
      { skill_id: "sk_uiux", level: 2, type: "preferred", evidence_sentence: "Preferred: UI/UX & Figma prototyping and REST API integration." },
      { skill_id: "sk_rest", level: 2, type: "preferred", evidence_sentence: "Preferred: UI/UX & Figma prototyping and REST API integration." },
    ],
  },
  {
    id: "post_05",
    employer_id: "emp_02",
    title: "AI & Data Platform Engineer",
    text: "Join our Dhaka AI squad. Required: Python, SQL, and LLM & Prompt Engineering at working level. Preferred: Data Engineering & ETL pipelines and Docker.",
    days_ago: 21,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_python", level: 3, type: "required", evidence_sentence: "Required: Python, SQL, and LLM & Prompt Engineering at working level." },
      { skill_id: "sk_sql", level: 3, type: "required", evidence_sentence: "Required: Python, SQL, and LLM & Prompt Engineering at working level." },
      { skill_id: "sk_nlp", level: 3, type: "required", evidence_sentence: "Required: Python, SQL, and LLM & Prompt Engineering at working level." },
      { skill_id: "sk_etl", level: 3, type: "preferred", evidence_sentence: "Preferred: Data Engineering & ETL pipelines and Docker." },
      { skill_id: "sk_docker", level: 2, type: "preferred", evidence_sentence: "Preferred: Data Engineering & ETL pipelines and Docker." },
    ],
  },
  {
    id: "post_06",
    employer_id: "emp_01",
    title: "QA Automation & Security Analyst",
    text: "Required: Software Testing & QA (Playwright/Selenium) at working level and Cybersecurity & OWASP testing basics. Preferred: CI/CD Pipelines.",
    days_ago: 25,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_testing", level: 3, type: "required", evidence_sentence: "Required: Software Testing & QA (Playwright/Selenium) at working level and Cybersecurity & OWASP testing basics." },
      { skill_id: "sk_cyber", level: 3, type: "required", evidence_sentence: "Required: Software Testing & QA (Playwright/Selenium) at working level and Cybersecurity & OWASP testing basics." },
      { skill_id: "sk_cicd", level: 2, type: "preferred", evidence_sentence: "Preferred: CI/CD Pipelines." },
    ],
  },
  {
    id: "post_07",
    employer_id: "emp_03",
    title: "সফটওয়্যার ডেভেলপার (JavaScript ও SQL)",
    text: "আমাদের ঢাকা অফিসে জুনিয়র ডেভেলপার প্রয়োজন। JavaScript এবং SQL কাজের দক্ষতা আবশ্যক (Required)। React এবং Git জানা থাকলে অগ্রাধিকার পাবেন।",
    days_ago: 28,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_js", level: 3, type: "required", evidence_sentence: "JavaScript এবং SQL কাজের দক্ষতা আবশ্যক (Required)।" },
      { skill_id: "sk_sql", level: 3, type: "required", evidence_sentence: "JavaScript এবং SQL কাজের দক্ষতা আবশ্যক (Required)।" },
      { skill_id: "sk_react", level: 2, type: "preferred", evidence_sentence: "React এবং Git জানা থাকলে অগ্রাধিকার পাবেন।" },
      { skill_id: "sk_git", level: 2, type: "preferred", evidence_sentence: "React এবং Git জানা থাকলে অগ্রাধিকার পাবেন।" },
    ],
  },
  {
    id: "post_08",
    employer_id: "emp_02",
    title: "Platform Reliability Engineer",
    text: "Required: Kubernetes, Docker, and Cloud Computing (AWS/GCP) at working to advanced level. Preferred: System Design.",
    days_ago: 45,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_k8s", level: 3, type: "required", evidence_sentence: "Required: Kubernetes, Docker, and Cloud Computing (AWS/GCP) at working to advanced level." },
      { skill_id: "sk_docker", level: 4, type: "required", evidence_sentence: "Required: Kubernetes, Docker, and Cloud Computing (AWS/GCP) at working to advanced level." },
      { skill_id: "sk_aws", level: 3, type: "required", evidence_sentence: "Required: Kubernetes, Docker, and Cloud Computing (AWS/GCP) at working to advanced level." },
      { skill_id: "sk_sys_design", level: 3, type: "preferred", evidence_sentence: "Preferred: System Design." },
    ],
  },
  {
    id: "post_09",
    employer_id: "emp_01",
    title: "Flutter Mobile Engineer",
    text: "Hiring Mobile App Dev (Flutter) at working level plus REST API Design. Preferred: Git & Version Control.",
    days_ago: 62,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_mobile", level: 3, type: "required", evidence_sentence: "Hiring Mobile App Dev (Flutter) at working level plus REST API Design." },
      { skill_id: "sk_rest", level: 3, type: "required", evidence_sentence: "Hiring Mobile App Dev (Flutter) at working level plus REST API Design." },
      { skill_id: "sk_git", level: 2, type: "preferred", evidence_sentence: "Preferred: Git & Version Control." },
    ],
  },
  {
    id: "post_10",
    employer_id: "emp_03",
    title: "Legacy PHP Developer (Expired >90d)",
    text: "Older posting from previous quarter: PHP / Laravel and SQL required.",
    days_ago: 115,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_php", level: 3, type: "required", evidence_sentence: "Older posting from previous quarter: PHP / Laravel and SQL required." },
      { skill_id: "sk_sql", level: 3, type: "required", evidence_sentence: "Older posting from previous quarter: PHP / Laravel and SQL required." },
    ],
  },

  // Banking & FinTech (8 postings)
  {
    id: "post_11",
    employer_id: "emp_04",
    title: "FinTech Business & Data Analyst",
    text: "Surma FinTech Labs requires SQL, Power BI & Dashboards, and Digital Payments & MFS domain knowledge at working level. Python Data Analysis is preferred.",
    days_ago: 6,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_sql", level: 3, type: "required", evidence_sentence: "Surma FinTech Labs requires SQL, Power BI & Dashboards, and Digital Payments & MFS domain knowledge at working level." },
      { skill_id: "sk_powerbi", level: 3, type: "required", evidence_sentence: "Surma FinTech Labs requires SQL, Power BI & Dashboards, and Digital Payments & MFS domain knowledge at working level." },
      { skill_id: "sk_fintech", level: 3, type: "required", evidence_sentence: "Surma FinTech Labs requires SQL, Power BI & Dashboards, and Digital Payments & MFS domain knowledge at working level." },
      { skill_id: "sk_data_analysis", level: 2, type: "preferred", evidence_sentence: "Python Data Analysis is preferred." },
    ],
  },
  {
    id: "post_12",
    employer_id: "emp_05",
    title: "Management Trainee — Credit & Risk",
    text: "Meghna Commercial Bank PLC seeks graduates with Credit Risk Analysis, AML / KYC Compliance, and Advanced Excel at working level. Financial Modeling is preferred.",
    days_ago: 10,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_credit_risk", level: 3, type: "required", evidence_sentence: "Meghna Commercial Bank PLC seeks graduates with Credit Risk Analysis, AML / KYC Compliance, and Advanced Excel at working level." },
      { skill_id: "sk_aml", level: 3, type: "required", evidence_sentence: "Meghna Commercial Bank PLC seeks graduates with Credit Risk Analysis, AML / KYC Compliance, and Advanced Excel at working level." },
      { skill_id: "sk_excel", level: 3, type: "required", evidence_sentence: "Meghna Commercial Bank PLC seeks graduates with Credit Risk Analysis, AML / KYC Compliance, and Advanced Excel at working level." },
      { skill_id: "sk_fin_model", level: 3, type: "preferred", evidence_sentence: "Financial Modeling is preferred." },
    ],
  },
  {
    id: "post_13",
    employer_id: "emp_04",
    title: "Payment Gateway Integration Engineer",
    text: "Required: TypeScript, Node.js, REST API Design, and Digital Payments & MFS security. Preferred: Cybersecurity & OWASP.",
    days_ago: 14,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_ts", level: 3, type: "required", evidence_sentence: "Required: TypeScript, Node.js, REST API Design, and Digital Payments & MFS security." },
      { skill_id: "sk_node", level: 3, type: "required", evidence_sentence: "Required: TypeScript, Node.js, REST API Design, and Digital Payments & MFS security." },
      { skill_id: "sk_rest", level: 3, type: "required", evidence_sentence: "Required: TypeScript, Node.js, REST API Design, and Digital Payments & MFS security." },
      { skill_id: "sk_fintech", level: 3, type: "required", evidence_sentence: "Required: TypeScript, Node.js, REST API Design, and Digital Payments & MFS security." },
      { skill_id: "sk_cyber", level: 3, type: "preferred", evidence_sentence: "Preferred: Cybersecurity & OWASP." },
    ],
  },
  {
    id: "post_14",
    employer_id: "emp_06",
    title: "Junior Internal Audit & IFRS Officer",
    text: "Required: Accounting & IFRS and Internal Audit & Risk at working level. Advanced Excel required. Preferred: Power BI & Dashboards.",
    days_ago: 19,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_accounting", level: 3, type: "required", evidence_sentence: "Required: Accounting & IFRS and Internal Audit & Risk at working level." },
      { skill_id: "sk_audit", level: 3, type: "required", evidence_sentence: "Required: Accounting & IFRS and Internal Audit & Risk at working level." },
      { skill_id: "sk_excel", level: 3, type: "required", evidence_sentence: "Advanced Excel required." },
      { skill_id: "sk_powerbi", level: 2, type: "preferred", evidence_sentence: "Preferred: Power BI & Dashboards." },
    ],
  },
  {
    id: "post_15",
    employer_id: "emp_05",
    title: "Corporate Banking Relationship Associate",
    text: "Required: B2B Sales & Key Accounts, Financial Modeling, and Business Communication in Bangla and English. Preferred: CRM & Customer Success.",
    days_ago: 36,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_b2b_sales", level: 3, type: "required", evidence_sentence: "Required: B2B Sales & Key Accounts, Financial Modeling, and Business Communication in Bangla and English." },
      { skill_id: "sk_fin_model", level: 3, type: "required", evidence_sentence: "Required: B2B Sales & Key Accounts, Financial Modeling, and Business Communication in Bangla and English." },
      { skill_id: "sk_bi_comm", level: 3, type: "required", evidence_sentence: "Required: B2B Sales & Key Accounts, Financial Modeling, and Business Communication in Bangla and English." },
      { skill_id: "sk_crm", level: 2, type: "preferred", evidence_sentence: "Preferred: CRM & Customer Success." },
    ],
  },
  {
    id: "post_16",
    employer_id: "emp_04",
    title: "Core Banking Java Developer",
    text: "Required: Java (Spring Boot) and SQL at advanced level. Preferred: Docker & Containers.",
    days_ago: 52,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_java", level: 4, type: "required", evidence_sentence: "Required: Java (Spring Boot) and SQL at advanced level." },
      { skill_id: "sk_sql", level: 4, type: "required", evidence_sentence: "Required: Java (Spring Boot) and SQL at advanced level." },
      { skill_id: "sk_docker", level: 2, type: "preferred", evidence_sentence: "Preferred: Docker & Containers." },
    ],
  },
  {
    id: "post_17",
    employer_id: "emp_06",
    title: "ব্যাংকিং অ্যানালিস্ট (Excel ও AML)",
    text: "চট্টগ্রাম শাখায় ক্রেডিট ও অ্যানালিটিক্স অফিসার নিয়োগ। Advanced Excel ও AML / KYC Compliance দক্ষতা বাধ্যতামূলক। Power BI জানা থাকলে বাড়তি সুবিধা।",
    days_ago: 22,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_excel", level: 3, type: "required", evidence_sentence: "Advanced Excel ও AML / KYC Compliance দক্ষতা বাধ্যতামূলক।" },
      { skill_id: "sk_aml", level: 3, type: "required", evidence_sentence: "Advanced Excel ও AML / KYC Compliance দক্ষতা বাধ্যতামূলক।" },
      { skill_id: "sk_powerbi", level: 2, type: "preferred", evidence_sentence: "Power BI জানা থাকলে বাড়তি সুবিধা।" },
    ],
  },
  {
    id: "post_18",
    employer_id: "emp_05",
    title: "Archive Compliance Clerk (Expired >90d)",
    text: "Expired posting: Accounting & IFRS required.",
    days_ago: 130,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_accounting", level: 2, type: "required", evidence_sentence: "Expired posting: Accounting & IFRS required." },
    ],
  },

  // Garments / RMG (8 postings)
  {
    id: "post_19",
    employer_id: "emp_07",
    title: "Assistant Merchandiser (Knitwear, Gazipur)",
    text: "Shitalakshya Apparels needs an Assistant Merchandiser. Required: RMG Merchandising, Export-Import & L/C, and Advanced Excel at working level. Preferred: Supply Chain Management.",
    days_ago: 5,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_merchandising", level: 3, type: "required", evidence_sentence: "Required: RMG Merchandising, Export-Import & L/C, and Advanced Excel at working level." },
      { skill_id: "sk_export_lc", level: 3, type: "required", evidence_sentence: "Required: RMG Merchandising, Export-Import & L/C, and Advanced Excel at working level." },
      { skill_id: "sk_excel", level: 3, type: "required", evidence_sentence: "Required: RMG Merchandising, Export-Import & L/C, and Advanced Excel at working level." },
      { skill_id: "sk_supply_chain", level: 2, type: "preferred", evidence_sentence: "Preferred: Supply Chain Management." },
    ],
  },
  {
    id: "post_20",
    employer_id: "emp_08",
    title: "Industrial Engineering & Quality Officer",
    text: "Tongi Knitwear & Exports requires RMG Quality & IE (AQL/Lean), Operations KPI Tracking, and Advanced Excel. Preferred: Power BI & Dashboards.",
    days_ago: 11,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_rmg_qa", level: 3, type: "required", evidence_sentence: "Tongi Knitwear & Exports requires RMG Quality & IE (AQL/Lean), Operations KPI Tracking, and Advanced Excel." },
      { skill_id: "sk_ops_kpi", level: 3, type: "required", evidence_sentence: "Tongi Knitwear & Exports requires RMG Quality & IE (AQL/Lean), Operations KPI Tracking, and Advanced Excel." },
      { skill_id: "sk_excel", level: 3, type: "required", evidence_sentence: "Tongi Knitwear & Exports requires RMG Quality & IE (AQL/Lean), Operations KPI Tracking, and Advanced Excel." },
      { skill_id: "sk_powerbi", level: 2, type: "preferred", evidence_sentence: "Preferred: Power BI & Dashboards." },
    ],
  },
  {
    id: "post_21",
    employer_id: "emp_09",
    title: "ESG & Social Compliance Executive (Chattogram)",
    text: "Required: Factory ESG & Compliance and HR & Talent Acquisition (Bangladesh Labour Act). Preferred: Bangla & English Documentation.",
    days_ago: 18,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_compliance", level: 3, type: "required", evidence_sentence: "Required: Factory ESG & Compliance and HR & Talent Acquisition (Bangladesh Labour Act)." },
      { skill_id: "sk_hr", level: 3, type: "required", evidence_sentence: "Required: Factory ESG & Compliance and HR & Talent Acquisition (Bangladesh Labour Act)." },
      { skill_id: "sk_bangla_tech", level: 3, type: "preferred", evidence_sentence: "Preferred: Bangla & English Documentation." },
    ],
  },
  {
    id: "post_22",
    employer_id: "emp_10",
    title: "Apparel ERP & Sourcing Coordinator",
    text: "Required: ERP Systems (SAP/Odoo), Procurement & Vendor Mgmt, and RMG Merchandising. Preferred: SQL basics.",
    days_ago: 27,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_erp", level: 3, type: "required", evidence_sentence: "Required: ERP Systems (SAP/Odoo), Procurement & Vendor Mgmt, and RMG Merchandising." },
      { skill_id: "sk_procurement", level: 3, type: "required", evidence_sentence: "Required: ERP Systems (SAP/Odoo), Procurement & Vendor Mgmt, and RMG Merchandising." },
      { skill_id: "sk_merchandising", level: 3, type: "required", evidence_sentence: "Required: ERP Systems (SAP/Odoo), Procurement & Vendor Mgmt, and RMG Merchandising." },
      { skill_id: "sk_sql", level: 2, type: "preferred", evidence_sentence: "Preferred: SQL basics." },
    ],
  },
  {
    id: "post_23",
    employer_id: "emp_07",
    title: "Commercial & L/C Officer",
    text: "Required: Export-Import & L/C and Supply Chain Management at working level. Preferred: Accounting & IFRS.",
    days_ago: 41,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_export_lc", level: 3, type: "required", evidence_sentence: "Required: Export-Import & L/C and Supply Chain Management at working level." },
      { skill_id: "sk_supply_chain", level: 3, type: "required", evidence_sentence: "Required: Export-Import & L/C and Supply Chain Management at working level." },
      { skill_id: "sk_accounting", level: 2, type: "preferred", evidence_sentence: "Preferred: Accounting & IFRS." },
    ],
  },
  {
    id: "post_24",
    employer_id: "emp_08",
    title: "গার্মেন্টস কোয়ালিটি ও কমপ্লায়েন্স কো-অর্ডিনেটর",
    text: "গাজীপুর ফ্যাক্টরিতে RMG Quality & IE এবং Factory ESG & Compliance জানা এক্সিকিউটিভ প্রয়োজন। Advanced Excel আবশ্যক।",
    days_ago: 15,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_rmg_qa", level: 3, type: "required", evidence_sentence: "গাজীপুর ফ্যাক্টরিতে RMG Quality & IE এবং Factory ESG & Compliance জানা এক্সিকিউটিভ প্রয়োজন।" },
      { skill_id: "sk_compliance", level: 3, type: "required", evidence_sentence: "গাজীপুর ফ্যাক্টরিতে RMG Quality & IE এবং Factory ESG & Compliance জানা এক্সিকিউটিভ প্রয়োজন।" },
      { skill_id: "sk_excel", level: 3, type: "required", evidence_sentence: "Advanced Excel আবশ্যক।" },
    ],
  },
  {
    id: "post_25",
    employer_id: "emp_09",
    title: "Production Data Analyst (RMG)",
    text: "Required: Power BI & Dashboards and Advanced Excel for line efficiency tracking. Preferred: Python.",
    days_ago: 55,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_powerbi", level: 3, type: "required", evidence_sentence: "Required: Power BI & Dashboards and Advanced Excel for line efficiency tracking." },
      { skill_id: "sk_excel", level: 4, type: "required", evidence_sentence: "Required: Power BI & Dashboards and Advanced Excel for line efficiency tracking." },
      { skill_id: "sk_python", level: 2, type: "preferred", evidence_sentence: "Preferred: Python." },
    ],
  },
  {
    id: "post_26",
    employer_id: "emp_10",
    title: "Old Fabric Sourcing Post (Expired >90d)",
    text: "Expired posting: Procurement & Vendor Mgmt.",
    days_ago: 105,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_procurement", level: 3, type: "required", evidence_sentence: "Expired posting: Procurement & Vendor Mgmt." },
    ],
  },

  // Telecom (6 postings)
  {
    id: "post_27",
    employer_id: "emp_11",
    title: "NOC & Network Operations Engineer",
    text: "DeshLink Telecom needs NOC engineers. Required: Networking & TCP/IP, Telecom Core & 4G/5G, and Linux Administration. Preferred: Python scripting.",
    days_ago: 7,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_network", level: 3, type: "required", evidence_sentence: "Required: Networking & TCP/IP, Telecom Core & 4G/5G, and Linux Administration." },
      { skill_id: "sk_telecom", level: 3, type: "required", evidence_sentence: "Required: Networking & TCP/IP, Telecom Core & 4G/5G, and Linux Administration." },
      { skill_id: "sk_linux", level: 3, type: "required", evidence_sentence: "Required: Networking & TCP/IP, Telecom Core & 4G/5G, and Linux Administration." },
      { skill_id: "sk_python", level: 2, type: "preferred", evidence_sentence: "Preferred: Python scripting." },
    ],
  },
  {
    id: "post_28",
    employer_id: "emp_12",
    title: "Telecom BI & Churn Analyst",
    text: "Required: SQL, Power BI & Dashboards, and Data Analysis & Pandas at working level. Preferred: Machine Learning.",
    days_ago: 13,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_sql", level: 3, type: "required", evidence_sentence: "Required: SQL, Power BI & Dashboards, and Data Analysis & Pandas at working level." },
      { skill_id: "sk_powerbi", level: 3, type: "required", evidence_sentence: "Required: SQL, Power BI & Dashboards, and Data Analysis & Pandas at working level." },
      { skill_id: "sk_data_analysis", level: 3, type: "required", evidence_sentence: "Required: SQL, Power BI & Dashboards, and Data Analysis & Pandas at working level." },
      { skill_id: "sk_ml", level: 2, type: "preferred", evidence_sentence: "Preferred: Machine Learning." },
    ],
  },
  {
    id: "post_29",
    employer_id: "emp_11",
    title: "Cloud Core Infrastructure Specialist",
    text: "Required: Kubernetes, Docker & Containers, Cloud Computing (AWS/GCP), and Cybersecurity & OWASP.",
    days_ago: 24,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_k8s", level: 3, type: "required", evidence_sentence: "Required: Kubernetes, Docker & Containers, Cloud Computing (AWS/GCP), and Cybersecurity & OWASP." },
      { skill_id: "sk_docker", level: 3, type: "required", evidence_sentence: "Required: Kubernetes, Docker & Containers, Cloud Computing (AWS/GCP), and Cybersecurity & OWASP." },
      { skill_id: "sk_aws", level: 3, type: "required", evidence_sentence: "Required: Kubernetes, Docker & Containers, Cloud Computing (AWS/GCP), and Cybersecurity & OWASP." },
      { skill_id: "sk_cyber", level: 3, type: "required", evidence_sentence: "Required: Kubernetes, Docker & Containers, Cloud Computing (AWS/GCP), and Cybersecurity & OWASP." },
    ],
  },
  {
    id: "post_30",
    employer_id: "emp_12",
    title: "Enterprise B2B Telecom Account Manager",
    text: "Required: B2B Sales & Key Accounts and Project Management. Preferred: CRM & Customer Success.",
    days_ago: 38,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_b2b_sales", level: 3, type: "required", evidence_sentence: "Required: B2B Sales & Key Accounts and Project Management." },
      { skill_id: "sk_proj_mgmt", level: 3, type: "required", evidence_sentence: "Required: B2B Sales & Key Accounts and Project Management." },
      { skill_id: "sk_crm", level: 2, type: "preferred", evidence_sentence: "Preferred: CRM & Customer Success." },
    ],
  },
  {
    id: "post_31",
    employer_id: "emp_11",
    title: "Digital Product Owner (Telecom App)",
    text: "Required: Product Management, Agile & Scrum, and UI/UX & Figma. Preferred: Digital Payments & MFS.",
    days_ago: 48,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_pm", level: 3, type: "required", evidence_sentence: "Required: Product Management, Agile & Scrum, and UI/UX & Figma." },
      { skill_id: "sk_agile", level: 3, type: "required", evidence_sentence: "Required: Product Management, Agile & Scrum, and UI/UX & Figma." },
      { skill_id: "sk_uiux", level: 2, type: "required", evidence_sentence: "Required: Product Management, Agile & Scrum, and UI/UX & Figma." },
      { skill_id: "sk_fintech", level: 2, type: "preferred", evidence_sentence: "Preferred: Digital Payments & MFS." },
    ],
  },
  {
    id: "post_32",
    employer_id: "emp_12",
    title: "Legacy Billing Analyst (Expired >90d)",
    text: "Expired posting: SQL and Advanced Excel.",
    days_ago: 100,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_sql", level: 2, type: "required", evidence_sentence: "Expired posting: SQL and Advanced Excel." },
      { skill_id: "sk_excel", level: 2, type: "required", evidence_sentence: "Expired posting: SQL and Advanced Excel." },
    ],
  },

  // E-Commerce (8 postings, including pending/review samples)
  {
    id: "post_33",
    employer_id: "emp_13",
    title: "E-Commerce Growth & SEO Specialist",
    text: "HaatBazaar Digital Commerce is hiring. Required: E-Commerce Operations, SEO & Growth Analytics, and Digital Marketing. Preferred: Power BI & Dashboards.",
    days_ago: 3,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_ecom", level: 3, type: "required", evidence_sentence: "Required: E-Commerce Operations, SEO & Growth Analytics, and Digital Marketing." },
      { skill_id: "sk_seo", level: 3, type: "required", evidence_sentence: "Required: E-Commerce Operations, SEO & Growth Analytics, and Digital Marketing." },
      { skill_id: "sk_dig_mkt", level: 3, type: "required", evidence_sentence: "Required: E-Commerce Operations, SEO & Growth Analytics, and Digital Marketing." },
      { skill_id: "sk_powerbi", level: 2, type: "preferred", evidence_sentence: "Preferred: Power BI & Dashboards." },
    ],
  },
  {
    id: "post_34",
    employer_id: "emp_13",
    title: "Marketplace Backend & Search Engineer",
    text: "Required: TypeScript, Next.js, Node.js, and MongoDB / NoSQL. Preferred: Cloud Computing (AWS/GCP) and CI/CD Pipelines.",
    days_ago: 9,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_ts", level: 3, type: "required", evidence_sentence: "Required: TypeScript, Next.js, Node.js, and MongoDB / NoSQL." },
      { skill_id: "sk_next", level: 3, type: "required", evidence_sentence: "Required: TypeScript, Next.js, Node.js, and MongoDB / NoSQL." },
      { skill_id: "sk_node", level: 3, type: "required", evidence_sentence: "Required: TypeScript, Next.js, Node.js, and MongoDB / NoSQL." },
      { skill_id: "sk_nosql", level: 3, type: "required", evidence_sentence: "Required: TypeScript, Next.js, Node.js, and MongoDB / NoSQL." },
      { skill_id: "sk_aws", level: 2, type: "preferred", evidence_sentence: "Preferred: Cloud Computing (AWS/GCP) and CI/CD Pipelines." },
      { skill_id: "sk_cicd", level: 2, type: "preferred", evidence_sentence: "Preferred: Cloud Computing (AWS/GCP) and CI/CD Pipelines." },
    ],
  },
  {
    id: "post_35",
    employer_id: "emp_14",
    title: "Last-Mile Logistics & Ops Analyst (Gazipur)",
    text: "BazarExpress Logistics needs an Ops Analyst. Required: Supply Chain Management, Operations KPI Tracking, and Advanced Excel. Preferred: SQL.",
    days_ago: 17,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_supply_chain", level: 3, type: "required", evidence_sentence: "Required: Supply Chain Management, Operations KPI Tracking, and Advanced Excel." },
      { skill_id: "sk_ops_kpi", level: 3, type: "required", evidence_sentence: "Required: Supply Chain Management, Operations KPI Tracking, and Advanced Excel." },
      { skill_id: "sk_excel", level: 3, type: "required", evidence_sentence: "Required: Supply Chain Management, Operations KPI Tracking, and Advanced Excel." },
      { skill_id: "sk_sql", level: 2, type: "preferred", evidence_sentence: "Preferred: SQL." },
    ],
  },
  {
    id: "post_36",
    employer_id: "emp_15",
    title: "ই-কমার্স ও ডিজিটাল মার্কেটিং এক্সিকিউটিভ",
    text: "পোর্টসিটি অনলাইন মার্টে E-Commerce Operations এবং Digital Marketing দক্ষতা আবশ্যক। SEO ও Market Research জানা থাকলে অগ্রাধিকার।",
    days_ago: 20,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_ecom", level: 3, type: "required", evidence_sentence: "পোর্টসিটি অনলাইন মার্টে E-Commerce Operations এবং Digital Marketing দক্ষতা আবশ্যক।" },
      { skill_id: "sk_dig_mkt", level: 3, type: "required", evidence_sentence: "পোর্টসিটি অনলাইন মার্টে E-Commerce Operations এবং Digital Marketing দক্ষতা আবশ্যক।" },
      { skill_id: "sk_seo", level: 2, type: "preferred", evidence_sentence: "SEO ও Market Research জানা থাকলে অগ্রাধিকার।" },
      { skill_id: "sk_market_res", level: 2, type: "preferred", evidence_sentence: "SEO ও Market Research জানা থাকলে অগ্রাধিকার।" },
    ],
  },
  {
    id: "post_37",
    employer_id: "emp_13",
    title: "Data & BI Reporting Analyst",
    text: "Required: SQL, Power BI & Dashboards, and Data Analysis & Pandas. Preferred: Data Engineering & ETL.",
    days_ago: 33,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_sql", level: 3, type: "required", evidence_sentence: "Required: SQL, Power BI & Dashboards, and Data Analysis & Pandas." },
      { skill_id: "sk_powerbi", level: 3, type: "required", evidence_sentence: "Required: SQL, Power BI & Dashboards, and Data Analysis & Pandas." },
      { skill_id: "sk_data_analysis", level: 3, type: "required", evidence_sentence: "Required: SQL, Power BI & Dashboards, and Data Analysis & Pandas." },
      { skill_id: "sk_etl", level: 2, type: "preferred", evidence_sentence: "Preferred: Data Engineering & ETL." },
    ],
  },
  {
    id: "post_38",
    employer_id: "emp_14",
    title: "Merchant Acquisition & CRM Lead",
    text: "Required: CRM & Customer Success, B2B Sales & Key Accounts, and Digital Payments & MFS. Preferred: Project Management.",
    days_ago: 50,
    status: "approved",
    flags: [],
    skills: [
      { skill_id: "sk_crm", level: 3, type: "required", evidence_sentence: "Required: CRM & Customer Success, B2B Sales & Key Accounts, and Digital Payments & MFS." },
      { skill_id: "sk_b2b_sales", level: 3, type: "required", evidence_sentence: "Required: CRM & Customer Success, B2B Sales & Key Accounts, and Digital Payments & MFS." },
      { skill_id: "sk_fintech", level: 2, type: "required", evidence_sentence: "Required: CRM & Customer Success, B2B Sales & Key Accounts, and Digital Payments & MFS." },
      { skill_id: "sk_proj_mgmt", level: 2, type: "preferred", evidence_sentence: "Preferred: Project Management." },
    ],
  },
  {
    id: "post_39",
    employer_id: "emp_15",
    title: "Junior Software Engineer (Pending Review)",
    text: "Looking for a Junior Software Engineer with TypeScript, Docker, and SQL at working level. Preferred: CI/CD Pipelines.",
    days_ago: 2,
    status: "pending",
    flags: [],
    skills: [
      { skill_id: "sk_ts", level: 3, type: "required", evidence_sentence: "Looking for a Junior Software Engineer with TypeScript, Docker, and SQL at working level." },
      { skill_id: "sk_docker", level: 3, type: "required", evidence_sentence: "Looking for a Junior Software Engineer with TypeScript, Docker, and SQL at working level." },
      { skill_id: "sk_sql", level: 3, type: "required", evidence_sentence: "Looking for a Junior Software Engineer with TypeScript, Docker, and SQL at working level." },
      { skill_id: "sk_cicd", level: 2, type: "preferred", evidence_sentence: "Preferred: CI/CD Pipelines." },
    ],
  },
  {
    id: "post_40",
    employer_id: "emp_14",
    title: "Entry-Level Architect Intern (Flagged Review)",
    text: "Entry-level intern needed. Must have expert level 5 Kubernetes and System Design. Male only.",
    days_ago: 1,
    status: "needs_review",
    flags: ["unrealistic_entry_level", "gender_restriction"],
    skills: [
      { skill_id: "sk_k8s", level: 5, type: "required", evidence_sentence: "Must have expert level 5 Kubernetes and System Design." },
      { skill_id: "sk_sys_design", level: 5, type: "required", evidence_sentence: "Must have expert level 5 Kubernetes and System Design." },
    ],
  },
];

export const DISTRICTS = ["Dhaka", "Gazipur", "Chattogram", "Sylhet", "Rajshahi", "Khulna"];

export function generateStudentsSeed() {
  const students: Array<{
    id: string;
    pseudonym: string;
    program_id: string;
    district: string;
    consent_outcomes: number;
    consent_coach: number;
    skills: Array<{ skill_id: string; level: number; source: string }>;
  }> = [];

  for (let i = 1; i <= 40; i++) {
    const num = String(i).padStart(3, "0");
    const id = `stu_${num}`;
    const pseudonym = `Student-${num}`;
    const program_id = i <= 22 ? "prog_bsc_cse" : "prog_bba";
    const district = DISTRICTS[(i - 1) % DISTRICTS.length];
    const consent_outcomes = i === 19 || i === 38 ? 0 : 1;
    const consent_coach = 1;

    let skills: Array<{ skill_id: string; level: number; source: string }>;
    if (i === 4) {
      // Student-004: specifically highlighted in F6 & F7
      skills = [
        { skill_id: "sk_js", level: 3, source: "coursework" },
        { skill_id: "sk_react", level: 2, source: "coursework" },
        { skill_id: "sk_sql", level: 3, source: "coursework" },
        { skill_id: "sk_python", level: 2, source: "coursework" },
        { skill_id: "sk_node", level: 2, source: "project" },
        { skill_id: "sk_git", level: 2, source: "coursework" },
        { skill_id: "sk_ts", level: 1, source: "self_study" },
        { skill_id: "sk_rest", level: 2, source: "coursework" },
      ];
    } else if (program_id === "prog_bsc_cse") {
      skills = [
        { skill_id: "sk_js", level: 2 + (i % 2), source: "coursework" },
        { skill_id: "sk_sql", level: 2 + (i % 2), source: "coursework" },
        { skill_id: "sk_python", level: 2 + (i % 3 === 0 ? 1 : 0), source: "coursework" },
        { skill_id: "sk_react", level: 1 + (i % 3), source: "project" },
        { skill_id: "sk_git", level: 2, source: "coursework" },
        { skill_id: "sk_node", level: 1 + (i % 2), source: "coursework" },
        { skill_id: "sk_ts", level: i % 4 === 0 ? 2 : 1, source: "self_study" },
        { skill_id: "sk_docker", level: i % 5 === 0 ? 2 : 0, source: "self_study" },
      ].filter((s) => s.level > 0);
    } else {
      skills = [
        { skill_id: "sk_excel", level: 2 + (i % 2), source: "coursework" },
        { skill_id: "sk_accounting", level: 3, source: "coursework" },
        { skill_id: "sk_bi_comm", level: 3, source: "coursework" },
        { skill_id: "sk_dig_mkt", level: 1 + (i % 2), source: "project" },
        { skill_id: "sk_supply_chain", level: 2, source: "coursework" },
        { skill_id: "sk_credit_risk", level: 1 + (i % 2), source: "coursework" },
        { skill_id: "sk_powerbi", level: i % 3 === 0 ? 2 : 0, source: "self_study" },
      ].filter((s) => s.level > 0);
    }

    students.push({
      id,
      pseudonym,
      program_id,
      district,
      consent_outcomes,
      consent_coach,
      skills,
    });
  }
  return students;
}

export function generateOutcomesSeed() {
  const outcomes: Array<{
    id: string;
    student_id: string;
    cohort_group: string;
    status: "employed" | "further_study" | "unemployed" | "no_response";
    months_to_job: number | null;
    days_ago: number;
  }> = [];

  // 80 graduate outcomes across 2024 and 2025 cohorts, including a small group (<5) for privacy testing
  let idx = 1;
  // 44 outcomes for BSc CSE 2025 Cohort (students 1..22, 2 waves or split cleanly)
  for (let i = 1; i <= 22; i++) {
    const stuId = `stu_${String(i).padStart(3, "0")}`;
    // Wave 1: BSc CSE 2025 Main
    const group = i <= 18 ? "BSc CSE — Dhaka Main" : "BSc CSE — Robotics Track (Small)";
    const status1 =
      i % 6 === 0
        ? "further_study"
        : i % 5 === 0
          ? "unemployed"
          : i === 17
            ? "no_response"
            : "employed";
    outcomes.push({
      id: `out_${String(idx++).padStart(3, "0")}`,
      student_id: stuId,
      cohort_group: group,
      status: status1,
      months_to_job: status1 === "employed" ? 1 + (i % 5) : null,
      days_ago: 90 + i,
    });

    // Wave 2: BSc CSE 2024 Alumni
    const status2 = i % 7 === 0 ? "further_study" : i % 4 === 0 ? "unemployed" : "employed";
    outcomes.push({
      id: `out_${String(idx++).padStart(3, "0")}`,
      student_id: stuId,
      cohort_group: "BSc CSE — 2024 Alumni",
      status: status2,
      months_to_job: status2 === "employed" ? 2 + (i % 4) : null,
      days_ago: 220 + i,
    });
  }

  // 36 outcomes for BBA (students 23..40, 2 waves)
  for (let i = 23; i <= 40; i++) {
    const stuId = `stu_${String(i).padStart(3, "0")}`;
    const status1 = i % 5 === 0 ? "further_study" : i % 3 === 0 ? "unemployed" : "employed";
    outcomes.push({
      id: `out_${String(idx++).padStart(3, "0")}`,
      student_id: stuId,
      cohort_group: "BBA — Dhaka NU Cohort",
      status: status1,
      months_to_job: status1 === "employed" ? 2 + (i % 5) : null,
      days_ago: 75 + i,
    });

    const status2 = i % 6 === 0 ? "further_study" : i % 4 === 0 ? "unemployed" : "employed";
    outcomes.push({
      id: `out_${String(idx++).padStart(3, "0")}`,
      student_id: stuId,
      cohort_group: "BBA — 2024 Alumni",
      status: status2,
      months_to_job: status2 === "employed" ? 1 + (i % 6) : null,
      days_ago: 200 + i,
    });
  }

  return outcomes;
}
