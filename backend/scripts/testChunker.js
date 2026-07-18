import { chunkText } from "../services/chunkService.js";

const text = `
Lorem ipsum dolor sit amet,
consectetur adipiscing elit.
Vestibulum feugiat.
`;

const chunks = chunkText(text, 30, 5);

console.log(chunks);