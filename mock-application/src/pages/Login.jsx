import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { loginUser } from "../services/authService"

import {
 Container,
 Paper,
 TextField,
 Button,
 Typography,
 Box
} from "@mui/material"

export default function Login(){

 const navigate = useNavigate()

 const [email,setEmail] = useState("")
 const [password,setPassword] = useState("")

 const handleLogin = () => {

  const success = loginUser(email,password)

  if(success){
   navigate("/dashboard")
  }
  else{
   alert("Invalid credentials")
  }

 }

 return(

  <Box
   sx={{
    height:"100vh",
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    background:"#121212"
   }}
  >

   <Container maxWidth="sm">

    <Paper elevation={4} sx={{ padding:4 }}>

     <Typography variant="h5" gutterBottom>
       Mock Application Login
     </Typography>

     <TextField
       id="email"
       label="Email"
       fullWidth
       margin="normal"
       onChange={(e)=>setEmail(e.target.value)}
     />

     <TextField
       id="password"
       label="Password"
       type="password"
       fullWidth
       margin="normal"
       onChange={(e)=>setPassword(e.target.value)}
     />

     <Button
       id="login"
       variant="contained"
       fullWidth
       sx={{ mt:2 }}
       onClick={handleLogin}
     >
       LOGIN
     </Button>

    </Paper>

   </Container>

  </Box>

 )

}