const ollama = require("../services/ollamaService")

function extractJSON(text) {

 const match = text.match(/\{[\s\S]*\}/)

 if (!match) {
   throw new Error("No JSON object found in LLM response")
 }

 return JSON.parse(match[0])
}

async function intentAgent(ac) {

 const prompt = `
You are a QA testing AI.

Analyze the acceptance criteria and identify the testing intent.

Return ONLY valid JSON.

Example output:

{
 "type": "authentication",
 "features": ["login","session"]
}

Acceptance Criteria:
${ac}
`

 const res = await ollama(prompt)

 const json = extractJSON(res)

 return json
}

module.exports = intentAgent