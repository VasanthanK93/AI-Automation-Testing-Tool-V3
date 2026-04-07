import { Card, CardContent } from "@mui/material"

export default function ExecutionTimeline({ logs }){

 return(

  <Card>

   <CardContent>

    <h3>AI Execution Timeline</h3>

    {logs.map((log,index)=>(
      <div key={index} style={{marginBottom:8}}>
        {log}
      </div>
    ))}

   </CardContent>

  </Card>

 )

}