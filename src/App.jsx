import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AuthPage from "./pages/AuthPage";


export default function App(){

return(

  <div>
    <Navbar brandName = "Nutrition-Tracker"/>

    <Routes>
      <Route path="/" element={<AuthPage mode="login"/> }/>
      <Route path="/login" element={<AuthPage mode="login"/> }/>
      <Route path="/register" element={<AuthPage mode="register"/>}/>
    </Routes>
  </div>


);
}

