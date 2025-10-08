import React from 'react'
import "../CSS/ContactCSS/Contact.css"
import { CiLocationOn } from "react-icons/ci";
import { FaPhone } from "react-icons/fa6";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { FaRegClock } from "react-icons/fa";

import { CiFacebook } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { AiOutlineLinkedin } from "react-icons/ai";
import { TiSocialTwitterCircular } from "react-icons/ti";
import { SlSocialYoutube } from "react-icons/sl";
import { FaPinterest } from "react-icons/fa";
function Contact() {
    return (

        <section className='Contact_section'>
            <section className='main_aboutcontainer'>
                <div className="UpperLevel">
                    <img src='https://preview.colorlib.com/theme/loans2go/img/hero-slider/2.jpg.webp' alt='' />
                    <div className="about_text">
                        <h2>Contact</h2>
                        <p>Home/Contact</p>
                    </div>
                </div>

            </section>

            <section className='contact_secssion'>
                <div className="Contactleft_side">
                    <h2>Get in touch</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tem por incididunt ut labore et dolore mag na aliqua. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos hime-naeos. Suspendisse potenti.</p>
                    <ul>
                        <li>
                            <CiLocationOn style={{ fontSize: "29px", color: "#F43F00", fontWeight: "900", lineHeight: "43px" }} />
                            <p>1525 Loans Lane, Los Angeles, CA</p>
                        </li>
                        <li>
                            <FaPhone style={{ fontSize: "23px", color: "#F43F00", lineHeight: "43px" }} />
                            <p>+1 (603)535-4592</p>
                        </li>
                        <li>
                            <MdOutlineAlternateEmail style={{ fontSize: "26px", color: "#F43F00", fontWeight: "900", lineHeight: "43px" }} />
                            <p>hello@youremail.com</p>
                        </li>
                        <li>
                            <FaRegClock style={{ fontSize: "26px", color: "#F43F00", fontWeight: "900", lineHeight: "43px" }} />
                            <p>Everyday: 06:00 -22:00</p>
                        </li>
                    </ul>
                    <div className='social_container'>
                        <CiFacebook className='item' style={{ cursor: "pointer", fontSize: "30px", color: "#F43F00", fontWeight: "900", lineHeight: "43px" }} /><FaInstagram className='item' style={{ cursor: "pointer", fontSize: "30px", color: "#F43F00", fontWeight: "900", lineHeight: "43px" }} /><AiOutlineLinkedin className='item' style={{ fontSize: "30px", cursor: "pointer", color: "#F43F00", fontWeight: "900", lineHeight: "43px" }} /><TiSocialTwitterCircular className='item' style={{ cursor: "pointer", fontSize: "35px", color: "#F43F00", fontWeight: "900", lineHeight: "43px" }} /> <FaPinterest className='item' style={{ cursor: "pointer", fontSize: "30px", color: "#F43F00", fontWeight: "900", lineHeight: "43px" }} />
                        <SlSocialYoutube className='item' style={{ cursor: "pointer", fontSize: "30px", color: "#F43F00", fontWeight: "900", lineHeight: "43px" }} />
                    </div>


                </div>
                <div className="Contactright_side">
                    <div>
                        <input type="text" name='name' placeholder='Your Name' />
                        <input type="text" name='email' placeholder='Your E-mail' />
                    </div>

                    <input type="text" name='subject' placeholder='Subject' />
                    <input type="text" name='message' placeholder='Your Message' />
                    <button>SEND MESSAGE</button>
                </div>

            </section>
<section className='map_section'>

            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d6646.085699948346!2d73.03417084829734!3d33.604192652700846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1759829362103!5m2!1sen!2s"
            style={{width:"100%", height:"600px", style:"border:0;"}}
             allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </section>
</section>
    )
}

export default Contact