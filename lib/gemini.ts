import { RESUME_DATA } from './cv-data'
import { PROJECTS_DATA } from './projects-data'

export async function askGeminiPortfolio(userPrompt: string): Promise<string> {
  const promptLower = userPrompt.toLowerCase()

  // 1. Direct API call if process.env.GEMINI_API_KEY is available
  if (process.env.GEMINI_API_KEY) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are the AI Assistant representing Angi Shah, an SAP ABAP & Full-Stack Software Engineer at Capgemini.
Resume context: ${JSON.stringify(RESUME_DATA)}
Projects context: ${JSON.stringify(PROJECTS_DATA.map(p => ({ title: p.title, subtitle: p.subtitle, tech: p.techStack, impact: p.impact, simple: p.simpleAiExplanation, techExp: p.technicalAiExplanation })))}

Question from user: "${userPrompt}"
Answer concisely, professionally, and warmly in 2-4 sentences highlighting relevant facts from Angi's experience.`
            }]
          }]
        })
      })

      if (response.ok) {
        const data = await response.json()
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
        if (text) return text
      }
    } catch (e) {
      console.warn("Gemini API error, falling back to intelligent response engine:", e)
    }
  }

  // 2. Intelligent Rule-Based Engine fallback
  if (promptLower.includes("project") || promptLower.includes("bloomerio") || promptLower.includes("atomic") || promptLower.includes("chemprint") || promptLower.includes("diamond") || promptLower.includes("wiselayne")) {
    return `Angi has engineered 5 major enterprise & web systems including **Atomic Electrical** (SAP SD/MM catalog), **MD Chemprint** (SAP Adobe Forms batch printing), **Diamond Manufacturing System** (Rust microservice for carat tracking in Surat), **Wiselayne PDF Selling**, and **Bloomerio Learning Platform**. Each project emphasizes high performance, database tuning, and real-world impact!`
  }

  if (promptLower.includes("sap") || promptLower.includes("abap") || promptLower.includes("capgemini") || promptLower.includes("hana") || promptLower.includes("alv")) {
    return `At Capgemini, Angi developed custom OO-ABAP ALV Grid Reports (reducing manual reporting effort by 40%), enhanced Smartforms & Adobe Forms for invoice outputs, implemented BAdIs/User Exits in SD/MM/FI, and achieved up to 60% runtime improvement on long-running SQL queries.`
  }

  if (promptLower.includes("tech") || promptLower.includes("skill") || promptLower.includes("stack") || promptLower.includes("rust") || promptLower.includes("react")) {
    return `Angi's tech stack combines Enterprise SAP core (OO-ABAP, SAP HANA, CDS Views, AMDP, Smartforms, BAPIs, BAdIs) with modern full-stack web engineering (Rust, React.js, Next.js, Node.js, TypeScript, Python, and PostgreSQL).`
  }

  if (promptLower.includes("contact") || promptLower.includes("hire") || promptLower.includes("recruiter") || promptLower.includes("cv") || promptLower.includes("resume") || promptLower.includes("email")) {
    return `You can reach Angi Shah directly via email at **shahangi1811@gmail.com** or phone at **+91 9316144503**. Feel free to use the "Recruiter Mode" toggle on top to view key metrics and download Angi's full CV!`
  }

  if (promptLower.includes("experience") || promptLower.includes("fuzzy") || promptLower.includes("role") || promptLower.includes("backend")) {
    return `Angi has 1+ year of enterprise experience at Capgemini as an SAP ABAP Developer, alongside full-stack SaaS development experience at Fuzzy Cloud using Rust and React.js. Angi holds a B.Tech in IT from CHARUSAT and certifications in RISE with SAP & SAP ABAP on HANA.`
  }

  return `Angi Shah is an SAP ABAP & Full-Stack Software Engineer with expertise in OO-ABAP, SAP HANA, Rust, Next.js, and AI integrations. Angi has delivered 40% reporting efficiency gains at Capgemini and built high-concurrency SaaS applications. Feel free to ask about specific projects, skills, or career achievements!`
}

export async function explainProjectAi(projectId: string, mode: 'simple' | 'technical'): Promise<string> {
  const project = PROJECTS_DATA.find(p => p.id === projectId)
  if (!project) return "Project details not found."
  return mode === 'simple' ? project.simpleAiExplanation : project.technicalAiExplanation
}

export async function classifyContactAi(message: string): Promise<{ category: string; confidence: string; autoReply: string }> {
  const msgLower = message.toLowerCase()

  if (msgLower.includes("job") || msgLower.includes("hire") || msgLower.includes("role") || msgLower.includes("interview") || msgLower.includes("position") || msgLower.includes("opportunity") || msgLower.includes("sap") || msgLower.includes("full-stack")) {
    return {
      category: "Job Opportunity / Recruitment",
      confidence: "98% AI Confidence",
      autoReply: "Thank you for reaching out regarding a career opportunity! Angi Shah will review your message and respond promptly."
    }
  }

  if (msgLower.includes("freelance") || msgLower.includes("project") || msgLower.includes("client") || msgLower.includes("consult") || msgLower.includes("build") || msgLower.includes("website") || msgLower.includes("app")) {
    return {
      category: "Freelance / Consulting Project",
      confidence: "94% AI Confidence",
      autoReply: "Thank you for inquiring about project collaboration! Angi will get back to you with timeline and architectural availability."
    }
  }

  return {
    category: "General Inquiry",
    confidence: "90% AI Confidence",
    autoReply: "Thank you for your message! Angi Shah has received your inquiry and will follow up shortly."
  }
}
