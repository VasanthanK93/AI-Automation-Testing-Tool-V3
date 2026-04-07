const express = require("express")
const cors = require("cors")
const multer = require("multer")

const parseAC = require("./services/acParser")
const runPipeline = require("./orchestrator/agentOrchestrator")
const {
 registerClient,
 removeClient
} = require("./events/pipelineEvents")

const app = express()

app.use(cors())
app.use(express.json())

/*
File Upload Setup
*/
const upload = multer({
 dest: "uploads/"
})

/*
Health Check
*/
app.get("/", (req,res)=>{
 res.send("Autonomous QA Agent Backend Running")
})

app.get("/pipeline-stream", (req, res) => {

 res.setHeader("Content-Type", "text/event-stream")
 res.setHeader("Cache-Control", "no-cache")
 res.setHeader("Connection", "keep-alive")

 registerClient(res)

 req.on("close", () => {
   removeClient(res)
 })

})

/*
Upload Acceptance Criteria
Triggers AI Pipeline
*/
app.post("/api/upload-ac", upload.single("file"), async (req,res)=>{

 try{

  console.log("Uploading AC document...")

  const filePath = req.file.path

  /*
  Parse Word Document
  */

  const acText = await parseAC(filePath)

  console.log("AC Parsed")

  /*
  Run Agent Pipeline
  */

  const result = await runPipeline(acText)

  res.json({
   message:"Pipeline completed",
   tests: result.tests,
   results: result.results,
   healed: result.healed
  })

 }
 catch(err){

  console.error(err)

  res.status(500).json({
   error:"Pipeline execution failed"
  })

 }

})



/*
Execute Tests Only
*/
app.post("/api/run-tests", async (req,res)=>{

 try{

  const tests = req.body.tests

  const runPipeline = require("./agents/executionAgent")

  const results = await runPipeline(tests)

  res.json(results)

 }
 catch(err){

  res.status(500).json({
   error:"Test execution failed"
  })

 }

})


/*
Return Results
*/
app.get("/api/results",(req,res)=>{

 res.json({
  status:"No persistence layer yet"
 })

})


/*
Start Server
*/

const PORT = 5000

app.listen(PORT,()=>{
 console.log(`Autonomous QA backend running on port ${PORT}`)
})