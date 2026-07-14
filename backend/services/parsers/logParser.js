import fs from "fs/promises";

export const parseLog=async(filePath)=>{
    try{
       const logContent=await fs.readFile(filePath,"utf8");
       return logContent;
    }catch(err){
        throw new Error("Error reading log file:" +err.message);
    }
};