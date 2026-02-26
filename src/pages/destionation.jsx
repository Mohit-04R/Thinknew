import React from "react";
import Navbar from '../components/homepage/Navbar';
import Banner from '../components/homepage/banner';
import Bigadventure from '../components/homepage/bigadventure';
import Ourservices from '../components/homepage/ourservice';
import Marque2 from '../components/homepage/marque2';
import Thinknew from '../components/homepage/thinknew';
import Whychoose from '../components/homepage/whychoode';
import Chooseyourdestionation from '../components/homepage/chooseyourdestination';
import Getintouch from '../components/homepage/getintouch';
import CustomerReviews from '../components/homepage/customerreviews';
import Blogarticle from '../components/homepage/blogarticle';
import Areyouintersted from '../components/homepage/areyouintrrsted';
import Footer from '../components/homepage/footer';
import Terms from '../components/homepage/termsandconditions';


function destionation(){
    return(
        <>
        <Navbar/>
        <Banner/>
        <Bigadventure/>
        <Ourservices/>
        <Marque2/>
        <Thinknew/>
        <Whychoose/>
        <Chooseyourdestionation />
        <Getintouch/>
        <CustomerReviews/>
        <Blogarticle/>
        <Areyouintersted/>
        <Footer/>
        <Terms/>
        </>
    )
}

export default destionation;

