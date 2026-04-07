import { Card, CardContent } from "@mui/material"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

export default function CoverageCard({ tests }){

 const coverage = Math.min(tests.length * 20, 100)

 const data = [
  { name:"Covered", value:coverage },
  { name:"Missing", value:100-coverage }
 ]

 return(

  <Card>

   <CardContent>

    <h3>AI Test Coverage</h3>

    <ResponsiveContainer width="100%" height={250}>

      <PieChart>

        <Pie
          data={data}
          dataKey="value"
          outerRadius={90}
        >

         <Cell fill="#4CAF50"/>
         <Cell fill="#FF5252"/>

        </Pie>

      </PieChart>

    </ResponsiveContainer>

   </CardContent>

  </Card>

 )

}