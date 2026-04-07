import {
 Table, TableHead, TableRow,
 TableCell, TableBody, Chip,
 Card, CardContent
} from "@mui/material"

import { useEffect } from "react"

export default function TestCaseTable({ tests, results }){

 const statusMap = {}

 results.forEach(r=>{
  statusMap[r.name] = r.status
 })

 return(

  <Card>

   <CardContent>

    <h3>Generated Test Cases</h3>

    <Table>

     <TableHead>
      <TableRow>
       <TableCell>Test Name</TableCell>
       <TableCell>Status</TableCell>
      </TableRow>
     </TableHead>

     <TableBody>

      {tests.map((t,i)=>{
        const status = statusMap[t.test_name] || "Pending"

        return(

        <TableRow key={i}>

         <TableCell>{t.test_name}</TableCell>

         <TableCell>

          <Chip
           label={status}
           color={
            status==="Passed"
             ? "success"
             : status==="Failed"
             ? "error"
             : "Running"
           }
          />

         </TableCell>

        </TableRow>

        )

      })}

     </TableBody>

    </Table>

   </CardContent>

  </Card>

 )
}