import {
  Award, BarChart3, BriefcaseBusiness, ClipboardCheck, FileCheck2, FileText, Landmark,
  MessageCircle, Network, ScanSearch, ShieldCheck, Sparkles, UsersRound, Wallet
} from 'lucide-react';

export const personal = {
  name: 'Syed Aktaruzzaman Anik',
  title: 'Senior Executive, Human Resources',
  company: 'Workspace Infotech Limited',
  location: 'Dhaka, Bangladesh',
  phone: '+880 1943 701093',
  phoneAlt: '+880 1977 974816',
  email: 'aktaruzzamansyed@gmail.com',
  linkedin: 'https://linkedin.com/in/aktaruzzamananik',
  cv: '/Syed_Aktaruzzaman_Anik_CV.pdf',
  headline: 'Performance Management · Recruitment & Selection · HR Operations',
  positioning:
    'I run day-to-day HR for 60+ employees across 8 departments at Workspace Infotech Limited, a Dhaka software company: quarterly performance reviews, hiring, attendance and leave, Labour Act compliance, and the HR documentation behind government projects and e-GP tenders.'
};

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Impact', href: '#impact' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' }
];

export const heroStats = [
  { value: '5+', label: 'Years in HR' },
  { value: '60+', label: 'Employees supported' },
  { value: '2025', label: 'Employee of the Year' }
];

export const about = [
  'I am an HR professional with 5+ years across performance management, recruitment and selection, HR operations and employee relations, in IT/software, e-commerce and business-operations environments.',
  'At WSIT I coordinate quarterly performance reviews, build KPI-driven appraisal tracking and attendance risk-tier dashboards used in monthly leadership reporting, and prepare the HR side of government project and e-GP tender submissions. I work with the Bangladesh Labour Act 2006 (as amended) and Labour Rules 2015 every day.'
];

export const aboutFacts = [
  { label: 'Current role', value: 'Senior Executive, Human Resources — WSIT (since June 2026)' },
  { label: 'Focus', value: 'Performance management, recruitment, HR operations' },
  { label: 'Education', value: 'MBA in HRM, University of Liberal Arts Bangladesh' },
  { label: 'Languages', value: 'Bangla (native) · English (professional)' }
];

export const experiences = [
  {
    role: 'Senior Executive, Human Resources', company: 'Workspace Infotech Limited', period: 'June 2026 – Present', place: 'Nikunja-2, Khilkhet, Dhaka', type: 'Current',
    bullets: [
      'Support management with performance appraisal coordination, policy implementation and structured HR process control.',
      'Build and maintain KPI-driven appraisal tracking and workforce analytics, including attendance risk-tier and behavioural risk-matrix reporting used in monthly leadership reporting.',
      'Manage daily HR operations, employee relations, attendance, leave, recruitment coordination and HR documentation across 8 departments.',
      'Prepare HR documentation for government projects and e-GP tenders — key-personnel CVs, manpower lists, experience and compliance documents — and support e-GP portal submissions.',
      'Contribute to funding proposals for the EARN Innovation Grant (Department of Youth Development, NEET youth programme) on ICT and youth-livelihood initiatives.'
    ]
  },
  {
    role: 'Human Resources Executive', company: 'Workspace Infotech Limited', period: 'January 2024 – June 2026', place: 'Nikunja-2, Khilkhet, Dhaka', type: 'Growth',
    bullets: [
      'Coordinated quarterly performance reviews for 60+ employees and supported 5+ HR policies, including increment structure and attendance compliance.',
      'Coordinated hiring and onboarding for 50+ technical and non-technical employees at an average 2-week time-to-hire.',
      'Developed digital attendance and leave tracking practices and resolved 50+ employee concerns.',
      'Managed offboarding for 15+ employees with exit documentation, clearance tracking and handover coordination.'
    ]
  },
  {
    role: 'Human Resources Associate', company: 'Chaldal', period: 'May 2022 – December 2023', place: 'Dhaka', type: 'Operations',
    bullets: [
      'Managed hiring coordination for 30+ roles.',
      'Drafted and supported implementation of 10+ SOPs to improve HR workflow and consistency.',
      'Audited 100+ employee records to maintain HRIS accuracy and documentation compliance.'
    ]
  },
  {
    role: 'HR Executive', company: 'MarGen Limited', period: 'March 2021 – May 2022', place: 'Dhaka', type: 'Foundation',
    bullets: [
      'Coordinated onboarding and work assignments for 15+ hires.',
      'Monitored conduct and underperformance cases and assisted recruitment for 20+ roles.',
      'Resolved employee queries through follow-up and stakeholder coordination.'
    ]
  }
];

export const expertise = [
  { icon: Network, title: 'Performance Management', text: 'Quarterly reviews, KPI-driven appraisal tracking, team-lead coordination and management performance summaries.' },
  { icon: UsersRound, title: 'Recruitment & Onboarding', text: 'Requisitions, sourcing, screening, interview scheduling, offers, joining formalities and new-hire follow-up.' },
  { icon: BriefcaseBusiness, title: 'HR Operations', text: 'Employee lifecycle, records, letters, confirmation, promotion and separation documentation across 8 departments.' },
  { icon: Wallet, title: 'Payroll & Attendance', text: 'Attendance and leave records, late/deduction tracking, salary-structure documentation and payroll inputs.' },
  { icon: ShieldCheck, title: 'Labour Law & Compliance', text: 'Bangladesh Labour Act 2006 (as amended), Labour Rules 2015, disciplinary documentation and audit-ready files.' },
  { icon: Landmark, title: 'Government Tenders & e-GP', text: 'Key-personnel CVs, manpower lists, experience and compliance documents, and e-GP portal submissions.' },
  { icon: BarChart3, title: 'HR Analytics & Reporting', text: 'Attendance risk-tier and behavioural risk-matrix dashboards, HR MIS and monthly leadership reports.' },
  { icon: MessageCircle, title: 'Employee Relations', text: 'Grievance handling, confidential case follow-up, well-being check-ins and policy communication.' }
];

export const tools = ['Google Workspace', 'MS Excel', 'Power BI', 'Chart.js', 'Jibble', 'Zoho Recruit', 'HRIS / ERP', 'e-GP portal', 'Google AI Studio'];

export const impact = [
  { value: '60+', label: 'Employees supported', text: 'Day-to-day HR operations across 8 departments at a software company.' },
  { value: '50+', label: 'Hires onboarded', text: 'Technical and non-technical roles at WSIT, at an average 2-week time-to-hire.' },
  { value: '5+', label: 'HR policies implemented', text: 'Including increment structure and attendance compliance, with senior leadership.' },
  { value: '10+', label: 'SOPs drafted', text: 'HR workflow SOPs written and rolled out at Chaldal.' },
  { value: '100+', label: 'Employee records audited', text: 'HRIS accuracy and documentation compliance at Chaldal.' },
  { value: '15+', label: 'Offboardings managed', text: 'Exit documentation, clearance tracking and handover coordination.' }
];

export const projects = [
  { title: 'Government Projects & e-GP Tenders', icon: Landmark, status: 'Ongoing at WSIT',
    text: 'The HR side of government bids: key-personnel CVs, manpower lists, experience certificates and compliance documents, prepared to tender requirements and submitted through the e-GP portal.',
    tags: ['e-GP', 'Tender documents', 'Key personnel', 'Compliance'] },
  { title: 'EARN Innovation Grant Proposals', icon: FileText, status: '2026 submissions',
    text: 'Funding proposals for the EARN Innovation Grant (Department of Youth Development) for NEET youth — ICT and youth-livelihood concepts, budgets, partner structure and portal submission.',
    tags: ['Proposal writing', 'NEET youth', 'ICT', 'Budgeting'] },
  { title: 'Performance360 — 360° Appraisal System', icon: ScanSearch, status: 'Prototype · pilot proposed for 2027',
    text: 'Designed and prototyped a 360° appraisal system: role-based score weights, evidence required for extreme ratings, reviewer conflict flags, HR moderation, PIP tracking and employee sign-off.',
    tags: ['360° review', 'KPI design', 'React prototype', 'Google AI Studio'] },
  { title: 'KPI & Attendance Risk Dashboards', icon: BarChart3, status: 'In use at WSIT',
    text: 'KPI-driven appraisal tracking with attendance risk-tiering and a behavioural risk matrix, used in monthly leadership reporting.',
    tags: ['KPI', 'Attendance', 'Power BI / Excel', 'Leadership reporting'] },
  { title: 'HR Documentation & Compliance Library', icon: FileCheck2, status: 'WSIT',
    text: 'Appointment, confirmation, experience, NOC and show-cause letters, office orders, policies and SOPs — kept audit-ready and aligned with the Labour Act.',
    tags: ['Letters', 'Policies', 'SOPs', 'Records'] },
  { title: 'Attendance, Leave & Payroll Inputs', icon: ClipboardCheck, status: 'WSIT',
    text: 'Digital attendance and leave tracking with approval checks, late/deduction tracking and monthly payroll input preparation.',
    tags: ['Attendance', 'Leave', 'Payroll inputs'] }
];

export const education = [
  { title: 'MBA in Human Resource Management', meta: 'University of Liberal Arts Bangladesh · July 2023 – September 2025 · CGPA 3.22' },
  { title: 'BSS in Media Studies & Journalism (Public Relations)', meta: 'University of Liberal Arts Bangladesh · 2017 – 2021 · CGPA 3.01 · Minor: Business Administration' }
];

export const certifications = [
  { icon: Wallet, title: 'Payroll Management Masterclass', meta: 'ENSDI · 3-week practical training · November 2026' },
  { icon: Sparkles, title: 'AI for HR Professionals', meta: 'ENSDI · 2026' },
  { icon: ClipboardCheck, title: 'Project Management (Scrum & Agile)', meta: 'Professional training certificate · 2025' },
  { icon: FileText, title: 'Strategic Thinking', meta: 'Arizona State University via Coursera · in progress' }
];

export const awards = [
  { icon: Award, title: 'Employee of the Year 2025', meta: 'Workspace Infotech Limited' },
  { icon: Award, title: 'Q1 Best Performer', meta: 'Workspace Infotech Limited · January – April 2025' }
];
