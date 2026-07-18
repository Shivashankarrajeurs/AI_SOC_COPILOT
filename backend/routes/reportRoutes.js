import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";
import {uploadReport} from "../controllers/reportController.js";
import multer from "multer";

import { getAllReports } from "../controllers/reportController.js";
import { getReportById } from "../controllers/reportController.js";
import { deleteReport } from "../controllers/reportController.js";
import { getDashboardStats } from "../controllers/reportController.js";
import {askReportQuestion} from "../controllers/chatController.js";
import { aiLimiter } from "../middlewares/aiLimiter.js";
const router=express.Router();

router.post(
    "/upload",
    authMiddleware,
    aiLimiter,
    (req, res, next) => {

        upload.single("logFile")(req, res, (err) => {

            if (err instanceof multer.MulterError) {

                if (err.code === "LIMIT_FILE_SIZE") {

                    return res.status(400).json({
                        success: false,
                        message: "File size must not exceed 5 MB."
                    });

                }

            }

            if (err) {

                return res.status(400).json({
                    success: false,
                    message: err.message
                });

            }

            next();

        });

    },
    uploadReport
);

router.get(
    "/dashboard/stats",
    authMiddleware,
    getDashboardStats
);


router.get(
    "/",
    authMiddleware,
    getAllReports
);

router.get(
    "/:id",
    authMiddleware,
    getReportById
);

router.delete(
    "/:id",
    authMiddleware,
    deleteReport
);

router.post("/:id/chat",authMiddleware,aiLimiter,askReportQuestion);


export default router;