const ollama = require("../services/ollamaService")
const retrieveKnowledge = require("../rag/retrievalService")
const { sendEvent } = require("../events/pipelineEvents")

function extractJSONArray(text){

 const match = text.match(/\[[\s\S]*\]/)

 if(!match){
   throw new Error("No JSON array found in LLM response")
 }

 return JSON.parse(match[0])
}

async function generationAgent(ac, intent){

 const context = await retrieveKnowledge(ac)

 const prompt = `
You are a QA automation expert.

Generate Playwright style test cases.

Return ONLY JSON array.

Format:

[
 {
  "test_name": "string",
  "steps": ["step1","step2"],
  "expected_result": "string"
 }
]

Context:
${context}

Acceptance Criteria:
${ac}
`

 const res = await ollama(prompt)

 console.log("Generation Agent Raw Response:", res)

 const tests = extractJSONArray(res)

 sendEvent("testsGenerated", tests)

 return tests
}

module.exports = generationAgent