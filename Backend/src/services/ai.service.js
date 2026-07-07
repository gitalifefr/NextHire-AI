const { GoogleGenAI } = require("@google/genai")
const { z } = require("zod")
const { zodToJsonSchema } = require("zod-to-json-schema")
const puppeteer = require("puppeteer")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})

const resourceSchema = z.object({
    title: z.string(),

    url: z.string().describe(
        "Official URL of the learning resource."
    ),

    reason: z.string(),
});

const prioritySkillSchema = z.object({
    skill: z.string(),
    priority: z.enum([
        "High",
        "Medium",
        "Low",
    ]),
});


const interviewReportSchema = z.object({

    title: z.string().describe("Job title"),

    company: z.string().describe("Company name if mentioned in the job description, otherwise 'Unknown'"),

    summary: z.string().describe("A concise overall assessment (4-6 sentences) explaining how well the candidate fits the role."),

    matchScore: z.number().min(0).max(100).describe("Overall ATS/job match score."),

    difficulty: z.enum([
        "Easy",
        "Medium",
        "Hard"
    ]).describe("Estimated interview difficulty."),

    estimatedPreparationDays: z.number().describe("Estimated number of days required to become interview ready."),

    strengths: z.array(
        z.string()
    ).describe("Strong areas identified from the candidate's resume."),

    weaknesses: z.array(
        z.string()
    ).describe("Weak areas that need improvement."),

    overallVerdict: z
    .string()
    .describe("Overall hiring recommendation."),

topPrioritySkills: z.array(
    prioritySkillSchema
),

recommendedResources: z.array(
    resourceSchema
),

    technicalQuestions: z.array(
        z.object({
            question: z.string(),
            intention: z.string(),
            answer: z.string()
        })
    ),

    behavioralQuestions: z.array(
        z.object({
            question: z.string(),
            intention: z.string(),
            answer: z.string()
        })
    ),

   skillGaps: z.array(
    z.object({

        skill: z.string(),

        priority: z.enum([
            "High",
            "Medium",
            "Low"
        ]),

        reason: z.string()

    })
),

    preparationPlan: z.array(
        z.object({

            day: z.number(),

            focus: z.string(),

            tasks: z.array(
                z.string()
            )

        })
    ),

    recommendedResources: z.array(

        z.object({

            title: z.string(),

            reason: z.string()

        })

    )

});

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {


   const prompt = `
You are an experienced Senior Technical Recruiter, Engineering Manager and Career Coach.

Analyze the candidate's resume, self description and target job description.

Resume:
${resume}

Candidate Description:
${selfDescription}

Job Description:
${jobDescription}

Instructions:

1. Determine the job title and company.

2. Calculate a realistic ATS match score.

3. Write a concise AI summary.

4. Write an overall hiring verdict.

5. Identify the candidate's strengths.

6. Identify weaknesses.

7. List missing skills and rank each as High, Medium or Low priority.

8. Explain why each missing skill is important.

9. Select only the TOP 5 highest priority skills.

10. Generate exactly FIVE technical interview questions.

11. Generate exactly THREE behavioural interview questions.

12. Create a personalized preparation roadmap.

Rules for roadmap:

If Match Score >= 85
Generate 5 days.

If Match Score between 65 and 84
Generate 7 days.

If Match Score below 65
Generate 10 days.

13. Recommend 3-5 learning resources.

Each resource MUST contain:

- title
- url
- reason

The url must be an official website whenever possible.

Examples:

React Documentation
https://react.dev

Next.js Documentation
https://nextjs.org/docs

Node.js Documentation
https://nodejs.org/docs

Express Documentation
https://expressjs.com

MongoDB Documentation
https://www.mongodb.com/docs

Docker Documentation
https://docs.docker.com

Google Cloud Documentation
https://cloud.google.com/docs

Never leave the url empty.

Return ONLY valid JSON.
14. Estimate interview difficulty.

15. Estimate preparation days.

Rules:

Never hallucinate.

Only use technologies mentioned in the resume or job description.

Return ONLY valid JSON.
`;

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(interviewReportSchema),
        }
    })

    return JSON.parse(response.text)


}



async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch()
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" })

    const pdfBuffer = await page.pdf({
        format: "A4", margin: {
            top: "20mm",
            bottom: "20mm",
            left: "15mm",
            right: "15mm"
        }
    })

    await browser.close()

    return pdfBuffer
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {

    const resumePdfSchema = z.object({
        html: z.string().describe("The HTML content of the resume which can be converted to PDF using any library like puppeteer")
    })

    const prompt = `Generate resume for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}

                        the response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
                        The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
                        The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
                        you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
                        The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
                        The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
                    `

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(resumePdfSchema),
        }
    })


    const jsonContent = JSON.parse(response.text)

    const pdfBuffer = await generatePdfFromHtml(jsonContent.html)

    return pdfBuffer

}

module.exports = { generateInterviewReport, generateResumePdf }