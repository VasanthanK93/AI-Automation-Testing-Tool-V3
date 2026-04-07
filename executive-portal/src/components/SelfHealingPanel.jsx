import { Card, CardContent } from "@mui/material"

export default function SelfHealingPanel({ fixes }){

 return(

  <Card>

   <CardContent>

    <h3>Self Healing Suggestions</h3>

    {fixes.map((f,i)=>(
      <p key={i}>
       <b>{f.test}</b> → {f.fix}
      </p>
    ))}

   </CardContent>

  </Card>

 )

}