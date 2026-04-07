const visionAnalyzer = require("../vision/screenshotAnalyzer")
const ollama = require("../services/ollamaService")

async function failureAgent(results){

const failed = results.filter(r=>r.status==="Failed")

const analysis=[]

for(const f of failed){

 const screenshot = await visionAnalyzer(f.name)

 const prompt=`
Test failed.

Screenshot:
${screenshot}

Explain root cause.
`

 const cause = await ollama(prompt)

 analysis.push({
  test:f.name,
  reason:cause
 })

}
console.log("Failure Analysis:", analysis)
return analysis

}

module.exports = failureAgent