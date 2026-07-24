'use client'

import { useState } from 'react'
import { Code2, Copy, Check, FileCode } from 'lucide-react'

interface CodeSample {
  id: string
  title: string
  language: string
  filename: string
  description: string
  code: string
}

const CODE_SAMPLES: CodeSample[] = [
  {
    id: 'abap-alv',
    title: 'OO-ABAP ALV Grid Report',
    language: 'abap',
    filename: 'ZCL_GUI_ALV_DISPATCH_REPORT.abap',
    description: 'Custom OO-ABAP report reducing manual reporting effort by 40% using CL_GUI_ALV_GRID class with sorting, filtering & event handlers.',
    code: `*----------------------------------------------------------------------*
*  OO-ABAP Interactive ALV Grid Report Engine
*  Developer: Angi Shah @ Capgemini
*----------------------------------------------------------------------*
CLASS zcl_dispatch_alv_handler DEFINITION FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    TYPES: BEGIN OF ty_alv_out,
             vbeln TYPE vbeln_va,
             kunnr TYPE kunnr,
             name1 TYPE name1_gp,
             posnr TYPE posnr_va,
             matnr TYPE matnr,
             kweng TYPE kweng,
             status TYPE char20,
           END OF ty_alv_out,
           tt_alv_out TYPE STANDARD TABLE OF ty_alv_out WITH DEFAULT KEY.

    METHODS:
      build_fieldcat EXPORTING et_fieldcat TYPE lvc_t_fcat,
      display_alv CHANGING ct_outtab TYPE tt_alv_out.
ENDCLASS.

CLASS zcl_dispatch_alv_handler IMPLEMENTATION.
  METHOD display_alv.
    DATA: lo_container TYPE REF TO cl_gui_custom_container,
          lo_alv_grid  TYPE REF TO cl_gui_alv_grid,
          lt_fcat      TYPE lvc_t_fcat.

    me->build_fieldcat( IMPORTING et_fieldcat = lt_fcat ).

    CREATE OBJECT lo_alv_grid
      EXPORTING i_parent = cl_gui_container=>screen0.

    CALL METHOD lo_alv_grid->set_table_for_first_display
      CHANGING
        it_outtab                     = ct_outtab
        it_fieldcatalog               = lt_fcat
      EXCEPTIONS
        invalid_parameter_combination = 1
        program_error                 = 2.
  ENDMETHOD.
ENDCLASS.`
  },
  {
    id: 'rust-service',
    title: 'Rust Microservice (Carat Tracking)',
    language: 'rust',
    filename: 'diamond_vault_scale.rs',
    description: 'Actix-web microservice processing WebSocket hardware scale metrics for diamond manufacturing yield verification.',
    code: `//----------------------------------------------------------------------
// High-Precision Diamond Micro-Carat Calculation Microservice
// Language: Rust (Actix-Web + Tokio)
//----------------------------------------------------------------------
use actix_web::{web, App, HttpResponse, HttpServer, Responder};
use serde::{Deserialize, Serialize};

#[derive(Debug, Deserialize, Serialize)]
pub struct DiamondScan {
    pub diamond_id: String,
    pub rough_weight_mg: f64,
    pub polished_weight_mg: f64,
}

#[derive(Serialize)]
pub struct YieldAnalysis {
    pub diamond_id: String,
    pub rough_carats: f64,
    pub polished_carats: f64,
    pub yield_percentage: f64,
    pub loss_carats: f64,
    pub audit_passed: bool,
}

pub async fn process_diamond_yield(payload: web::Json<DiamondScan>) -> impl Responder {
    let rough_ct = payload.rough_weight_mg / 200.0; // 1 ct = 200 mg
    let polished_ct = payload.polished_weight_mg / 200.0;
    let yield_pct = (polished_ct / rough_ct) * 100.0;
    let loss = rough_ct - polished_ct;

    let analysis = YieldAnalysis {
        diamond_id: payload.diamond_id.clone(),
        rough_carats: (rough_ct * 1000.0).round() / 1000.0,
        polished_carats: (polished_ct * 1000.0).round() / 1000.0,
        yield_percentage: (yield_pct * 100.0).round() / 100.0,
        loss_carats: (loss * 1000.0).round() / 1000.0,
        audit_passed: yield_pct >= 42.5,
    };

    HttpResponse::Ok().json(analysis)
}`
  },
  {
    id: 'nextjs-watermark',
    title: 'Next.js Anti-Piracy Watermarking',
    language: 'typescript',
    filename: 'route.ts',
    description: 'Serverless PDF byte array manipulation stamping customer license metadata onto purchased documents before AWS CloudFront download.',
    code: `//----------------------------------------------------------------------
// Dynamic PDF Anti-Piracy Watermarking Route
// Framework: Next.js 14 App Router + pdf-lib
//----------------------------------------------------------------------
import { NextResponse } from 'next/server';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export async function POST(request: Request) {
  try {
    const { pdfBuffer, userEmail, transactionId } = await request.json();
    const pdfDoc = await PDFDocument.load(Buffer.from(pdfBuffer, 'base64'));
    const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    
    const pages = pdfDoc.getPages();
    pages.forEach((page) => {
      const { width, height } = page.getSize();
      page.drawText(\`Licensed to \${userEmail} | Order ID: \${transactionId}\`, {
        x: 40,
        y: 20,
        size: 8,
        font,
        color: rgb(0.6, 0.6, 0.6),
        opacity: 0.75,
      });
    });

    const modifiedPdfBytes = await pdfDoc.saveAsBase64({ dataUri: false });
    return NextResponse.json({ success: true, pdfData: modifiedPdfBytes });
  } catch (err) {
    return NextResponse.json({ error: 'Watermarking failed' }, { status: 500 });
  }
}`
  },
  {
    id: 'abap-adobe-form',
    title: 'SAP Adobe Forms GHS Job Handler',
    language: 'abap',
    filename: 'ZCL_ADOBE_GHS_PRINT.abap',
    description: 'SAP PP/QM batch release hook triggering Adobe Document Services PDF generation with dynamic GHS hazard icons.',
    code: `*----------------------------------------------------------------------*
*  SAP Adobe Document Services (ADS) Batch Print Function Module Call
*----------------------------------------------------------------------*
METHOD print_ghs_certificate.
  DATA: ie_outputparams TYPE sfpoutputparams,
        ev_name         TYPE fpname VALUE 'ZCHEM_GHS_LABEL',
        fm_name         TYPE rs38l_fnam.

  ie_outputparams-nodialog = 'X'.
  ie_outputparams-preview  = ' '.

  " Open Form Job
  CALL FUNCTION 'FP_JOB_OPEN'
    CHANGING ie_outputparams = ie_outputparams
    EXCEPTIONS OTHERS = 1.

  " Resolve Function Module for Form
  CALL FUNCTION 'FP_FUNCTION_MODULE_NAME'
    EXPORTING i_name     = ev_name
    IMPORTING e_funlname = fm_name.

  " Execute Generated Function Module with Batch Data
  CALL FUNCTION fm_name
    EXPORTING
      is_batch_header = ms_batch_header
      it_qm_results   = mt_qm_results
    EXCEPTIONS OTHERS = 2.

  CALL FUNCTION 'FP_JOB_CLOSE'.
ENDMETHOD.`
  }
]

export default function CodeSnippetViewer() {
  const [activeTab, setActiveTab] = useState<string>('abap-alv')
  const [copied, setCopied] = useState(false)

  const activeSample = CODE_SAMPLES.find(s => s.id === activeTab) || CODE_SAMPLES[0]

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSample.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="code" className="py-36 bg-[#060A17] border-t border-[#1E293B] relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#3B82F6]/30 text-[#38BDF8] text-xs font-mono mb-4">
              <Code2 className="w-4 h-4" />
              <span>HOW I BUILT THIS</span>
            </div>
            <h2 className="font-title text-4xl sm:text-6xl text-white font-bold tracking-tight">
              Production Code Showcase
            </h2>
            <p className="text-gray-300 text-base sm:text-lg font-sans mt-3 max-w-2xl font-light leading-relaxed">
              Real architectural snippets demonstrating clean OO-ABAP patterns, Rust microservices, and serverless Node.js endpoints.
            </p>
          </div>
        </div>

        <div className="bg-[#0F172A] border border-[#1E293B] rounded-3xl overflow-hidden shadow-spacious">
          
          <div className="flex items-center justify-between bg-[#0A0E17] px-6 pt-4 border-b border-[#1E293B] overflow-x-auto custom-scrollbar">
            <div className="flex items-center gap-3">
              {CODE_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => setActiveTab(sample.id)}
                  className={`flex items-center gap-2.5 px-5 py-3 rounded-t-xl text-xs font-mono transition-all border-t border-x whitespace-nowrap ${
                    activeTab === sample.id
                      ? 'bg-[#060A17] text-[#38BDF8] border-[#1E293B] border-b-[#060A17] font-semibold'
                      : 'bg-transparent text-gray-400 border-transparent hover:text-gray-200'
                  }`}
                >
                  <FileCode className="w-4 h-4 text-[#38BDF8]" />
                  <span>{sample.title}</span>
                </button>
              ))}
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E293B] hover:bg-[#28364D] text-gray-200 hover:text-white text-xs font-mono transition-colors mb-2 shrink-0"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>

          <div className="px-8 py-4 bg-[#080D1F] border-b border-[#1E293B] flex items-center justify-between text-xs font-mono text-gray-300 flex-wrap gap-3">
            <span>File: <strong className="text-white">{activeSample.filename}</strong></span>
            <span className="text-gray-400 font-sans italic">{activeSample.description}</span>
          </div>

          <div className="p-8 overflow-x-auto bg-[#03060E]">
            <pre className="text-xs sm:text-sm font-mono text-sky-300/90 leading-relaxed">
              <code>{activeSample.code}</code>
            </pre>
          </div>

        </div>

      </div>
    </section>
  )
}
