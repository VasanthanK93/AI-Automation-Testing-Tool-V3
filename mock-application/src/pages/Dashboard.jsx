import Navbar from "../components/Navbar"
import { Container, Typography, Paper } from "@mui/material"

export default function Dashboard(){

 return(

  <div>

   <Navbar/>

   <Container sx={{ mt:4 }}>

    <Paper sx={{ padding:4 }}>

     <Typography variant="h4" id="dashboard-title">
      Dashboard
     </Typography>

     <Typography sx={{ mt:2 }}>
      Welcome to the mock SaaS application.
     </Typography>

    </Paper>

   </Container>

  </div>

 )

}