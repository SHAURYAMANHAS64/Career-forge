const pdfParse = require('pdf-parse');
const { generateInterviewReport , generateResumePdf } = require('../services/ai.service');
const InterviewReportModel = require('../models/interviewReport.model');



async function generateInterviewReportController(req, res) {
    const resumeFile = req.file
    if (!resumeFile) {
        return res.status(400).json({
            message: 'Resume file is required. Upload it using the "resume" field.'
        })
    }

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(resumeFile.buffer))).getText()
    const { selfDescription, jobDescription } = req.body

    const interviewReportByAi = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription  
    })
    const interviewReport = await InterviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAi,
        title: interviewReportByAi.title?.trim() || jobDescription.trim().split(/\s+/).slice(0, 8).join(' ') || 'Interview Preparation Plan'
    })
    res.status(201).json({
        message: "Interview report generated successfully",
        interviewReport
    }) 
}

/**
 * @description Controller to get interview report by interviewId.
 */

async function getInterviewReportByIdController(req, res) {
    const { interviewId } = req.params
    const interviewReport = await InterviewReportModel.findOne({ _id: interviewId,
        user: req.user.id
     })
    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found"
        })
    }
    res.status(200).json({
        message: "Interview report fetched successfully",
        interviewReport
    })
}

    
/**
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await InterviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}

/**
 * @description Controller to generate resume pdf based on user self description, resume content and job description.
 */
async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params

    const  interviewReport = await InterviewReportModel.findById(interviewReportId)
    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found"
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport

    const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}


module.exports = {
    generateInterviewReportController,
    getInterviewReportByIdController,
    getAllInterviewReportsController,
    generateResumePdfController
}