import React, { useEffect, useState } from 'react'
import "../../CSS/HomeCSS/Slider.css"
function Slider() {
    let slides = ["https://preview.colorlib.com/theme/loans2go/img/hero-slider/1.jpg.webp", "https://preview.colorlib.com/theme/loans2go/img/hero-slider/2.jpg.webp", "https://preview.colorlib.com/theme/loans2go/img/hero-slider/3.jpg.webp"]
    const [index, setIndex] = useState(0);


    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);
    return (
        <div className="hero">
            <div className="slider">
                {slides.map((img, i) => (
                    <div
                        key={i}
                        className={`slide ${i === index ? "active" : ""}`}
                        style={{ backgroundImage: `url(${img})` }}
                    ></div>
                ))}
            </div>

            {/* Overlay content same as above */}
            <div className="overlay">
                <div className="left-content">
                    <h2>Looking for a same day loan?</h2>
                    <p>Donec eget efficitur ex. Donec eget dolor vitae eros feugiat tristique id vitae massa. Proin vulputate congue rutrum. Fusce lobortis a enim eget tempus. Class aptent taciti sociosqu ad litora torquent per conubia.</p>
                    <button className="btn-dark">FIND OUT MORE</button>
                </div>

                <div className="right-form">
                    <form>
                        <input type="text" placeholder="Your Name" />
                        <input type="email" placeholder="Your E-mail" />
                        <input type="tel" placeholder="Your Phone" />
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.</p>
                        <button className="btn-orange">APPLY FOR A LOAN NOW!</button>
                    </form>
                </div>
            </div>
        </div>

    )
}

export default Slider