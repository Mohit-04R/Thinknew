import React from "react";
import Navbar from "../components/homepage/Navbar";
import Perfecteducation from "../components/services/perfecteduction";
import Giveyourfuture from "../components/services/give your future";
import Deeplearing from "../components/services/deep learing";
import Courcesearch from "../components/services/cource search";
import Educationgallery from "../components/services/Education GALLERY";
import Bestonlinecource from "../components/services/best online cource";
import Footer from "../components/homepage/footer";

function Services(){
  return(
   <>
   <Navbar/>
   <Perfecteducation/>
   <Giveyourfuture/>
   <Deeplearing/>
   <Courcesearch/>
   <Educationgallery/>
   <Bestonlinecource/>
   <Footer/>
   </>
  )
}

export default Services;