function cosineSimilarity(vecA, vecB) {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  normA = Math.sqrt(normA);
  normB = Math.sqrt(normB);
  return dotProduct / (normA * normB);
}
module.exports = cosineSimilarity

//  dotProduct += vecA[i] * vecB[i]; ye na har vector mei same position pe value ko multiply krke add krta hai jo hmlog dot prod mei krte hai
// normA and normB magnitude nikalne ke liye hai, har element ka square karke add krke uska square root lete hai
// dotProduct / (normA * normB); ye final cosine similarity nikalta hai, dot product ko dono vectors ke magnitude ke product se divide krke.