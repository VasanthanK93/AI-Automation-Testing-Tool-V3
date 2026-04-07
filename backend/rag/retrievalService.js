const getKnowledge = require("./vectorStore")

/*
Simple keyword based retrieval
(simulates vector search for demo)
*/

function retrieveKnowledge(query){

 const knowledge = getKnowledge()

 const matches = knowledge.filter(item =>
   query.toLowerCase().includes(item.text.split(" ")[0].toLowerCase())
 )

 const context = matches.map(m => m.text).join("\n")

 return context

}

module.exports = retrieveKnowledge