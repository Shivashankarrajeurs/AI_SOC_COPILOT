import fs from "fs/promises";
import path from "path";

export const loadDocument = async (filePath) => {

    const content = await fs.readFile(
        filePath,
        "utf-8"
    );

    return content;

};