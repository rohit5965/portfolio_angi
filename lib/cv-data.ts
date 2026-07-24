export interface ExperienceItem {
  company: string
  role: string
  location: string
  period: string
  highlights: string[]
  tags: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  location: string
  period: string
}

export interface CertificationItem {
  title: string
  issuer: string
  detail?: string
}

export interface ResumeData {
  name: string
  title: string
  tagline: string
  summary: string
  contact: {
    email: string
    phone: string
    location: string
    github: string
    linkedin: string
  }
  metrics: {
    label: string
    value: string
    description: string
  }[]
  skills: {
    category: string
    items: string[]
  }[]
  experience: ExperienceItem[]
  education: EducationItem[]
  certifications: CertificationItem[]
}

export const RESUME_DATA: ResumeData = {
  name: "Angi Shah",
  title: "SAP ABAP & Full-Stack Engineer",
  tagline: "Building scalable enterprise ERP solutions & modern AI-driven web systems",
  summary: "Results-driven Software Engineer with hands-on experience at Capgemini delivering enterprise-grade SAP solutions (OO-ABAP, ALV Grid Reports, Smartforms, BAPIs, BADIs, SAP HANA) and full-stack SaaS modules using Rust, React.js, Next.js, and Node.js. Adept in requirement analysis, database query optimization, SDLC automation, and high-performance system design.",
  contact: {
    email: "shahangi1811@gmail.com",
    phone: "+91 9316144503",
    location: "Surat / Mumbai, India",
    github: "https://github.com/angishah",
    linkedin: "https://linkedin.com/in/angishah-20bbbb1b1"
  },
  metrics: [
    {
      label: "Reporting Efficiency",
      value: "40%",
      description: "Reduction in manual reporting effort via interactive OO-ABAP ALV grid systems"
    },
    {
      label: "Query Optimization",
      value: "60%",
      description: "Runtime performance improvement on complex SAP SQL query & index analysis"
    },
    {
      label: "Critical Defect SLA",
      value: "95%",
      description: "SLA compliance on 25+ resolved production incidents using advanced debugging"
    },
    {
      label: "Outputs & Forms",
      value: "30%",
      description: "Rework reduction across 8+ enhanced Adobe Forms and Smartforms"
    }
  ],
  skills: [
    {
      category: "SAP ABAP Core & Enterprise",
      items: ["OO-ABAP", "Classical ABAP", "ALV Grid Reports", "Module Pool", "Enhancement Framework", "BAdIs", "User Exits", "BAPIs"]
    },
    {
      category: "SAP HANA & Database",
      items: ["ABAP on HANA", "CDS Views", "AMDP", "HANA SQLScript", "Open SQL", "Native SQL", "Logical DBs", "Performance Tuning"]
    },
    {
      category: "Full-Stack Web & Cloud",
      items: ["Rust", "React.js", "Next.js", "TypeScript", "Node.js", "Python", "Tailwind CSS", "REST/SOAP API"]
    },
    {
      category: "Forms, Integration & DevOps",
      items: ["SAP Smart Forms", "Adobe Forms", "SAPscript", "IDocs Inbound/Outbound", "STMS Transport", "SAP GUI", "Agile/Scrum"]
    }
  ],
  experience: [
    {
      company: "Capgemini",
      role: "Software Engineer – SAP ABAP Developer",
      location: "Mumbai, Maharashtra, India",
      period: "December 2024 – Present",
      highlights: [
        "Designed and developed custom ALV Grid Reports using CL_GUI_ALV_GRID class with interactive sorting, filtering, and drill-down functionality, reducing manual business reporting effort by 40%.",
        "Created and enhanced SAP Smartforms and SAPscript layouts for invoice, delivery note, and purchase order outputs, ensuring compliance with enterprise client business standards.",
        "Implemented BAdIs and User Exits to extend standard SAP functionality in SD, MM, and FI modules without modifying core SAP objects, maintaining total upgrade compatibility.",
        "Conducted thorough ABAP Debugging and root cause analysis to resolve 25+ critical production incidents within strict SLA timelines, boosting system stability.",
        "Performed SQL query optimization and index analysis to resolve performance bottlenecks in long-running ABAP programs, achieving up to 60% runtime improvement.",
        "Managed transport requests across DEV, QA, and PRD landscapes using STMS, ensuring controlled and auditable code deployments."
      ],
      tags: ["OO-ABAP", "SAP HANA", "ALV Grid", "BAPI/BADI", "Smartforms", "STMS", "Agile"]
    },
    {
      company: "Fuzzy Cloud",
      role: "Software Developer",
      location: "Ahmedabad, Gujarat, India",
      period: "September 2023 – June 2024",
      highlights: [
        "Engineered full-stack web features using Rust, React.js, and JavaScript for high-throughput SaaS product modules.",
        "Built responsive client dashboards, real-time UI components, and resilient RESTful microservice API endpoints.",
        "Optimized frontend bundle sizes and state management workflows for complex data tables."
      ],
      tags: ["Rust", "React.js", "JavaScript", "REST APIs", "SaaS", "Node.js"]
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology, Information Technology",
      institution: "Charotar University of Science and Technology (CHARUSAT)",
      location: "Gujarat, India",
      period: "2021 – 2024"
    },
    {
      degree: "Diploma, Computer Engineering",
      institution: "Bhailalbhai and Bhikhabhai Institute of Technology (BBIT)",
      location: "Gujarat, India",
      period: "2018 – 2021"
    }
  ],
  certifications: [
    {
      title: "RISE with SAP Methodology — Keeping the Core of ERP Clean",
      issuer: "SAP Official",
      detail: "Clean core architecture, extension frameworks, and SAP S/4HANA cloud migration strategies."
    },
    {
      title: "Introducing the RISE with SAP Methodology for SAP Partners",
      issuer: "SAP Official",
      detail: "Enterprise SAP transformation methodologies and cloud adoption frameworks."
    },
    {
      title: "SAP ABAP on HANA Certification",
      issuer: "Enterprise SAP",
      detail: "CDS Views, AMDP, SQLScript optimization, and in-memory database acceleration."
    }
  ]
}
