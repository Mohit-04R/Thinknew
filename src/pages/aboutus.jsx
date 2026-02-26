import React from "react";
import Aboutthink from '../components/aboutus/aboutthik'
import Nextadventure from '../components/aboutus/nextadventure';
import Whystudy from "../components/aboutus/whystudy";
import Studyabroad from "../components/aboutus/studyabroad";
import Onlinecoaching from "../components/aboutus/onlinecoaching";
import Getaboutus from '../components/aboutus/getaboutus';
import Imsplatforms from '../components/aboutus/lmsplatforms';
// import Meetour from '../components/aboutus/meetour';
import Onlinecource from '../components/aboutus/onlinecource';
import Foooter  from '../components/aboutus/foooter';

function Aboutus(){
    return(
        <>
        <Aboutthink/>
        <Nextadventure/>
         <Getaboutus/>
        <Whystudy/>
        <Imsplatforms/>
        <Studyabroad />
        <Onlinecoaching/>
        {/* <Meetour/> */}
        <Onlinecource/>
        <Foooter/>
        
       


        </>
    )

}

export default Aboutus;