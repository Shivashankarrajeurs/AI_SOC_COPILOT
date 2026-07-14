import fs from "fs/promises";

export const parseTxt = async (filePath) => {
  return await fs.readFile(filePath, "utf8");
};

