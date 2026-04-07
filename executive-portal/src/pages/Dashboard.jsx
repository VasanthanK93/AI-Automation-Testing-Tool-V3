import { useState, useEffect } from "react"
import { Grid, Container, Typography } from "@mui/material"

import UploadAC from "../components/UploadAC"
import TestCaseTable from "../components/TestCaseTable"
import CoverageCard from "../components/CoverageCard"
import AgentPipeline from "../components/AgentPipeline"
import FailureGraph from "../components/FailureGraph"
import SelfHealingPanel from "../components/SelfHealingPanel"

export default function Dashboard(){

 const [tests,setTests] = useState([])
 const [results,setResults] = useState([])
 const [fixes,setFixes] = useState([])
 const [logs,setLogs] = useState([])

useEffect(() => {

 const eventSource = new EventSource("http://localhost:5000/pipeline-stream")

 eventSource.onmessage = (event) => {

   const data = JSON.parse(event.data)

   if(data.step === "testsGenerated"){
     setTests(data.status)
   }

   if(data.step === "testResult"){
     setResults(prev => [...prev, data.status])
   }

 }

 return () => eventSource.close()

}, [])

 return(

  <Container maxWidth="xl" sx={{ mt:4 }}>

   <Typography variant="h3" gutterBottom>
    Autonomous QA Dashboard
   </Typography>

   <Grid container spacing={3}>

    {/* Upload */}
    <Grid item size={12}>
      <UploadAC setTests={setTests} setResults={setResults}/>
    </Grid>

    {/* Pipeline */}
    <Grid item size={12}>
      <AgentPipeline/>
    </Grid>

    {/* Coverage + Failure */}
    <Grid item size={12}>
      <CoverageCard tests={tests}/>
    </Grid>

    <Grid size={12}>
      <FailureGraph results={results}/>
    </Grid>

    {/* Test Cases */}
    <Grid item size={12}>
      <TestCaseTable tests={tests} results={results} />
    </Grid>

    {/* Self Healing */}
    <Grid item size={12}>
      <SelfHealingPanel fixes={fixes}/>
    </Grid>

   </Grid>

  </Container>

 )

}