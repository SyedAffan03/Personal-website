export const links = {
  email: 'affan302003@gmail.com',
  phone: '+90 536 524 18 97',
  github: 'https://github.com/SyedAffan03',
  linkedin: 'https://linkedin.com/in/syed-affan-bin-rehan-6b669426a',
  cv: './assets/Syed-Affan-Resume.pdf',
};
const code = (dir) => `https://github.com/SyedAffan03/Personal-website/tree/main/mini-projects/${dir}`;

export const experience = [
  { role: 'Software Engineering Intern, Full Stack', org: 'Xclusive Solutions, Karachi', when: 'Oct 2025 to Feb 2026', points: [
    'Cut manual document processing time by about 30% by automating Delivery Challan and Invoice templates in Odoo 17.',
    'Built backend workflows and templates for end-to-end finance automation.',
    'Validated REST API integrations between ERP modules with Postman.',
    'Wrote PostgreSQL queries to store, retrieve and reconcile financial records.',
    'Took part in sprint planning, code reviews and documentation in an Agile team.',
  ] },
  { role: 'IT Engineering Intern', org: 'Sui Southern Gas Company, Karachi', when: 'Jul 2024 to Aug 2024', points: [
    'Supported IT infrastructure upgrades across enterprise systems, improving reliability and uptime.',
    'Analysed performance metrics and recommended hardware and software optimisations.',
    'Supported enterprise networking, end users and corporate software operations.',
  ] },
];

export const projects = [
  { name: 'Bug Tracker Dashboard', when: '2025', repo: 'BugTrackerDashboard',
    text: 'Role-based bug tracking for testers, developers and managers, secured with JWT, with live counts of open, in-progress and resolved bugs.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'] },
  { name: 'Smart Inventory System', when: '2025', repo: 'smart-inventory-system',
    text: 'Responsive stock management with real-time create, update and delete, plus search and filtering.',
    stack: ['React', 'Node.js', 'MongoDB'] },
  { name: 'Team Task Visualizer', when: '2025', repo: 'team-task-visualizer',
    text: 'Drag-and-drop Kanban board with assignees, due dates and priority tags.',
    stack: ['React', 'Drag and drop'] },
  { name: 'Health Vend', when: '2024 to 2025', label: 'Final year project',
    text: 'A smart vending machine that recommends food from a user’s BMI and weight goal. The working prototype was deployed in a public wellness setting.',
    stack: ['Python', 'Arduino Mega 2560', 'IoT'] },
];

export const roles = ['All roles', 'AI Engineer', 'Junior Developer', 'Backend', '.NET', 'Database', 'Oracle'];

export const minis = [
  { name: 'Document question retriever', roles: ['AI Engineer', 'Junior Developer'], demo: 'search',
    text: 'BM25 ranking, the retrieval step of a RAG system, written in Python without libraries and mirrored in the demo here.',
    stack: ['Python', 'Information retrieval'], href: code('ai-document-retriever') },
  { name: 'Role-based REST API', roles: ['Backend', 'Junior Developer'],
    text: 'Express API with hashed passwords, JWT sign-in and separate permissions for managers and testers.',
    stack: ['Node.js', 'Express', 'JWT'], href: code('jwt-rbac-api') },
  { name: 'Task Web API', roles: ['.NET', 'Backend'],
    text: 'A minimal ASP.NET Core service with validation and correct HTTP status codes.',
    stack: ['C#', '.NET 8'], href: code('dotnet-task-api') },
  { name: 'Finance ledger schema', roles: ['Database', 'Backend'],
    text: 'Constraints, indexes, a reconciliation view and a window-function report for invoices and payments.',
    stack: ['PostgreSQL', 'SQL'], href: code('postgres-ledger') },
  { name: 'Invoice package', roles: ['Oracle', 'Database'],
    text: 'A PL/SQL package with an audit trigger and error handling for invoice status changes.',
    stack: ['Oracle', 'PL/SQL'], href: code('oracle-invoice-plsql') },
  { name: 'Freelance quote calculator', roles: ['Junior Developer'], demo: 'quote',
    text: 'Turns hours, rate, discount and tax into a client total, with unit tests.',
    stack: ['JavaScript', 'React'], href: code('freelance-quote') },
];

export const skills = {
  'Frontend': ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Bootstrap', 'Responsive design', 'Drag-and-drop UI'],
  'Backend and APIs': ['Node.js', 'Express.js', 'REST API design', 'JWT', 'Role-based access', 'Python'],
  'Databases': ['MongoDB', 'PostgreSQL', 'SQL', 'Database design', 'Data reconciliation'],
  'ERP and automation': ['Odoo 17 customisation', 'Document templates', 'Workflow automation'],
  'AI and data': ['Machine learning', 'Deep learning', 'NLP', 'Data analysis'],
  'Tools and practice': ['Git and GitHub', 'Postman', 'Agile / Scrum', 'Code review', 'UML (StarUML)', 'Microsoft Project'],
};

export const horizon = [
  { name: 'AI agents and MCP', text: 'Language models that call tools and APIs to finish multi-step work.', base: 'REST APIs and workflow automation' },
  { name: 'Retrieval-augmented generation', text: 'Grounding model answers in a company’s own documents, with evaluation.', base: 'NLP study and database work' },
  { name: 'Edge AI and TinyML', text: 'Running small models on devices, close to the sensors.', base: 'Health Vend and embedded systems' },
  { name: 'Cloud, containers and CI/CD', text: 'Docker, automated testing and repeatable deployments.', base: 'Git pull-request workflow' },
  { name: 'Network automation and zero trust', text: 'Configuring networks in code and verifying every request.', base: 'Computer networks and IT support' },
];
