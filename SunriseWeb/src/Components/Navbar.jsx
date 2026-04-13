import React from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import Hero from "./Hero";
import Courses from "./Courses";
import Pages from "./Pages";
import About from "./About";
import Contact from "./Contact";

export default function Navbar() {
  return (
    <nav className="w-full bg-zinc-200  fixed top-0 left-0 z-50">
      {/* <div className="max-w-6xl  mx-auto flex py-4 px-4"> */}
        <h1 className="text-xl font-bold text-blue-600">EduInstitute</h1>

        
          <NavLink  className=" flex flex-wrap gap-6 text-gray-700 font-medium shadow-2xl">
            <Link to="/" className="active:text-blue-600 ">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/pages">Pages</Link>
            <Link to="/contact">Contact</Link>

          </NavLink>


        
        <Routes className="hidden ">
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/pages" element={<Pages />} />
        </Routes>

      {/* </div> */}
    </nav>
  );
}
