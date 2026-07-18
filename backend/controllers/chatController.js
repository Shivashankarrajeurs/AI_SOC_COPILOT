import Report from "../models/Report.js";
import {askGemini} from "../services/chatService.js";


export const askReportQuestion = async (req, res) => {

    try {

        const { question } = req.body;

        if (!question) {

            return res.status(400).json({
                success: false,
                message: "Question is required."
            });

        }

        const report = await Report.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!report) {

            return res.status(404).json({
                success: false,
                message: "Report not found."
            });

        }
        const reportContext = {
        attack: report.attack,
         severity: report.severity,
        confidence: report.confidence,
        summary: report.summary,
    recommendations: report.recommendations,
      };
        const answer = await askGemini(
         reportContext,
             question
           );

       return res.status(200).json({
    success: true,
    answer
    });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};