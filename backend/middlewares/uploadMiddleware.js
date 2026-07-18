import multer from "multer";
import path from "path";

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
    cb(null,"uploads/");
},
filename:(req,file,cb)=>{
    const uniqueFilename=Date.now() + "-" +file.originalname;
    cb(null,uniqueFilename);
},
});

const fileFilter=(req,file,cb)=>{
    const allowedExtensions=[".log",".txt",".csv",".json",".pdf"];
    const extension=path.extname(file.originalname).toLowerCase();
    if(allowedExtensions.includes(extension)){
        cb(null,true);
    }else{
        cb(new Error("Only LOG, TXT, CSV, JSON and PDF files are allowed"),false);
    }
};

const upload=multer({storage,fileFilter,limits:{fileSize:5*1024*1024}});

export default upload;