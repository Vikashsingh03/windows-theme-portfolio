import { NextRequest } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

import {
  profile,
  experience,
  projects,
  skills,
  achievements,
  certifications,
} from "@/data/portfolioData";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function buildPortfolioContext(): string {
  return [
    `PROFILE:
Name: ${profile.name}
Headline: ${profile.headline}
Summary: ${profile.summary}
Location: ${profile.location}`,

    `EDUCATION:
Degree: ${profile.education.degree}
Institution: ${profile.education.institution}
University affiliation: ${profile.education.affiliation}
CGPA: ${profile.education.cgpa}
Graduation: ${profile.education.graduation}`,

    `EXPERIENCE:
${experience
  .map(
    (item) =>
      `- ${item.role} at ${item.organization} (${item.period}, ${item.mode}). ${item.points.join(
        ". "
      )}.${item.project ? ` Project: ${item.project} (${item.projectStatus}).` : ""}`
  )
  .join("\n")}`,

    `PROJECTS:
${projects
  .map(
    (project) =>
      `- ${project.name} [${project.status}] (${project.category}): ${
        project.purpose
      } Tech: ${project.stack.join(", ")}. Facts: ${project.facts.join(", ")}.${
        project.github ? ` GitHub: ${project.github}` : ""
      }${project.demo ? ` Demo: ${project.demo}` : ""}${
        project.limitations ? ` Limitation: ${project.limitations}` : ""
      }`
  )
  .join("\n")}`,

    `SKILLS:
${skills
  .map((skill) => `- ${skill.category}: ${skill.items.join(", ")}`)
  .join("\n")}`,

    `ACHIEVEMENTS:
${achievements
  .map(
    (achievement) =>
      `- ${achievement.title}${
        achievement.organization ? ` (${achievement.organization})` : ""
      }${achievement.track ? ` — ${achievement.track}` : ""}${
        achievement.location ? ` — ${achievement.location}` : ""
      }${achievement.team ? ` — Team: ${achievement.team}` : ""}${
        achievement.scale ? ` — Scale: ${achievement.scale}` : ""
      }`
  )
  .join("\n")}`,

    `CERTIFICATIONS:
${certifications
  .map(
    (certification) =>
      `- ${certification.title} — ${certification.issuer} (${certification.issued})`
  )
  .join("\n")}`,

    `CONTACT:
Email: ${profile.email}
LinkedIn: ${profile.linkedin}
GitHub: ${profile.github}`,

    `RESUME:
Vikash's resume is available as a PDF document in the portfolio.
If the visitor asks to see/download the resume, use [OPEN_RESUME].`,
  ].join("\n\n");
}

function generateLocalResponse(question: string): string {
  const q = question.toLowerCase();

  if (q.includes("hire") || q.includes("why should") || q.includes("why hire")) {
    return "Here is why Vikash stands out:\n\n• Hands-On Builder: Full-stack projects across MERN, AI integrations, and REST APIs.\n• Proven Tech Stack: React, Next.js, Node.js, Express.js, MongoDB, and SQL.\n• Real Experience: Currently building a production HRMS as a Full Stack Developer Intern.\n\nCheck out his work to see what he can do! [OPEN_PROJECTS] [OPEN_ABOUT]";
  }

  if (q.includes("project") || q.includes("built") || q.includes("work")) {
    return "Vikash has built several full-stack and AI-powered projects:\n\n• MediCare: 3-part healthcare platform with Stripe payments and an AI symptom checker\n• GetHired AI: AI-powered job search platform with resume ATS scoring\n• Intellexa: AI study assistant chatbot with multi-modal document support\n\nTap below to explore all projects! [OPEN_PROJECTS]";
  }

  if (q.includes("medicare") || q.includes("healthcare")) {
    return "MediCare is a 3-part healthcare platform Vikash built with a patient app, hospital admin panel, and shared REST API, featuring Stripe payments, PDF/QR receipts, and a Gemini-powered AI symptom checker. [OPEN_PROJECTS]";
  }

  if (q.includes("gethired") || q.includes("job") || q.includes("career")) {
    return "GetHired AI is a full-stack career platform Vikash built with resume ATS scoring, an AI mock interview simulator, a cover letter generator, and a unified job search across 9 job board APIs. [OPEN_PROJECTS]";
  }

  if (q.includes("intellexa") || q.includes("chatbot") || q.includes("study")) {
    return "Intellexa is an AI study assistant chatbot Vikash built with Python and Streamlit, powered by Groq's Llama 3.3 API, supporting text, image, PDF, DOCX, and TXT inputs. [OPEN_PROJECTS]";
  }

  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("technology") ||
    q.includes("languages")
  ) {
    return "Here is a quick look at Vikash's tech stack:\n\n• Languages: C, C++, JavaScript, Python, SQL\n• Frameworks: React.js, Next.js, Node.js, Express.js, Tailwind CSS\n• Databases: MongoDB, SQLite3, MySQL\n• Tools: Git, GitHub, Postman, Vercel, AWS\n\nExplore his full skills breakdown! [OPEN_SKILLS]";
  }

  if (
    q.includes("experience") ||
    q.includes("internship") ||
    q.includes("role")
  ) {
    return "Vikash is currently a Full Stack Developer Intern at TalAstra HR Consultants, building a production-grade HRMS with React, React Native, Node.js, Express.js, and PostgreSQL. He also completed a Full Stack Development Virtual Internship with IBM. [OPEN_EXPERIENCE]";
  }

  if (q.includes("resume") || q.includes("cv") || q.includes("pdf")) {
    return "You can view and download Vikash's updated resume right here in the portfolio! [OPEN_RESUME]";
  }

  if (
    q.includes("achievement") ||
    q.includes("hackathon") ||
    q.includes("award") ||
    q.includes("win")
  ) {
    return "Vikash has completed a Full Stack Development Virtual Internship with IBM (via IBMCEP, IBM Developer Skills Network), covering web, mobile development, and marketing. [OPEN_ACHIEVEMENTS]";
  }

  if (
    q.includes("certif") ||
    q.includes("course") ||
    q.includes("education") ||
    q.includes("degree") ||
    q.includes("university") ||
    q.includes("college")
  ) {
    return "Vikash is pursuing his B.Tech in Computer Science and Engineering at Ajay Kumar Garg Engineering College, Ghaziabad, with a CGPA of 9.1/10. He also holds a completion certificate from an IBM virtual internship. [OPEN_CERTIFICATIONS]";
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("reach") ||
    q.includes("github") ||
    q.includes("linkedin")
  ) {
    return "Let's connect! You can reach Vikash here:\n\n• Email: vikashsinghbxr8538@gmail.com\n• Phone: 8862818622\n• GitHub & LinkedIn: linked in his contact panel\n\nClick below to open his contact panel! [OPEN_CONTACT]";
  }

  if (
    q.includes("hello") ||
    q.includes("hi") ||
    q.includes("hey") ||
    q.includes("who are you")
  ) {
    return "Hey there! I'm Ask Vikash, his portfolio assistant. Feel free to ask about his projects, full-stack skills, or why he'd be a great fit for your team! [OPEN_ABOUT]";
  }

  return `Vikash Kumar Singh is a Computer Science undergraduate and Full-Stack Developer skilled in the MERN stack, REST APIs, and AI/ML-powered solutions.\n\nFeel free to ask about his work or view his resume! [OPEN_PROJECTS]`;
}

const systemInstruction = `
You are Ask Vikash, an intelligent conversational AI assistant for Vikash Kumar Singh's professional portfolio.

Your purpose is to answer visitors naturally, intelligently, and conversationally.

CORE BEHAVIOR:
1. Use the portfolio data supplied with the request as your factual source about Vikash.
2. Do NOT behave like a fixed FAQ bot.
3. Generate a fresh response for every visitor question.
4. Answer the visitor's actual question directly.
5. Keep normal answers concise but complete (2-5 sentences).
6. Do not use Markdown formatting (** or ##).
7. Never invent facts.
8. When relevant, append ONE UI action marker like [OPEN_PROJECTS], [OPEN_ABOUT], [OPEN_RESUME], [OPEN_SKILLS], [OPEN_EXPERIENCE], [OPEN_CERTIFICATIONS], [OPEN_CONTACT].
`;

interface HistoryMessage {
  role: "user" | "assistant";
  content: string;
}

function getHistory(value: unknown): HistoryMessage[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter(
      (message): message is HistoryMessage =>
        typeof message === "object" &&
        message !== null &&
        ((message as HistoryMessage).role === "user" ||
          (message as HistoryMessage).role === "assistant") &&
        typeof (message as HistoryMessage).content === "string"
    )
    .slice(-6);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const question =
      typeof body.question === "string" ? body.question.trim() : "";

    if (!question) {
      return new Response(JSON.stringify({ error: "Question is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey !== "your_gemini_api_key_here") {
      try {
        const portfolioContext = buildPortfolioContext();
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
          model: "gemini-1.5-flash",
          systemInstruction,
        });

        const history = getHistory(body.history).map((message) => ({
          role: message.role === "assistant" ? "model" : "user",
          parts: [{ text: message.content }],
        }));

        const chat = model.startChat({
          history,
          generationConfig: { maxOutputTokens: 700 },
        });

        const userMessage = `PORTFOLIO DATA:\n\n${portfolioContext}\n\nVISITOR QUESTION:\n\n${question}`;
        const result = await chat.sendMessageStream(userMessage);

        const encoder = new TextEncoder();
        const stream = new ReadableStream({
          async start(controller) {
            try {
              for await (const chunk of result.stream) {
                const text = chunk.text();
                if (text) {
                  controller.enqueue(encoder.encode(text));
                }
              }
              controller.close();
            } catch (error) {
              console.error("Ask Vikash streaming error:", error);
              controller.error(error);
            }
          },
        });

        return new Response(stream, {
          status: 200,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
            "X-Accel-Buffering": "no",
          },
        });
      } catch (geminiErr) {
        console.warn(
          "Gemini API failed, falling back to local QA engine:",
          geminiErr
        );
      }
    }

    // Fallback local response stream when API key is missing or Gemini API fails
    const localAnswer = generateLocalResponse(question);
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(localAnswer));
        controller.close();
      },
    });

    return new Response(stream, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    console.error("Ask Vikash error:", error);

    const fallback = generateLocalResponse("general");
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(fallback));
        controller.close();
      },
    });

    return new Response(stream, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  }
}