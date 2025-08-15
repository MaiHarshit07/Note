import './App.css'

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Paste from "./components/Paste";
import { createBrowserRouter, RouterProvider } from "react-router";
import ViewPaste from "./components/ViewPaste";

const router=createBrowserRouter(
  [
   {
     path:"/",
     element:
     <div>
        <Navbar/>
        <Home/>
     </div>
   },
      {
     path:"/ViewPaste",
     element:
     <div>
        <Navbar/>
         <ViewPaste/>
     </div>
   },
   {
     path:"/paste",
     element:
     <div>
      <Navbar/>
      <Paste/>

     </div>
   },
   {
     path:"/pastes/:id",
     element:
     <div>
      <Navbar/>
      <viewPaste/>
     </div>
   },
  ]
);

function App() {
 
  // sabse pehle hum  apne feature ko redux toolkit se
  // phir slice create karna hai 
  // phir hum routes set kar denge
  
  return (
  <>
   <RouterProvider router ={router}/>
  </>
  )
}

export default App
