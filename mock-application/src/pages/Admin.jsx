import Navbar from "../components/Navbar"
import { Container, Paper } from "@mui/material"

export default function Admin(){

 return(

  <div>

   <Navbar/>

   <Container sx={{ mt:4 }}>

    <Paper sx={{ padding:4 }}>

     <h2>Admin Panel</h2>

     <p id="admin-message">
      Only administrators should access this page.
     </p>

    </Paper>

   </Container>

  </div>

 )

}