import { Card, CardContent } from "@mui/material"
import {
 BarChart,
 Bar,
 XAxis,
 YAxis,
 ResponsiveContainer,
 Cell
} from "recharts"

export default function FailureGraph({ results }){

 const pass = results.filter(r=>r.status==="Passed").length
 const fail = results.filter(r=>r.status==="Failed").length

 const data = [
  { name:"Passed", value:pass },
  { name:"Failed", value:fail }
 ]

 const colors = {
  Passed:"#4caf50",
  Failed:"#f44336"
 }

 return(

  <Card>

   <CardContent>

    <h3>Failure Root Cause</h3>

    <ResponsiveContainer width="100%" height={250}>

      <BarChart data={data}>

        <XAxis dataKey="name"/>
        <YAxis/>

        <Bar dataKey="value">

          {data.map((entry,index)=>(
            <Cell
             key={index}
             fill={colors[entry.name]}
            />
          ))}

        </Bar>

      </BarChart>

    </ResponsiveContainer>

   </CardContent>

  </Card>

 )
}