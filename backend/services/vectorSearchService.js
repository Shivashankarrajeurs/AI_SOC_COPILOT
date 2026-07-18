import Knowledge from "../models/Knowledge.js";
import { generateEmbedding } from "./embeddingService.js";

export const searchKnowledge = async (question) => {

    const embedding =
    await generateEmbedding(question);

    const results =
    await Knowledge.aggregate([

        {

            $vectorSearch:{

                index:"vector_index",

                path:"embedding",

                queryVector:embedding,

                numCandidates:20,

                limit:5

            }

        },
        {
            $project:{
                embedding:0
            }
        }

    ]);

//     console.log("Embedding length:", embedding.length);
// console.log("First 5 values:", embedding.slice(0, 5));

    return results;

};