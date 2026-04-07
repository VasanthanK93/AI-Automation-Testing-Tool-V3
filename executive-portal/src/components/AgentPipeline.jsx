import { useEffect, useState } from "react"
import { Card, CardContent, Box, Typography } from "@mui/material"

const steps = [
 "Intent",
 "Generation",
 "Execution",
 "FailureAnalysis",
 "SelfHealing"
]

export default function AgentPipeline(){

 const [status,setStatus] = useState({})

 useEffect(()=>{

  const eventSource = new EventSource("http://localhost:5000/pipeline-stream")

  eventSource.onmessage = (event)=>{

   const data = JSON.parse(event.data)

   setStatus(prev => ({
     ...prev,
     [data.step]: data.status
   }))

  }

  return () => eventSource.close()

 },[])

 return(

  <Card>

   <CardContent>

    <Typography variant="h6">
     Agent Pipeline
    </Typography>

    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      mt={3}
    >

     {steps.map((step)=>{

       const state = status[step]

       let color = "#ccc"

       if(state==="running") color="#ff9800"
       if(state==="done") color="#4caf50"

       return(

        <Box
          key={step}
          sx={{
           width:120,
           height:60,
           borderRadius:2,
           display:"flex",
           alignItems:"center",
           justifyContent:"center",
           background:color,
           color:"white",
           fontWeight:"bold",
           animation: state==="running" ? "pulse 1.5s infinite" : "none"
          }}
        >
          {step}
        </Box>

       )

     })}

    </Box>

   </CardContent>

  </Card>

 )
}