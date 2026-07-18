import { generateEmbedding } from "../services/embeddingService.js";

const vector =
await generateEmbedding(
"Brute force attack"
);

console.log(vector.length);

console.log(vector.slice(0,10));