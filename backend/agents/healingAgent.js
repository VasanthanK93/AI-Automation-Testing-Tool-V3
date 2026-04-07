const ollama = require("../services/ollamaService")

async function healingAgent(analysis){

const fixes=[]

for(const a of analysis){

 const prompt=`
Test failed due to:

${a.reason}

Generate corrected Playwright selector.
`

 const fix = await ollama(prompt)

 fixes.push({
  test:a.test,
  fix
 })

}
console.log("Healing Suggestions:", fixes)
return fixes

}

module.exports = healingAgent