import { rateLimit } from "express-rate-limit";

export const aiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes

    max: 10, // 10 requests per IP every 15 minutes

    message: {
        success: false,
        message: "AI request limit reached. Please try again after 15 minutes."
    },

    standardHeaders: true,
    legacyHeaders: false,
});