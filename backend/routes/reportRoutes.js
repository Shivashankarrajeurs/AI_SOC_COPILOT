import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";
import {uploadReport} from "../controllers/reportController.js";

import { getAllReports } from "../controllers/reportController.js";
import { getReportById } from "../controllers/reportController.js";
import { deleteReport } from "../controllers/reportController.js";
import { getDashboardStats } from "../controllers/reportController.js";
import {askReportQuestion} from "../controllers/chatController.js";
const router=express.Router();

router.post("/upload",authMiddleware,upload.single("logFile"),uploadReport);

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

router.post("/:id/chat",authMiddleware,askReportQuestion);


export default router;