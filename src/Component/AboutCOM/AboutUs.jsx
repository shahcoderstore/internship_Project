import React from 'react'
import '../../CSS/AboutCSS/AboutUs.css'
function AboutUs() {
    return (
        <>
            <section className='main_aboutcontainer'>
                <div className="UpperLevel">
                    <img src='https://preview.colorlib.com/theme/loans2go/img/hero-slider/2.jpg.webp' alt='' />
                    <div className="about_text">
                        <h2>About Us</h2>
                        <p>Home/About Us</p>
                    </div>
                </div>

            </section>
            <div className="Downlevel">
                <div className="content">
                    <div className="left_side">
                        <img src="https://preview.colorlib.com/theme/loans2go/img/about-img.jpg.webp" alt="" srcset="" />
                    </div>
                    <div className="right_side">
                        <h2>A team to help you</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tem por incididunt ut labore et dolore mag na aliqua. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Suspendisse potenti. Ut gravida mattis magna, non varius lorem sodales nec. In libero orci, ornare non nisl. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tem por incididunt ut labore et dolore mag na aliqua. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Suspendisse potenti. Ut gravida mattis magna, non varius lorem sodales nec. In libero orci, ornare non nisl.</p>
                        <button className='about_btn'>CONTACT US</button>
                    </div>

                </div>
            </div>
        </>
    )
}

export default AboutUs