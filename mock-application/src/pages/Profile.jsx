import Navbar from "../components/Navbar"
import { Container, TextField, Button, Paper } from "@mui/material"
import { useState } from "react"

export default function Profile(){

 const [name,setName] = useState("John Doe")

 const save = () => {
  alert("Profile Updated")
 }

 return(

  <div>

   <Navbar/>

   <Container sx={{ mt:4 }}>

    <Paper sx={{ padding:4 }}>

     <h2>Profile</h2>

     <TextField
       id="profile-name"
       label="Name"
       value={name}
       fullWidth
       margin="normal"
       onChange={(e)=>setName(e.target.value)}
     />

     <Button
       id="save-profile"
       variant="contained"
       onClick={save}
     >
       Save
     </Button>

    </Paper>

   </Container>

  </div>

 )

}