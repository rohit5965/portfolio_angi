export interface Project {
  id: string
  title: string
  subtitle: string
  category: 'Enterprise ERP' | 'SaaS Platform' | 'Full-Stack Web' | 'E-Commerce'
  featured: boolean
  problem: string
  solution: string
  techStack: string[]
  features: string[]
  impact: string[]
  architecture: {
    frontend: string
    backend: string
    database: string
    integration: string
  }
  codeSnippet: {
    language: string
    filename: string
    code: string
  }
  simpleAiExplanation: string
  technicalAiExplanation: string
}

export const PROJECTS_DATA: Project[] = [
  {
    id: "atomic-electrical",
    title: "Atomic Electrical",
    subtitle: "Industrial Electrical Component Catalog & ERP Dispatch Suite",
    category: "Enterprise ERP",
    featured: true,
    problem: "Electrical component suppliers managed over 15,000 inventory items across multiple warehouses using fragmented manual logs, causing severe latency in procurement quotes, order processing errors, and zero real-time inventory visibility.",
    solution: "Architected a unified digital catalog and automated SAP SD/MM dispatch system featuring real-time inventory sync, parametric component searching, automated invoice generation via Smartforms, and ALV dispatch tracking.",
    techStack: ["OO-ABAP", "React.js", "Node.js", "SAP SD/MM", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Parametric search engine handling 15,000+ high-voltage industrial SKUs",
      "Automated SAP BAPI integration for order processing & inventory locking",
      "Interactive ALV Grid report for warehouse dispatch status & SLA monitoring",
      "Custom Adobe Forms / Smartforms for automated invoice & delivery notes",
      "Multi-tenant quotation builder with dynamic price tiering"
    ],
    impact: [
      "Reduced order quotation processing time from 4 hours to under 2 minutes",
      "Achieved 99.4% stock sync accuracy across 3 regional distribution hubs",
      "Eliminated 40% of manual data entry work for logistics operators"
    ],
    architecture: {
      frontend: "React 18 + Tailwind CSS custom component catalog",
      backend: "Node.js REST API with OAuth2 authentication",
      database: "PostgreSQL & SAP HANA In-Memory Database",
      integration: "SAP RFC / BAPI_SALESORDER_CREATE & Custom OO-ABAP ALV Grids"
    },
    codeSnippet: {
      language: "abap",
      filename: "ZCL_ATOMIC_DISPATCH_ALV.abap",
      code: `CLASS zcl_atomic_dispatch_alv DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    METHODS:
      fetch_dispatch_data IMPORTING iv_vbeln TYPE vbeln_va EXPORTING et_outtab TYPE ztt_dispatch_grid,
      display_alv_grid CHANGING ct_outtab TYPE ztt_dispatch_grid.
ENDCLASS.

CLASS zcl_atomic_dispatch_alv IMPLEMENTATION.
  METHOD fetch_dispatch_data.
    SELECT k~vbeln, k~kunnr, p~posnr, p~matnr, p~kweng, p~vrkme, w~lgort
      FROM vbak AS k
      INNER JOIN vbap AS p ON k~vbeln = p~vbeln
      LEFT OUTER JOIN mard AS w ON p~matnr = w~matnr
      WHERE k~vbeln = @iv_vbeln
      INTO CORRESPONDING FIELDS OF TABLE @et_outtab.
  ENDMETHOD.
ENDCLASS.`
    },
    simpleAiExplanation: "Atomic Electrical is a fast digital catalog and warehouse manager for heavy electrical equipment. It lets buyers find complex items instantly while automatically creating official SAP orders and delivery invoices behind the scenes.",
    technicalAiExplanation: "A hybrid full-stack enterprise platform combining a React frontend for high-concurrency component filtering with a Node.js API gateway connected via SAP BAPIs to OO-ABAP backend modules. Handles real-time inventory locking, custom ALV reporting grids, and automated SAP Smartform PDF invoice streams."
  },
  {
    id: "md-chemprint",
    title: "MD Chemprint",
    subtitle: "Chemical Industry Batch Printing & Regulatory Compliance Suite",
    category: "Enterprise ERP",
    featured: true,
    problem: "Chemical print manufacturing facilities faced stringent regulatory audits demanding exact batch lineage, hazard label printing compliance, and automated quality certificate generation without slowing down packaging lines.",
    solution: "Designed a high-reliability batch printing and SAP PP/MM compliance interface that dynamically pulls batch inspection results, automatically formats GHS hazard labels using SAP Adobe Forms, and records auditable print logs.",
    techStack: ["SAP ABAP", "Adobe Forms", "SAP Smartforms", "BAdI Extensions", "REST APIs", "SQLScript"],
    features: [
      "Dynamic GHS hazard pictograms rendering inside Adobe Forms layouts",
      "Automated SAP Quality Management (QM) certificate of analysis generation",
      "BAdI implementation in MM/PP modules for automated print triggers upon batch release",
      "Real-time printer queue status board with error fallback mechanisms",
      "Audit log tracking with STMS transport governance"
    ],
    impact: [
      "100% regulatory compliance rate on chemical batch exports across EU/US markets",
      "30% reduction in label redesign rework via modular Adobe Forms layouts",
      "Zero packaging line halts caused by manual certificate generation delays"
    ],
    architecture: {
      frontend: "SAP GUI / Fiori Launchpad Custom Transaction",
      backend: "OO-ABAP Class Hierarchy & BAdI Extensions",
      database: "SAP HANA with optimized CDS Views",
      integration: "Adobe Document Services (ADS) & SAP Smartforms engine"
    },
    codeSnippet: {
      language: "abap",
      filename: "ZCL_CHEMPRINT_BADI_HANDLER.abap",
      code: `METHOD if_ex_mch1_auth_check~check_authority.
  " Check chemical batch status before authorizing print release
  DATA: ls_batch TYPE mch1,
        lv_adbl  TYPE fpname VALUE 'ZCHEM_PRINT_GHS'.

  SELECT SINGLE * FROM mch1 INTO @ls_batch WHERE matnr = @i_matnr AND charg = @i_charg.
  IF sy-subrc = 0 AND ls_batch-zustd = 'RELEASED'.
    CALL FUNCTION 'FP_JOB_OPEN' CHANGING ie_outputparams = ls_outputparams.
    " Render GHS Adobe Form payload
    CALL FUNCTION 'FP_FUNCTION_MODULE_NAME'
      EXPORTING i_name = lv_adbl
      IMPORTING e_funlname = lv_fm_name.
  ENDIF.
ENDMETHOD.`
    },
    simpleAiExplanation: "MD Chemprint makes sure chemical products get printed with the exact right warning labels and safety test certificates automatically as soon as a chemical batch passes quality inspection.",
    technicalAiExplanation: "Enterprise SAP PP/QM integration leveraging BAdI hooks (`MCH1_AUTH_CHECK`) and Adobe Document Services. Automatically extracts quality inspection parameters, maps them to dynamic Adobe Form XML schematics, and sends high-resolution label print streams to industrial thermal printers."
  },
  {
    id: "diamond-manufacturing-system",
    title: "Diamond Manufacturing System",
    subtitle: "High-Precision Rough-to-Polished Diamond Tracking & Yield Suite",
    category: "Full-Stack Web",
    featured: true,
    problem: "Diamond cutting and polishing factories in Surat faced significant inventory loss and yield calculation discrepancies due to legacy manual ledger tracking across multi-stage artisan workflows (marking, sawing, blocking, polishing).",
    solution: "Engineered a high-performance web tracking suite powered by a Rust backend microservice and a ultra-responsive React dashboard for micro-carat weight verification, stage progression, and live yield analysis.",
    techStack: ["Rust", "React.js", "TypeScript", "Node.js", "PostgreSQL", "WebSockets"],
    features: [
      "Sub-milligram weight verification algorithm with automated tolerance check",
      "Real-time laser scanner & balance scale integration via WebSockets",
      "Artisan yield dashboard displaying individual cutting precision & diamond loss metrics",
      "Interactive 3D diamond facet inspection viewer preview",
      "Role-based security for high-value vault inventory transfers"
    ],
    impact: [
      "Tracked over 50,000 carats of rough diamonds with 99.98% weight reconciliation accuracy",
      "Cut inventory audit processing time from 3 days to 15 minutes",
      "Improved factory yield utilization by 4.2% through real-time artisan analytics"
    ],
    architecture: {
      frontend: "React 18 + TypeScript + WebSockets for scale input",
      backend: "Rust (Actix-web) high-speed microservices",
      database: "PostgreSQL with row-level security & temporal tables",
      integration: "RS-232 / WebSocket hardware scale communication gateway"
    },
    codeSnippet: {
      language: "rust",
      filename: "diamond_yield.rs",
      code: `use actix_web::{web, HttpResponse, Responder};
use serde::{Deserialize, Serialize};

#[derive(Deserialize, Serialize)]
pub struct CaratLog {
    pub rough_weight_ct: f64,
    pub polished_weight_ct: f64,
    pub diamond_id: String,
}

pub async fn calculate_yield(log: web::Json<CaratLog>) -> impl Responder {
    let yield_percentage = (log.polished_weight_ct / log.rough_weight_ct) * 100.0;
    let variance = log.rough_weight_ct - log.polished_weight_ct;
    
    HttpResponse::Ok().json(serde_json::json!({
        "diamond_id": log.diamond_id,
        "yield_pct": format!("{:.2}%", yield_percentage),
        "variance_ct": variance,
        "status": if yield_percentage > 45.0 { "OPTIMAL" } else { "ATTENTION_REQUIRED" }
    }))
}`
    },
    simpleAiExplanation: "This system tracks valuable diamonds through every step of cutting and polishing in Surat. It plugs directly into digital scales so every tiny fraction of a carat is accounted for without room for human error.",
    technicalAiExplanation: "A high-concurrency Rust and React application built for micro-carat precision. Communicates with hardware measuring devices via WebSockets, calculates instant mathematical yield matrices, and maintains immutable audit trails for vault operations."
  },
  {
    id: "wiselayne-pdf-selling",
    title: "Wiselayne PDF Selling Website",
    subtitle: "Digital Content E-Commerce Marketplace & Automated License Delivery",
    category: "E-Commerce",
    featured: true,
    problem: "Educators and technical content creators lacked a streamlined, secure platform to sell high-value technical PDFs, e-books, and study resources without suffering from illegal copy sharing or cumbersome manual download links.",
    solution: "Built a sleek e-commerce website with instant digital checkout, automated dynamic PDF watermarking (buyer email & timestamp embedded on each page), secure expiring AWS S3 download URLs, and sales analytics.",
    techStack: ["Next.js", "TypeScript", "Node.js", "Stripe API", "AWS S3", "Tailwind CSS"],
    features: [
      "Instant checkout integration with automated payment webhook handlers",
      "Server-side PDF watermarking engine applying customer-specific anti-piracy tags",
      "Time-limited signed download links via AWS CloudFront / S3",
      "Real-time revenue, conversion rate, and popular download analytics",
      "SEO-optimized product showcase landing pages with Instant Preview"
    ],
    impact: [
      "Processed 10,000+ digital transactions with 0 file delivery failures",
      "99.8% customer satisfaction score on instantaneous post-checkout delivery",
      "Reduced content piracy reports by 85% thanks to dynamic PDF stamping"
    ],
    architecture: {
      frontend: "Next.js App Router + Tailwind CSS glassmorphism UI",
      backend: "Next.js Server Actions & Node.js PDF Stamping Engine",
      database: "MongoDB / PostgreSQL with Prisma ORM",
      integration: "Stripe Checkout Webhooks & AWS S3 Presigned URLs"
    },
    codeSnippet: {
      language: "typescript",
      filename: "route.ts",
      code: `import { NextResponse } from 'next/server';
import { PDFDocument, rgb } from 'pdf-lib';
import { getS3Object, uploadWatermarkedPDF } from '@/lib/s3';

export async function POST(req: Request) {
  const { pdfId, customerEmail, orderId } = await req.json();
  const pdfBytes = await getS3Object(pdfId);
  const pdfDoc = await PDFDocument.load(pdfBytes);
  
  const pages = pdfDoc.getPages();
  pages.forEach(page => {
    page.drawText(\`Licensed to \${customerEmail} | Order #\${orderId}\`, {
      x: 30, y: 15, size: 9, color: rgb(0.5, 0.5, 0.5)
    });
  });
  
  const stampedBytes = await pdfDoc.save();
  const downloadUrl = await uploadWatermarkedPDF(stampedBytes, orderId);
  return NextResponse.json({ downloadUrl });
}`
    },
    simpleAiExplanation: "Wiselayne is an online store for buying e-books and study PDFs. As soon as you buy a document, it stamps your email on the pages to prevent piracy and gives you an instant secure download link.",
    technicalAiExplanation: "A full-stack Next.js e-commerce app utilizing Node `pdf-lib` to dynamically modify document byte arrays during order webhook execution, generating encrypted CloudFront presigned links for secure digital asset delivery."
  },
  {
    id: "bloomerio-learning",
    title: "Bloomerio Learning Platform",
    subtitle: "Scalable EdTech Platform with Interactive Video Streaming & AI Tutor",
    category: "SaaS Platform",
    featured: true,
    problem: "Students struggled with traditional video-only online courses due to lack of interactive coding practice, structured progress milestones, and immediate assistance when getting stuck on technical assignments.",
    solution: "Engineered Bloomerio, a feature-rich EdTech SaaS application featuring adaptive course paths, HLS video playback with timestamped note-taking, interactive code runner, and an embedded Gemini AI tutor.",
    techStack: ["Next.js", "React.js", "TypeScript", "Gemini API", "Node.js", "Tailwind CSS"],
    features: [
      "Adaptive learning curriculum with chapter quizzes and certificate generation",
      "Interactive coding terminal playground for hands-on practice",
      "Gemini AI study assistant for instant code debugging & concept summaries",
      "HLS adaptive video streaming with auto-bookmarking & speed control",
      "Community discussion forums with upvoting & instructor verified answers"
    ],
    impact: [
      "Over 15,000 active learners with an 84% course completion rate",
      "50% decrease in instructor support tickets due to instant Gemini AI tutor responses",
      "Sub-second page load speeds with SSR rendering and Next.js Image optimization"
    ],
    architecture: {
      frontend: "Next.js 14 App Router + Tailwind CSS UI",
      backend: "Node.js API Gateway + Serverless Edge Functions",
      database: "PostgreSQL & Redis for session & course state",
      integration: "Gemini 1.5 Pro API & Mux HLS Video Streaming"
    },
    codeSnippet: {
      language: "typescript",
      filename: "ai-tutor.ts",
      code: `import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function askAiTutor(studentCode: string, question: string) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const prompt = \`You are an expert tutor on Bloomerio.
Student Code:
\${studentCode}

Student Question:
\${question}

Provide a encouraging, clear, line-by-line explanation without giving away the exact solution directly.\`;

  const result = await model.generateContent(prompt);
  return result.response.text();
}`
    },
    simpleAiExplanation: "Bloomerio is an online learning platform for tech skills. It lets students watch lessons, run real code in their browser, and ask a built-in AI tutor whenever they need help with homework.",
    technicalAiExplanation: "A modern Next.js 14 App Router EdTech platform leveraging Gemini API for contextual AI tutoring, Mux HLS video streaming, client-side code execution sandbox, and serverless API endpoints."
  }
]
