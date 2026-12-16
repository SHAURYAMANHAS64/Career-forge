const { GoogleGenAI, Type } = require("@google/genai");
const { z } = require("zod");
const puppeteer = require("puppeteer");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
  httpOptions: {
    timeout: 25000,
  },
});

const MODEL_PRIORITY = [
  "gemini-3.8-flash",
  "gemini-3.6-flash",
  "gemini-4-hydrogen",
  "gemini-3.5-flash-lite",
];

const RETRYABLE_STATUS_CODES = new Set([429, 500, 502, 503, 504]);

function isRetryableError(err) {
  const status = err?.status ?? err?.code ?? err?.response?.status;
  if (RETRYABLE_STATUS_CODES.has(Number(status))) return true;

  const msg = String(err?.message || "").toLowerCase();
  return (
    msg.includes("503") ||
    msg.includes("high demand") ||
    msg.includes("overloaded") ||
    msg.includes("unavailable") ||
    msg.includes("resource exhausted") ||
    msg.includes("timeout") ||
    msg.includes("abort")
  );
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function generateWithFallback({ contents, config, models = MODEL_PRIORITY, retriesPerModel = 1 }) {
  let lastError;

  for (const model of models) {
    for (let attempt = 0; attempt <= retriesPerModel; attempt++) {
      try {
        console.log(`[AI] Calling ${model} (attempt ${attempt + 1})...`);
        const result = await ai.models.generateContent({
          model,
          contents,
          config,
        });
        console.log(`[AI] Success with ${model}`);
        return result;
      } catch (err) {
        lastError = err;
        console.warn(`[AI] ${model} failed (${err?.status || err?.code}): ${err?.message}`);

        if (Number(err?.status) === 404) {
          break;
        }

        if (!isRetryableError(err)) {
          throw err;
        }

        if (attempt < retriesPerModel) {
          await sleep(1000 + Math.random() * 500);
        }
      }
    }
  }

  throw lastError;
}

const interviewReportSchema = z.object({
  matchScore: z.number().describe("A numerical score representing how well the candidate's resume and self-description match the job description."),
  technicalQuestions: z.array(z.object({
    question: z.string().describe("The technical question asked during the interview."),
    intention: z.string().describe("The intention behind the question."),
    answer: z.string().describe("The candidate's answer to the technical question."),
  })).min(3).describe("At least three technical question objects, each with question, intention, and answer."),
  behavioralQuestions: z.array(z.object({
    question: z.string().describe("The behavioral question asked during the interview."),
    intention: z.string().describe("The intention behind the question."),
    answer: z.string().describe("The candidate's answer to the behavioral question."),
  })).min(3).describe("At least three behavioral question objects, each with question, intention, and answer."),
  skillGaps: z.array(z.object({
    skill: z.string().describe("The skill that the candidate is lacking or needs improvement in."),
    severity: z.enum(["low", "medium", "high"]).describe("The severity of the skill gap, indicating how critical it is for the candidate to improve in this area."),
  })).min(1).describe("At least one skill gap object with skill and severity."),
  preparationPlan: z.array(z.object({
    day: z.number().describe("The day number in the preparation plan."),
    focus: z.string().describe("The main focus or topic for that day."),
    task: z.array(z.string()).describe("A list of tasks or activities to be completed on that day."),
  })).min(7).describe("A seven-day preparation plan with day, focus, and task fields."),
  title: z.string().optional().describe("An optional title for the interview report, which can be used to identify or label the report."),
});

const questionSchema = {
  type: Type.OBJECT,
  properties: {
    question: { type: Type.STRING, description: "The interview question." },
    intention: { type: Type.STRING, description: "The intention behind the question." },
    answer: { type: Type.STRING, description: "A strong candidate answer." },
  },
  required: ["question", "intention", "answer"],
};

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    matchScore: {
      type: Type.NUMBER,
      description: "A score from 0 to 100 representing how well the candidate matches the job description.",
    },
    technicalQuestions: {
      type: Type.ARRAY,
      description: "At least 3 technical interview questions.",
      items: questionSchema,
    },
    behavioralQuestions: {
      type: Type.ARRAY,
      description: "At least 3 behavioral interview questions.",
      items: questionSchema,
    },
    skillGaps: {
      type: Type.ARRAY,
      description: "Skills the candidate is lacking or needs to improve.",
      items: {
        type: Type.OBJECT,
        properties: {
          skill: { type: Type.STRING },
          severity: { type: Type.STRING, enum: ["low", "medium", "high"] },
        },
        required: ["skill", "severity"],
      },
    },
    preparationPlan: {
      type: Type.ARRAY,
      description: "A 7-day preparation plan.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.NUMBER },
          focus: { type: Type.STRING },
          task: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["day", "focus", "task"],
      },
    },
    title: {
      type: Type.STRING,
      description: "A short title for this interview report based on the job role.",
    },
  },
  required: [
    "matchScore",
    "technicalQuestions",
    "behavioralQuestions",
    "skillGaps",
    "preparationPlan",
  ],
};

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
  const prompt = `
Generate a complete interview-preparation report using the candidate information below.
Return a numeric matchScore between 0 and 100.
Return at least 3 technical question objects and 3 behavioral question objects. Every question object must contain question, intention, and answer.
Return at least 1 skill gap object with skill and severity (low, medium, or high).
Return a 7-day preparationPlan array (days 1 through 7). Every entry must contain a numeric day, focus, and task array of strings.
Do not return empty arrays. Base the report on the supplied information and do not invent candidate experience.

Resume:
${resume}

Self-description:
${selfDescription}

Job description:
${jobDescription}

`;

  const response = await generateWithFallback({
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema,
    },
  });

  if (!response.text) {
    throw new Error("The AI service returned an empty interview report.");
  }

  return interviewReportSchema.parse(JSON.parse(response.text));
}

async function generatePdfFromHtml(htmlContent) {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || puppeteer.executablePath(),
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-gpu",
        "--no-zygote",
        "--single-process",
      ],
    });

    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "domcontentloaded", timeout: 15000 });
    await page.emulateMediaType("screen");

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      scale: 1,
      margin: {
        top: "10mm",
        bottom: "10mm",
        left: "12mm",
        right: "12mm",
      },
    });

    return Buffer.from(pdfBuffer);
  } catch (err) {
    console.error("[PDF Generation Error]:", err);
    throw err;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {
  const resumePdfSchema = z.object({
    html: z.string().describe("The HTML content of the generated resume PDF."),
  });

  const resumePdfResponseSchema = {
    type: Type.OBJECT,
    properties: {
      html: {
        type: Type.STRING,
        description: "The complete HTML content of the generated resume PDF.",
      },
    },
    required: ["html"],
  };

  const prompt = `
Generate a resume PDF in HTML format using the candidate information below.
The resume should be well-structured, visually appealing, and suitable for professional use.
Include sections for personal information, skills, experience, education, and any other relevant details.
Use the provided self-description to highlight the candidate's strengths and unique qualities.
Do not include any personal contact information or sensitive data.
Resume:
${resume}
Self-description:
${selfDescription}
Job description:
${jobDescription}
the response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
`;

  const response = await generateWithFallback({
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: resumePdfResponseSchema,
    },
  });

  if (!response.text) {
    throw new Error("The AI service returned an empty resume HTML payload.");
  }

  const jsonContent = resumePdfSchema.parse(JSON.parse(response.text));
  const pdfBuffer = await generatePdfFromHtml(jsonContent.html);
  return pdfBuffer;
}

module.exports = {
  generateInterviewReport,
  generateResumePdf,
};