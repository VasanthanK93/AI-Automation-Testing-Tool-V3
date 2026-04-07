export const loginUser = (email, password) => {

 if(email === "test@demo.com" && password === "password123"){

   localStorage.setItem("token","demo-token")

   return true
 }

 return false
}

export const logoutUser = () => {
 localStorage.removeItem("token")
}

export const isAuthenticated = () => {
 return !!localStorage.getItem("token")
}