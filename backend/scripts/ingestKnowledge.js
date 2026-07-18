import "../config/env.js";
import dns from 'node:dns';

dns.setServers(["8.8.8.8", "1.1.1.1"]);

import connectDB from "../config/db.js";

import path from "path";
import fs from "fs/promises";

import Knowledge from "../models/Knowledge.js";

import { loadDocument } from "../services/documentLoader.js";

import { chunkText } from "../services/chunkService.js";

import { generateEmbedding } from "../services/embeddingService.js";


const getMarkdownFiles = async (dir) => {

    let files = [];

    const entries = await fs.readdir(dir, {
        withFileTypes: true
    });

    for (const entry of entries) {

        const fullPath = path.join(dir, entry.name);

        if (entry.isDirectory()) {

            const nestedFiles =
                await getMarkdownFiles(fullPath);

            files.push(...nestedFiles);

        } else if (entry.name.endsWith(".md")) {

            files.push(fullPath);

        }

    }

    return files;

};
await connectDB();
await Knowledge.deleteMany({});
console.log("Existing knowledge cleared.");

const knowledgePath = path.join(
    process.cwd(),
    "knowledge"
);

const files = await getMarkdownFiles(knowledgePath);

for (const filePath of files) {

    console.log(`Processing: ${filePath}`);
    
    // Delete old chunks of this file
    await Knowledge.deleteMany({
        source: path.basename(filePath)
    });


    const text = await loadDocument(filePath);

    const chunks = chunkText(text);

    for (const chunk of chunks) {

        const embedding =
            await generateEmbedding(chunk);

        await Knowledge.create({

            title: path.basename(filePath, ".md"),

            category: path.basename(path.dirname(filePath)),

            source: path.basename(filePath),

            chunk,

            embedding

        });

        console.log(`Saved chunk from ${path.basename(filePath)}`);

    }

}

console.log("All knowledge files ingested successfully.");

process.exit();