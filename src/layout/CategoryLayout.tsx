import { NavLink, Outlet } from "react-router";

import "./category-layout.css";

export function CategoryLayout() {
  return <>
  <nav className="nav">
    <h3>Categories</h3>
  <ul>
    <li><NavLink to="/">Characters</NavLink></li>
    <li><NavLink to="/episodes">Episodes</NavLink></li>
    <li><NavLink to="/locations">Locations</NavLink></li>
  </ul>
  </nav>
  <Outlet /></>
}