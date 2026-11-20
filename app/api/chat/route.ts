import { NextRequest, NextResponse } from "next/server";

// Portfolio knowledge base for FAQ fallback
const portfolioKnowledge = {
  name: "Jency Fultariya",
  title: "Backend-Focused Software Engineer",
  company: "UEST EdTech Pvt. Ltd.",
  currentRole: "Senior Software Engineer (December 2025 – Present)",
  previousRole: "Junior Software Engineer (May 2025 – November 2025)",
  email: "jensifultariya@gmail.com",
  github: "https://github.com/Jencyfultariya",
  linkedin: "https://www.linkedin.com/in/jency-fultariya-b927a6232/",
  resume: "/Jency-Fultariya-Resume.pdf",
  availability: "Open to remote opportunities",
  primarySkills: [
    "PHP",
    "Laravel",
    "MySQL",
    "RESTful APIs",
    "Multi-Tenant Architecture",
    "Webhook-Based Automation",
  ],
  frontendSkills: ["React.js", "Next.js", "JavaScript", "HTML", "CSS"],
  backendSkills: [
    "PHP",
    "Laravel",
    "Node.js",
    "Express.js",
    "Blade Templates",
  ],
  databases: ["MySQL", "PostgreSQL", "SQL Server"],
  tools: ["Git", "GitHub", "Postman", "MAMP", "Linux"],
  languages: ["PHP", "Java", "JavaScript", "Python", "C#"],
  education:
    "B.Tech Computer Science Engineering from Darshan University (2021–2025), CGPA: 8.15",
  achievements: [
    "Teaching Assistant – Java Programming, Darshan University (2023)",
    "Top 5 Position in Inter-College Coding Hackathon",
    "Built multiple full-stack production-ready applications",
    "Participated in AI, Cloud, and Web Engineering summits",
  ],
  projects: {
    erp: "School ERP Management Platform – Enterprise multi-tenant system with academic, examination, attendance, finance, and timetable workflows built with PHP, Laravel, MySQL.",
    lms: "UEST Interactive Learning Platform – LMS with real-time scoring, streaks, authentication & RBAC with React.js, Next.js, Node.js, Express.js, PostgreSQL.",
    whatsapp:
      "WhatsApp Business API Automation – Backend webhook-based automation using PHP, Laravel, REST APIs.",
    dessert:
      "Dessert Shop E-Commerce – ASP.NET MVC web application with C#, SQL Server, cart and order management.",
  },
};

type FaqEntry = {
  keywords: string[];
  answer: string;
};

const faqResponses: FaqEntry[] = [
  {
    keywords: ["technology", "technologies", "specialize", "specialization", "skills", "tech stack", "expertise"],
    answer: `Jency specializes in **Backend Engineering & System Architecture**:\n\n- **Primary:** PHP, Laravel, MySQL, RESTful APIs, Multi-Tenant Architecture, Webhooks\n- **Frontend:** React.js, Next.js, JavaScript, HTML5, CSS3 / Tailwind\n- **Databases:** MySQL, PostgreSQL, SQL Server (Query Tuning & Schema Design)\n- **Tools:** Git, GitHub, Postman, Linux, MAMP, Vercel\n- **Languages:** PHP, Java, JavaScript, Python, C#`,
  },
  {
    keywords: ["experience", "background", "company", "work history", "role"],
    answer: `Jency is a **Backend-Focused Software Engineer** at UEST EdTech Pvt. Ltd.\n\n- **Senior Software Engineer** (December 2025 – Present)\n- **Junior Software Engineer** (May 2025 – November 2025)\n\nKey areas of focus: Enterprise multi-tenant ERP platform development, RESTful APIs, database optimization, authentication, and full-stack development using modern stacks.`,
  },
  {
    keywords: ["school erp", "erp", "enterprise", "school management", "architecture"],
    answer: `The **School ERP Management Platform** is Jency's primary enterprise project:\n\n- **Architecture:** Multi-tenant distributed architecture with role-based access control\n- **Technologies:** PHP, Laravel, MySQL, JavaScript, Blade, REST APIs\n- **Subsystems:** Academic setup, student lifecycle, biometric attendance, examination grading, finance & fee ledgers, automated timetable scheduling\n- **Jency's Contributions:** Backend feature engineering, API contract design, relational database schemas, multi-tenant data isolation, security RBAC, and high-load production debugging.`,
  },
  {
    keywords: ["laravel", "php", "backend"],
    answer: `Jency has in-depth production **PHP & Laravel** experience:\n\n- Architected core backend services for enterprise multi-tenant systems\n- Engineered secure RESTful APIs with token auth and rate-limiting\n- Implemented granular Role-Based Access Control (RBAC)\n- Wrote optimized Eloquent & raw SQL queries with database indexing\n- Built webhook ingestion and automated event-driven pipelines`,
  },
  {
    keywords: ["rest api", "api", "apis", "restful", "webhook", "integration"],
    answer: `Yes! Jency has deep experience in API engineering:\n\n- Designed and implemented production RESTful APIs for enterprise ERP modules\n- Developed microservices APIs for the UEST Learning Platform\n- Built event-driven Webhook automation pipelines (e.g. WhatsApp Business API)\n- Thorough API contract design, postman automated testing, and validation middleware`,
  },
  {
    keywords: ["remote", "available", "availability", "hire", "opportunity", "opportunities", "open"],
    answer: `✅ **Jency is actively open to remote opportunities!**\n\nLooking for:\n- Backend Software Engineering roles\n- Full Stack Developer positions\n- Distributed systems & API architecture projects\n\nReach out directly:\n📧 **Email:** jensifultariya@gmail.com\n💼 **LinkedIn:** [Jency Fultariya](https://www.linkedin.com/in/jency-fultariya-b927a6232/)`,
  },
  {
    keywords: ["contact", "reach", "email", "linkedin", "github", "get in touch"],
    answer: `You can connect with Jency via:\n\n📧 **Email:** jensifultariya@gmail.com\n💼 **LinkedIn:** [linkedin.com/in/jency-fultariya-b927a6232](https://www.linkedin.com/in/jency-fultariya-b927a6232/)\n🐙 **GitHub:** [github.com/Jencyfultariya](https://github.com/Jencyfultariya)\n\nOr use the **Direct Message Form** in the Contact section to transmit a message straight to Jency's inbox.`,
  },
  {
    keywords: ["resume", "cv", "download", "curriculum"],
    answer: `📄 You can download Jency's updated resume PDF here:\n\n👉 [Download Resume](/Jency-Fultariya-Resume.pdf)\n\nContains technical proficiencies, enterprise projects, education, and credentials.`,
  },
  {
    keywords: ["education", "degree", "university", "college", "study", "cgpa"],
    answer: `🎓 **Education Details:**\n\n**B.Tech – Computer Science Engineering**\nDarshan University | 2021–2025 | CGPA: 8.15\n\n**Higher Secondary (Science):** Nirmal Science School (2019–2021)\n**Secondary:** Nirmal Science School (2019)`,
  },
  {
    keywords: ["multi-tenant", "multitenant", "saas", "architecture"],
    answer: `Jency has strong **Multi-Tenant Architecture** expertise:\n\n- Developed backend services supporting shared infrastructure with strict tenant data isolation\n- Designed modular schemas ensuring per-tenant privacy and unified system maintenance\n- Implemented dynamic tenant resolution and scoped database queries in Laravel`,
  },
  {
    keywords: ["whatsapp", "automation", "webhook"],
    answer: `Jency built an event-driven **WhatsApp Business API Automation** service:\n\n- Handles real-time inbound webhook callbacks and verification\n- Dispatches transactional messages with automated retry logic\n- Built backend queuing and error telemetry using PHP & Laravel`,
  },
];

function findBestResponse(message: string): string | null {
  const lowerMessage = message.toLowerCase();
  
  for (const faq of faqResponses) {
    for (const keyword of faq.keywords) {
      if (lowerMessage.includes(keyword)) {
        return faq.answer;
      }
    }
  }
  return null;
}

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(key);
  if (!record || now > record.resetTime) {
    rateLimitMap.set(key, { count: 1, resetTime: now + 60000 });
    return true;
  }
  if (record.count >= 20) return false;
  record.count += 1;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";
    
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please slow down." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { message } = body;

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const sanitizedMessage = message.trim().slice(0, 500);

    // Try AI if configured
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const systemPrompt = `You are Jency's AI portfolio assistant. Answer questions about Jency Fultariya professionally and helpfully.

Here is Jency's profile:
- Name: ${portfolioKnowledge.name}
- Title: ${portfolioKnowledge.title}
- Company: ${portfolioKnowledge.company}
- Current Role: ${portfolioKnowledge.currentRole}
- Previous Role: ${portfolioKnowledge.previousRole}
- Primary Skills: ${portfolioKnowledge.primarySkills.join(", ")}
- Frontend: ${portfolioKnowledge.frontendSkills.join(", ")}
- Backend: ${portfolioKnowledge.backendSkills.join(", ")}
- Databases: ${portfolioKnowledge.databases.join(", ")}
- Tools: ${portfolioKnowledge.tools.join(", ")}
- Languages: ${portfolioKnowledge.languages.join(", ")}
- Education: ${portfolioKnowledge.education}
- Availability: ${portfolioKnowledge.availability}
- Email: ${portfolioKnowledge.email}
- GitHub: ${portfolioKnowledge.github}
- LinkedIn: ${portfolioKnowledge.linkedin}
- Resume: ${portfolioKnowledge.resume}

Projects: ${JSON.stringify(portfolioKnowledge.projects)}
Achievements: ${portfolioKnowledge.achievements.join("; ")}

Rules:
- Answer questions based only on this technical profile
- Never invent metrics or qualifications
- Keep answers concise, technical, and helpful
- For hiring or contact queries, supply the email and LinkedIn`;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              system_instruction: { parts: [{ text: systemPrompt }] },
              contents: [{ parts: [{ text: sanitizedMessage }] }],
              generationConfig: {
                maxOutputTokens: 400,
                temperature: 0.3,
              },
            }),
          }
        );

        if (response.ok) {
          const data = await response.json();
          const aiResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (aiResponse) {
            return NextResponse.json({ reply: aiResponse });
          }
        }
      } catch {
        // Fall through to FAQ
      }
    }

    // FAQ fallback
    const faqResponse = findBestResponse(sanitizedMessage);
    if (faqResponse) {
      return NextResponse.json({ reply: faqResponse });
    }

    // Default response
    return NextResponse.json({
      reply: `I am Jency's AI portfolio assistant. I can assist you with:\n\n- ⚡ **Backend Skills:** PHP, Laravel, MySQL, REST APIs, Architecture\n- 🏗️ **Core Projects:** School ERP, Interactive LMS, WhatsApp Automation\n- 🌐 **Full Stack Stack:** React.js, Next.js, Node.js, Express.js, PostgreSQL\n- 💼 **Availability:** Open for remote engineering opportunities\n- 📄 **Resume Download:** Access Jency's resume directly\n\nWhat would you like to explore?`,
    });
  } catch (error) {
    console.error("Chatbot error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
