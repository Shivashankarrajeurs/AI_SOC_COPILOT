export const normalizeCsv = (rows, fileInfo) => {

    return {

        type: "csv",

        content: rows,

        metadata: {

            fileName: fileInfo.originalname,

            fileType: ".csv",

            size: fileInfo.size,

            totalRows: rows.length

        }

    };

};