const mongoose = require("mongoose");

/**
 * Interview Report Schema
 * -job description schema
 * - resume text
 * - self description
 * 
 * - matchscore : Number
 * 
 * - technical questions :[{
 *     question: String,
 *     intention: String,
 *     answer: String
 }]
 * - behavioral questions:[{
 *     question: String,
 *     intention: String,
 *     answer: String
 }]
 * - skill gaps : [{
 *     skill: String,
 *     severity :{
 *        type: String,
 *        enum: ['low', 'medium', 'high'],}
 * }]
 * - preparation plan :[{
 * day: Number,
 * focus: String,
 * task: [string ]}]
 */

 const technicalQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true,
    },
    intention: {
        type: String,
        required: true,
    },
    answer: {
        type: String,
        required: true, 
    }
},{
    _id: false
 })
 
 const behavioralQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true,
    },
    intention: {
        type: String,
        required: true,
    },
    answer: {
        type: String,
        required: true, 
    }
},{
    _id: false
 })
const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: true,
    },
    severity: {
        type: String,
        enum: ['low', 'medium', 'high'],
        required: true,
    }
},{
    _id: false
})

const preparationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: true,
    },
    focus: {
        type: String,
        required: true,
    },
    task: {
        type: [String],
        required: true,
    }

})

const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
        required: true,
    },
    resume: {
        type: String,
    },
    selfDescription: {
        type: String,
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100,
    },
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestions: [behavioralQuestionSchema],
    skillGaps: [skillGapSchema],
    preparationPlan: [preparationPlanSchema],
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users',
        required: true
    },
    title: {
        type: String,
        required: true,
    }
},{
    timestamps: true
})

const InterviewReportModel = mongoose.model("InterviewReport", interviewReportSchema);

module.exports = InterviewReportModel;