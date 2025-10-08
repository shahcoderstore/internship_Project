import React from 'react'
import "../CSS/NewsCSS/News.css"
import { CiSearch } from "react-icons/ci";
function News() {
    return (
        <section className='news-Section'>
            <section className='main_aboutcontainer'>
                <div className="UpperLevel">
                    <img src='https://preview.colorlib.com/theme/loans2go/img/hero-slider/2.jpg.webp' alt='' />
                    <div className="about_text">
                        <h2>News</h2>
                        <p>Home/News</p>
                    </div>
                </div>

            </section>


            <section className='All_content'>
                <div className="main_Boundry">
                    <div className="left_Side">
                        <div className="sections">
                            <img src="https://preview.colorlib.com/theme/loans2go/img/news/1.jpg.webp" alt="" srcset="" />
                            <p className='date'>Apr 08, 2019</p>
                            <h2 className='heading'>How to apply for a good loan</h2>
                            <ul>
                                <li>By Mark Smith </li>
                                <li>In Loans </li>
                                <li>3 comments</li>
                            </ul>

                            <p className='description'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tem por incididunt ut labore et dolore mag na aliqua. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Suspendisse potenti.</p>
                            <p className='buttonstyle'>Read More</p>
                        </div>
                        <div className="sections">
                            <img src="https://preview.colorlib.com/theme/loans2go/img/news/2.jpg.webp" alt="" srcset="" />
                            <p className='date'>Apr 08, 2019</p>
                            <h2 className='heading'>Tips to improve your credit rate</h2>
                            <ul>
                                <li>By Mark Smith </li>
                                <li>In Loans </li>
                                <li>3 comments</li>
                            </ul>

                            <p className='description'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tem por incididunt ut labore et dolore mag na aliqua. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Suspendisse potenti.</p>
                            <p className='buttonstyle'>Read More</p>
                        </div>
                        <div className="sections">
                            <img src="https://preview.colorlib.com/theme/loans2go/img/news/3.jpg.webp" alt="" srcset="" />
                            <p className='date'>Apr 08, 2019</p>
                            <h2 className='heading'>10 ideas to spend your holliday</h2>
                            <ul>
                                <li>By Mark Smith </li>
                                <li>In Loans </li>
                                <li>3 comments</li>
                            </ul>

                            <p className='description'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tem por incididunt ut labore et dolore mag na aliqua. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Suspendisse potenti.</p>
                            <p className='buttonstyle'>Read More</p>
                        </div>

                    </div>
                    <div className="right_Side">
                        <div className="search-con">
                            <input className='input' type="text" name="" id="" />
                            <CiSearch style={{fontSize:"1.8rem"}} />

                        </div>
                        <div className="categories_section">
                            <h2>Categories</h2>
                            <div>
                                <p>Loans</p>
                                <p>Credit Cards</p>
                                <p>Quick Loans</p>
                                <p>Uncategorized</p>
                            </div>

                        </div>
                        <div className="categories_section">
                            <h2>Categories</h2>
                            <div>
                                <p>April 2019</p>
                                <p>March 2019</p>
                                <p>February 2019</p>
                                <p>January 2019</p>
                                <p>December 2018</p>
                            </div>

                        </div>
                        <div className="categories_section">
                            <h2>Categories</h2>
                            <div className='types'>
                                <p>tips & triks</p>
                                <p>quick loans</p>
                                <p>tips </p>
                                <p>car loan</p>
                                <p>wedding loan</p>
                                <p>holliday loans</p>
                                <p> credit & loans</p>
                            </div>

                        </div>
                        <img src="https://preview.colorlib.com/theme/loans2go/img/add.jpg.webp" alt="" srcset="" />
                    </div>
                </div>
            </section>


        </section>

    )
}

export default News