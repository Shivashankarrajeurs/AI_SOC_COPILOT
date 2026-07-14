export const normalizeLog=(logText,fileInfo)=>{
   const lines = logText
        .split("\n")
        .map(line => line.trim())
        .filter(line => line !== "");

    const content = lines.map(line => {

        const match = line.match(
            /^(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2})\s+(INFO|WARNING|ERROR)\s+(.*)$/
        );

        if (match) {

            return {

                timestamp: match[1],

                level: match[2],

                message: match[3]

            };

        }

        return {

            timestamp: null,

            level: "UNKNOWN",

            message: line

        };

    });

    return {

        type: "log",

        content,

        metadata: {

            fileName: fileInfo.originalname,

            fileType: ".log",

            size: fileInfo.size,

            totalEntries: content.length

        }

    };
};