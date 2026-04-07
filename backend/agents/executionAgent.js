const playwrightService = require("../services/playwrightService")
const { sendEvent } = require("../events/pipelineEvents")

async function executionAgent(tests){

const results=[]

for(const t of tests){

sendEvent("testRunning", { name: t.test_name })

 const r = await playwrightService.run(t)

 results.push({
  name:t.test_name,
  status:r
 })

}
console.log("Execution Results:", results)

sendEvent("testResult", results)

return results
}

module.exports = executionAgent