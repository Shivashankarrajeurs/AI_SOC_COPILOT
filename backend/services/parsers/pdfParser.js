import fs from "fs/promises";
import pdf from "@cedrugs/pdf-parse";;

export const parsePdf = async (filePath) => {
  const buffer = await fs.readFile(filePath);

  const data = await pdf(buffer);

  return data.text;
};

