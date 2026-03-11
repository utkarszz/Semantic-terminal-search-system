const documents = require('./data')
const getEmbedding = require('./embeddings')
const cosineSimilarity = require('./cosine')

async function semanticSearch(query){
  const queryEmbedding = await getEmbedding(query)
  const scores =[]
  for(const doc of documents){
    const docEmbedding = await getEmbedding(doc)
    const similarity = cosineSimilarity(queryEmbedding, docEmbedding)
    scores.push({ doc, similarity })
  }
  scores.sort((a,b) => b.similarity - a.similarity)
  return scores [0]
}

async function run(){
  const result = await semanticSearch("pet animals")
  console.log("most relevent sentence:");
  console.log(result);
  
  
}
run()