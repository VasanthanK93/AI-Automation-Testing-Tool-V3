const fs = require("fs")

async function screenshotAnalyzer(name){

 const img = fs.readFileSync(`./screenshots/${name}.png`,"base64")

 return img

}

module.exports = screenshotAnalyzer