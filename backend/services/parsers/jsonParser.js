import fs from "fs/promises";

export const parseJson = async (filePath) => {
  const jsonData = await fs.readFile(filePath, "utf8");

  return JSON.parse(jsonData);
};

