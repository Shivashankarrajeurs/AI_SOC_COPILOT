import path from "path";

import { loadDocument } from "../services/documentLoader.js";

const filePath = path.join(
    process.cwd(),
    "knowledge",
    "mitre",
    "brute-force.md"
);

const text = await loadDocument(filePath);

console.log(text);