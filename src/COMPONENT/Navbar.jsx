import { useState } from "react";
import logo from "../assets/IMAGE/logo-ARxT8AzD.jpeg"
import {FiMenu} from 'react-icons/fi'
import {Button, Container} from '@mui/material'
import "./Navbar.css";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <Container>
    <nav className="navbar">
      {/* LOGO */}
      <div className="logo">
        <img src={logo} alt="" />
      </div>


      {/* MENUES */}
      <div className="menue">
       <ul>
          <li>Home</li>
          <li>Offers</li>
          <li>Special Offers</li>
          <li>Contact</li>
          <Button>Login Now</Button>
       </ul>
      </div>

      {/* MENUE HAM */}
      <div className="hambugger" onClick={() => setOpen(!open)}>
        
       <FiMenu size={30} />
      </div>


      {/* HAM MENUE */}
      <div className={`ham-menue ${ open ? "show" : ""}`}>
        <ul onClick={() => setOpen(false)}>
          <li>Home</li>
          <li>Offers</li>
          <li>Special Offers</li>
          <li>Contact</li>
           <Button>Login Now</Button>
        </ul>
      </div>

    </nav>
    </Container>
  );
}

export default App;