export const normalizeTxt = (text, fileInfo) => {

    return {

        type: "text",

        content: text.trim(),

        metadata: {

            fileName: fileInfo.originalname,

            fileType: ".txt",

            size: fileInfo.size

        }

    };

};