const intentAgent = require("../agents/intentAgent")
const generationAgent = require("../agents/generationAgent")
const executionAgent = require("../agents/executionAgent")
const failureAgent = require("../agents/failureAgent")
const healingAgent = require("../agents/healingAgent")

async function runPipeline(acText){

 console.log("Step 1: Intent detection")

 const intent = await intentAgent(acText)

 console.log("Intent Result:", intent)

 console.log("Step 2: Generate tests")

 const tests = await generationAgent(acText, intent)

 console.log("Step 3: Execute tests")

 const results = await executionAgent(tests)

 console.log("Step 4: Analyze failures")

 const analysis = await failureAgent(results)

 console.log("Step 5: Self healing")

 const healed = await healingAgent(analysis)

 return {
  tests,
  results,
  healed
 }

}

const { sendEvent } = require("../events/pipelineEvents")

async function runPipeline(ac){

 sendEvent("Intent","running")

 console.log("Step 1: Intent detection")

 const intent = await intentAgent(ac)

 sendEvent("Intent","done")

 sendEvent("Generation","running")

  console.log("Step 2: Generate tests")

 const tests = await generationAgent(ac,intent)

 sendEvent("Generation","done")

 sendEvent("Execution","running")

  console.log("Step 3: Execute tests")

 const results = await executionAgent(tests)

 sendEvent("Execution","done")

 sendEvent("FailureAnalysis","running")

 console.log("Step 4: Analyze failures")

 const failures = await failureAgent(results)

 sendEvent("FailureAnalysis","done")

 sendEvent("SelfHealing","running")

 console.log("Step 5: Self healing")

 const healed = await healingAgent(failures)

 sendEvent("SelfHealing","done")

 return { tests, results, healed }

}

module.exports = runPipeline