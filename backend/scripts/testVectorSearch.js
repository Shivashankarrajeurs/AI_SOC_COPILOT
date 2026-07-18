import "../config/env.js";

import connectDB from "../config/db.js";

import { searchKnowledge } from "../services/vectorSearchService.js";
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);
await connectDB();

const results =
await searchKnowledge(
    "How can I prevent brute force attacks?"
);

console.log(results);