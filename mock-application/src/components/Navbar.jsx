import { AppBar, Toolbar, Button, Typography } from "@mui/material"
import { Link, useNavigate } from "react-router-dom"
import { logoutUser } from "../services/authService"

export default function Navbar(){

 const navigate = useNavigate()

 const logout = () => {
  logoutUser()
  navigate("/login")
 }

 return(

  <AppBar position="static">

   <Toolbar>

    <Typography variant="h6" sx={{ flexGrow:1 }}>
      Mock SaaS Application
    </Typography>

    <Button color="inherit" component={Link} to="/dashboard">
      Dashboard
    </Button>

    <Button color="inherit" component={Link} to="/profile">
      Profile
    </Button>

    <Button color="inherit" component={Link} to="/settings">
      Settings
    </Button>

    <Button color="inherit" component={Link} to="/admin">
      Admin
    </Button>

    <Button color="inherit" onClick={logout}>
      Logout
    </Button>

   </Toolbar>

  </AppBar>

 )

}