const ollama = require("../services/ollamaService")

async function embed(text){

 const res = await ollama(`
Create embedding vector for:
${text}
`)

 return res

}

module.exports = embed