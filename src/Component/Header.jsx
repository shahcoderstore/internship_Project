import { Link } from "react-router"
import { RiCellphoneFill } from "react-icons/ri";
import { HiOutlineViewList } from "react-icons/hi";
import '../CSS/Header.css'
import { useState } from "react";
import { NavLink } from "react-router";

function Header() {
    const [slider, setSlider] = useState(false);
    const [href, setHref] = useState(false);

    const [showDropdown, setShowDropdown] = useState(false);
    function sliderController() {
        setSlider(!slider);
    }

    return (
        <header className='header-container'>
            <div className="upper_Level">
                <img src="https://preview.colorlib.com/theme/loans2go/img/logo.png.webp" alt="Logo" />
                <nav >
                    <ul>
                        <li><NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home </NavLink></li>
                        <li><NavLink to="/About" className={({ isActive }) => isActive ? "active" : ""}>About Us</NavLink></li>
                        <li onMouseEnter={() => setShowDropdown(true)} onMouseLeave={() => { setShowDropdown(false) }} className="pages">Pages</li>
                        <li><NavLink to="/News" className={({ isActive }) => isActive ? "active" : ""}>News</NavLink></li>
                        <li><NavLink to="/Contact" className={({ isActive }) => isActive ? "active" : ""}>Contact</NavLink></li>
                    </ul>

                    <div className="header_right">
                        <div className="header_phone_container">
                            <Link to={"/"} className="header_phone">
                                <RiCellphoneFill style={{
                                    fontSize: "2rem", backgroundColor: "#F43F00",
                                    padding: "5px", borderRadius: "50%", color: "white"
                                }} />
                                <p>Call us now!</p>
                            </Link>

                        </div>
                        <div className="header_phone_number">
                            <h4>+45 332 65767 42</h4>
                        </div>
                    </div>
                </nav>
            </div>
            <div className='down_Level' style={{ height: href ? "350px" : slider ? "250px" : "50px" }} >
                <div className={`dropdown-menu ${showDropdown && 'active'}`}>
                    <a href="#">About Us</a>
                    <a href="#">Loans</a>
                    <a href="#">Elements</a>
                </div>
                <button onClick={sliderController}><span>MENU </span><HiOutlineViewList style={{ fontSize: "1.2rem" }} /></button>
                <div className="sidebar">
                    <li><NavLink to="/" onTouchEnd={(e) => {
                        e.preventDefault();
                        window.location.href = '/home';
                    }} >Home </NavLink></li>
                    <li><NavLink to="/About"  onTouchEnd={(e) => {
          e.preventDefault();
          window.location.href = '/About';
        }}>About Us</NavLink></li>



                    <div className="dropdown"  >
                        <a href="#" onClick={() => setHref(!href)}>Pages ▼</a>
                        <div className="dropdown-content " style={href ? { display: "flex" } : { display: "none" }}>

                            <a href="#">Loans</a>
                            <a href="#">Elements</a>
                        </div>
                    </div>

                    <li><NavLink to="/News" onTouchEnd={(e) => {
          e.preventDefault();
          window.location.href = '/News';
        }} >News</NavLink></li>
                    <li><NavLink to="/Contact" onTouchEnd={(e) => {
          e.preventDefault();
          window.location.href = '/Contact';
        }} >Contact</NavLink></li>
                </div>

            </div>


        </header>
    )
}

export default Header
