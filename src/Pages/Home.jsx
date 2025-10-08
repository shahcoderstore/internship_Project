import React, { useEffect, useState } from 'react'
import "../CSS/HomeCSS/Home.css"
import Slider from '../Component/HomeCOM/Slider';
import WhyChooseUs from '../Component/HomeCOM/WhyChooseUs';
import ApplyForLoan from '../Component/HomeCOM/ApplyForLoan';
import LoanHelp from '../Component/HomeCOM/LoanHelp';
import Help from '../Component/HomeCOM/Help';
function Home() {

    return (
        <section className='section-home'>
            <Slider></Slider>
            <WhyChooseUs></WhyChooseUs>
            <ApplyForLoan></ApplyForLoan>
            <LoanHelp></LoanHelp>
            <Help></Help>
        </section>
    );
};


export default Home