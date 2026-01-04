import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cards from "./components/Card";
import Mui from "./components/MUICard";
import View from "./Pages/View";
import Forms from "./components/Form";
import Add from "./Pages/Add";
import { ToastContainer, toast } from "react-toastify";
import  Edit from './Pages/Edit';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <ToastContainer />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<View />} />
          <Route path="/add" element={<Add/>} />
             <Route path="/edit/:edit" element={<Edit/>} />
        </Routes>
       
      </BrowserRouter>
    </>
  );
}

export default App;
