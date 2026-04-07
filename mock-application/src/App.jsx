import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Profile from "./pages/Profile"
import Settings from "./pages/Settings"
import Admin from "./pages/Admin"

import ProtectedRoute from "./components/ProtectedRoute"

function App(){

 return(

  <BrowserRouter>

   <Routes>

    <Route path="/login" element={<Login/>} />

    <Route
      path="/dashboard"
      element={
        <ProtectedRoute>
          <Dashboard/>
        </ProtectedRoute>
      }
    />

    <Route
      path="/profile"
      element={
        <ProtectedRoute>
          <Profile/>
        </ProtectedRoute>
      }
    />

    <Route
      path="/settings"
      element={
        <ProtectedRoute>
          <Settings/>
        </ProtectedRoute>
      }
    />

    <Route
      path="/admin"
      element={
        <ProtectedRoute>
          <Admin/>
        </ProtectedRoute>
      }
    />

   </Routes>

  </BrowserRouter>

 )

}

export default App