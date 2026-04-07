const axios = require("axios")

async function ollama(prompt) {

 const response = await axios.post(
   "http://localhost:11434/api/generate",
   {
     model: "llama3.2",
     prompt: prompt,
     stream: false,
     options: {
       temperature: 0,
       top_p: 0.9
     }
   }
 )

 return response.data.response
}

module.exports = ollama