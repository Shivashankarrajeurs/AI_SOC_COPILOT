import "./config/env.js";
import express from "express";
import cors from "cors";

import authroutes from "./routes/authroutes.js";
import reportroutes from "./routes/reportRoutes.js";

import connectDB from "./config/db.js";

// import dns from 'node:dns';
// dns.setServers(['8.8.8.8', '1.1.1.1']);



const app = express();

connectDB();

app.use(cors({
    origin:[
        "http://localhost:5173",
        process.env.FRONTEND_URL,
    ]
}));
app.use(express.json());

app.use("/account", authroutes);
app.use("/report",reportroutes);

app.get("/", (req, res) => {
    res.json({ status: "ok" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at ${PORT}`);
});