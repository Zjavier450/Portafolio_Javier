
import { BrowserRouter, Routes, Route } from "react-router";
import Landing from "./pages/Landing";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Register from "./pages/Register/Register";



const App = () => {
  return (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="login" element={<Login />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="register" element={<Register />} />
    </Routes>
  </BrowserRouter>
  )
}

export default App

