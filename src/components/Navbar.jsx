// src/components/Navbar.jsx
import React from 'react';

import { NavLink } from "react-router-dom";


export default function Navbar() {
  return (
    <div className='flex flex-column justify-evenly font-semibold bg-sky-50'>
      <NavLink className='font-bold'  to="/">
        Home
      </NavLink>
     
      <NavLink className='font-bold' to="/paste">
        Paste
      </NavLink>
   </div>
  );
}
