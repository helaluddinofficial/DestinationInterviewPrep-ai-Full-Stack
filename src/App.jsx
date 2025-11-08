import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import LandingPage from "./pages/LandingPage"
import LoginForm from "./components/LoginForm"
import SignUpForm from "./components/SignUp"
import Dashboard from "./components/Dashboard"

const App = () => {
  return (
   <>
   <Router>
    <Routes>
      <Route path="/" element={<LandingPage/>}/>
      <Route path="/login" element={<LoginForm/>}/>
      <Route path="/signup" element={<SignUpForm/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
    </Routes>
   </Router>
   </>
  )
}

export default App
