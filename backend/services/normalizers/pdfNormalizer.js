export const normalizePdf = (text, fileInfo) => {

    return {

        type: "pdf",

        content: text.trim(),

        metadata: {

            fileName: fileInfo.originalname,

            fileType: ".pdf",

            size: fileInfo.size

        }

    };

};