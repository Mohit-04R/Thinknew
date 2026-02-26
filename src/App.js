import React from "react";
import { Routes, Route } from "react-router-dom";
import Topvar from "./topvar";
import Destionation from './pages/destionation';
import Aboutus from './pages/aboutus';
import Services from './pages/services';
import Blog from './pages/blog';
import Contact from './pages/contact';



function App() {
  return (
    <>
      <Topvar />
        <Routes>
        <Route path="/" element={<Destionation />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/services" element={<Services />} />
        <Route path= "/blog" element ={<Blog/>}/>
        <Route path= "/contact" element ={<Contact/>}/>
      </Routes>
    </>
  );
}

export default App;
