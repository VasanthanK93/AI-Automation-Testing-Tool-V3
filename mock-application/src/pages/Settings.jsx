import Navbar from "../components/Navbar"
import { Container, Paper, Switch } from "@mui/material"
import { useState } from "react"

export default function Settings(){

 const [notifications,setNotifications] = useState(true)

 return(

  <div>

   <Navbar/>

   <Container sx={{ mt:4 }}>

    <Paper sx={{ padding:4 }}>

     <h2>Settings</h2>

     Notifications

     <Switch
       id="notifications-toggle"
       checked={notifications}
       onChange={()=>setNotifications(!notifications)}
     />

    </Paper>

   </Container>

  </div>

 )

}