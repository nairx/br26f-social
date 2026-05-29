import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <div className="header">
      <div>Social Media App</div>
      <div>
        <li><Link to="home">Home</Link></li>
        <li><Link to="albums">Albums</Link></li>
       <li><Link to="todos">Todos</Link></li>
        <li><Link to="logout">Logout</Link></li>
      </div>
    </div>
  );
}
