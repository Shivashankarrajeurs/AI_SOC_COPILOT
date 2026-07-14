export const normalizeJson = (json, fileInfo) => {

    return {

        type: "json",

        content: json,

        metadata: {

            fileName: fileInfo.originalname,

            fileType: ".json",

            size: fileInfo.size

        }

    };

};