import Report from "../models/Report.js";
import { parseLog } from "../services/parsers/logParser.js";
import {parseFile} from "../services/parserService.js";
import fs from "fs/promises";
import { normalizeFile } from "../services/normalizerService.js";
import { analyzeSecurityData } from "../services/geminiService.js";

export const uploadReport=async(req,res)=>{
    try{
        if(!req.file){
            return res.status(400).json({
                success:false,
                message:"No file uploaded"
            });
        }
      
        //Text Extraction
        const extractedContent=await parseFile(req.file.path);

       const normalizedContent =
    normalizeFile(
        extractedContent,
        req.file
    );
  
    const analysis = await analyzeSecurityData(normalizedContent);


//    console.log(req.file);
//    console.log(extractedContent);
//    console.log(normalizedContent);
      const savedReport = await Report.create({
  user: req.user._id,

  fileName: req.file.originalname,

  fileType: req.file.mimetype,

  attack: analysis.attack,

  severity: analysis.severity,

  confidence: analysis.confidence,

  summary: analysis.summary,

  recommendations: analysis.recommendations,
});
   console.log(analysis);
        res.status(201).json({
      success: true,
      message: "Report analyzed successfully",
      report:savedReport
    });
    }catch(error){
          res.status(500).json({
      success: false,
      message: error.message,
    });
    }finally{
        if(req.file){
            await fs.unlink(req.file.path).catch(()=>{});
        }
    }
};




export const getAllReports = async (req, res) => {

    try {

        const reports = await Report.find({
            user: req.user._id
        })
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: reports.length,
            reports
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


export const getReportById = async (req, res) => {

    try {

        const report = await Report.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!report) {

            return res.status(404).json({
                success: false,
                message: "Report not found"
            });

        }

        res.status(200).json({
            success: true,
            report
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

export const deleteReport = async (req, res) => {

    try {

        const report = await Report.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!report) {

            return res.status(404).json({
                success: false,
                message: "Report not found"
            });

        }

        res.status(200).json({
            success: true,
            message: "Report deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

export const getDashboardStats = async (req, res) => {

    try {

        const reports = await Report.find({
            user: req.user._id
        });

        const stats = {
            totalReports: reports.length,
            low: 0,
            medium: 0,
            high: 0,
            critical: 0
        };

        reports.forEach((report) => {

            switch (report.severity) {

                case "Low":
                    stats.low++;
                    break;

                case "Medium":
                    stats.medium++;
                    break;

                case "High":
                    stats.high++;
                    break;

                case "Critical":
                    stats.critical++;
                    break;

            }

        });

        res.status(200).json({
            success: true,
            stats
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};







