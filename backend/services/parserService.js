import path from "path";

import {parseCsv} from "./parsers/csvParser.js";
import { parseJson } from "./parsers/jsonParser.js";
import { parseLog } from "./parsers/logParser.js";
import { parsePdf } from "./parsers/pdfParser.js";
import { parseTxt } from "./parsers/txtParser.js";


export const parseFile = async (filePath) => {

    const extension = path.extname(filePath).toLowerCase();

    switch (extension) {

        case ".log":
            return await parseLog(filePath);

        case ".txt":
            return await parseTxt(filePath);

        case ".csv":
            return await parseCsv(filePath);

        case ".json":
            return await parseJson(filePath);

        case ".pdf":
            return await parsePdf(filePath);

        default:
            throw new Error("Unsupported file type");
    }

};

