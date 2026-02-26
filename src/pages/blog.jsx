import React from "react";
import Navbar  from "../components/homepage/Navbar";
import Bannerblog from "../components/blog/bannerblog";
import Blogpage from "../components/blog/blogpage";
import Reactfrontend from "../components/blog/reactfrontend";
import Comment from "../components/blog/comment";
import Leavecomment from "../components/blog/leavecomment";
import  Footer from '../components/homepage/footer'



function blog(){
    return(
        <>
    <Navbar/>
    <Bannerblog/>
    <Blogpage/>
    <Reactfrontend/>
    <Comment/>
    <Leavecomment/>
    <Footer/>
    </>
    );
    

}

export default blog;