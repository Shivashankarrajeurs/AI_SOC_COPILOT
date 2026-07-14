import path from "path";

import { normalizeLog } from "./normalizers/logNormalizer.js";
import { normalizeTxt } from "./normalizers/txtNormalizer.js";
import { normalizePdf } from "./normalizers/pdfNormalizer.js";
import { normalizeCsv } from "./normalizers/csvNormalizer.js";
import { normalizeJson } from "./normalizers/jsonNormalizer.js";

export const normalizeFile = (parsedContent, fileInfo) => {

    const extension = path
        .extname(fileInfo.originalname)
        .toLowerCase();

    switch (extension) {

        case ".log":
            return normalizeLog(parsedContent, fileInfo);

        case ".txt":
            return normalizeTxt(parsedContent, fileInfo);

        case ".pdf":
            return normalizePdf(parsedContent, fileInfo);

        case ".csv":
            return normalizeCsv(parsedContent, fileInfo);

        case ".json":
            return normalizeJson(parsedContent, fileInfo);

        default:
            throw new Error("Unsupported File Type");
    }

};