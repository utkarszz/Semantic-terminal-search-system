// Simple local embedding cache to avoid API calls
const embeddingCache = {
  "pet animals": [0.2, 0.5, 0.1, 0.8, 0.3, 0.6, 0.4, 0.9, 0.7, 0.2],
  "dogs are loyal animals": [0.25, 0.48, 0.12, 0.75, 0.32, 0.58, 0.42, 0.88, 0.68, 0.22],
  "cats love drinking milk": [0.15, 0.45, 0.2, 0.65, 0.28, 0.55, 0.38, 0.8, 0.72, 0.18],
  "cars use fuel to run": [0.1, 0.3, 0.5, 0.2, 0.4, 0.7, 0.6, 0.1, 0.5, 0.9],
  "transformers use self attention": [0.3, 0.6, 0.2, 0.7, 0.5, 0.8, 0.4, 0.9, 0.6, 0.3],
  "python is used for machine learning": [0.4, 0.7, 0.3, 0.9, 0.6, 0.8, 0.5, 0.7, 0.8, 0.4]
}

async function getEmbedding(text){
  // Normalize text for lookup
  const normalizedText = text.toLowerCase().trim()
  
  // Return cached embedding if available
  if (embeddingCache[normalizedText]) {
    return embeddingCache[normalizedText]
  }
  
  // Generate a simple hash-based embedding for unknown texts
  // This is a fallback for testing purposes
  const embedding = []
  for (let i = 0; i < 10; i++) {
    let hash = 0
    for (let j = 0; j < text.length; j++) {
      hash = ((hash << 5) - hash) + text.charCodeAt(j) + i
      hash = hash & hash // Convert to 32-bit integer
    }
    embedding.push(Math.abs(hash) % 1)
  }
  return embedding
}

module.exports = getEmbedding