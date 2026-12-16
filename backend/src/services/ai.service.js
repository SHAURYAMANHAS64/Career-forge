const { GoogleGenAI, Type } = require("@google/genai");
const {z} = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema")
const puppeteer = require("puppeteer")
const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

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
        severity: z.enum(['low', 'medium', 'high']).describe("The severity of the skill gap, indicating how critical it is for the candidate to improve in this area."),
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
        question: { type: Type.STRING },
        intention: { type: Type.STRING },
        answer: { type: Type.STRING },
    },
    required: ['question', 'intention', 'answer'],
};

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        matchScore: { type: Type.NUMBER },
        technicalQuestions: {
            type: Type.ARRAY,
            minItems: "3",
            items: questionSchema,
        },
        behavioralQuestions: {
            type: Type.ARRAY,
            minItems: "3",
            items: questionSchema,
        },
        skillGaps: {
            type: Type.ARRAY,
            minItems: "1",
            items: {
                type: Type.OBJECT,
                properties: {
                    skill: { type: Type.STRING },
                    severity: { type: Type.STRING, enum: ['low', 'medium', 'high'] },
                },
                required: ['skill', 'severity'],
            },
        },
        preparationPlan: {
            type: Type.ARRAY,
            minItems: "7",
            items: {
                type: Type.OBJECT,
                properties: {
                    day: { type: Type.NUMBER },
                    focus: { type: Type.STRING },
                    task: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ['day', 'focus', 'task'],
            },
        },
    },
    required: [
        'matchScore',
        'technicalQuestions',
        'behavioralQuestions',
        'skillGaps',
        'preparationPlan',
    ],
};

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {

    const prompt = `
Generate a complete interview-preparation report using the candidate information below.
Return at least 3 technical question objects and 3 behavioral question objects. Every question object must contain question, intention, and answer.
Return at least 1 skill gap object with skill and severity (low, medium, or high).
Return a 7-day preparationPlan array. Every entry must contain a numeric day, focus, and task array of strings.
Do not return empty arrays. Base the report on the supplied information and do not invent candidate experience.

Resume:
${resume}

Self-description:
${selfDescription}

Job description:
${jobDescription}

`;

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema : zodToJsonSchema(interviewReportSchema),
        }
    });

    if (!response.text) {
        throw new Error("The AI service returned an empty interview report.");
    }

    return interviewReportSchema.parse(JSON.parse(response.text));
}

async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch()
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" })
    await page.emulateMediaType("screen");
    await page.evaluateHandle("document.fonts.ready");
    const pdfBuffer = await page.pdf({
  format: "A4",
  printBackground: true,      // Preserves subtle accent lines, badges, or borders
  preferCSSPageSize: true,    // Respects @page rules in your HTML/CSS
  scale: 1,                   // Prevents accidental font shrinking or blurring
  margin: {
    top: "10mm",              // ~0.4 in (tight, standard single-page resume margin)
    bottom: "10mm",
    left: "12mm",             // ~0.47 in
    right: "12mm",
  },
});
    await browser.close()

    return pdfBuffer
}

async function generateResumePdf({ resume  , selfDescription, jobDescription }) {
    const resumePdfSchema = z.object({
        html: z.string().describe("The HTML content of the generated resume PDF."),
    })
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
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt, 
        config: {
            responseMimeType: "application/json",
            responseSchema:     zodToJsonSchema(resumePdfSchema),
        }
    });
    const jsonContent = JSON.parse(response.text)
     const pdfBuffer = await generatePdfFromHtml(jsonContent.html);
     return pdfBuffer

}
module.exports = {                                                                                                   
    generateInterviewReport,
    generateResumePdf
}
