const mammoth = require("mammoth")

async function parseAC(filePath){

 try{

  const result = await mammoth.extractRawText({
    path:filePath
  })

  const text = result.value

  return cleanAC(text)

 }
 catch(err){

  console.error("AC parsing error:",err)

  throw err

 }

}

function cleanAC(text){

 return text
   .replace(/\n/g," ")
   .replace(/\s+/g," ")
   .trim()

}

module.exports = parseAC