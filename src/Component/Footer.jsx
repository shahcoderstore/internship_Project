import React from 'react'
import '../CSS/Footer.css'
function Footer() {
  return (
    <section className='footer_section' >
      <div className='footer_container'>
        <div className="cover">
        </div>
        <div className="content_section">
          <div className="left-side">
            <h2>Calculate my Score</h2>
            <p>Check your credit reports as often as you want, it won't affect your scores.</p>
            <button>SHOW MY SCORE</button>
          </div>
          <div className="right-side">
            <img src="https://preview.colorlib.com/theme/loans2go/img/hand.png.webp" alt="" srcset="" />
          </div>
        </div>

      </div>


      <div className="bottom_section">
        <div className="logo"><img src="https://preview.colorlib.com/theme/loans2go/img/logo.png.webp" alt="" srcset="" /></div>
        <div className="list_section">
          <div className="section">
            <h3>What we do</h3>
            <ul>
              <li>Loans</li>
              <li>Car loans</li>
              <li>Debt consolidation loans</li>
              <li>Home improvement loans</li>
              <li>Wedding loans</li>
              <li>Innovative Finance ISA</li>
            </ul>
          </div>
          <div className="section">
            <h3>About us</h3>
            <ul>
              <li>About us</li>
              <li>Our story</li>
              <li>Meet the board</li>
              <li>Meet the leadership team</li>
              <li>Awards</li>
              <li>Careers</li>
            </ul>
          </div>
          <div className="section">
            <h3>Legal</h3>
            <ul>
              <li>Privacy policy</li>
              <li>Loans2go principles</li>
              <li>Website terms</li>
              <li>Cookie policy</li>
              <li>Conflicts policy</li>

            </ul>
          </div>
          <div className="section">
            <h3>Site Info</h3>
            <ul>
              <li>Support</li>
              <li>FAQ</li>
              <li>Sitemap</li>
              <li>Careers</li>
              <li>Contact us</li>

            </ul>
          </div>

        </div>


        <p className=' upperlevel'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tem por incididunt ut labore et dolore mag na aliqua. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Suspendisse potenti. Ut gravida mattis magna, non varius lorem sodales nec. In libero orci, ornare non nisl.</p>
        <p className='lowerlevel'>Copyright ©2025 All rights reserved | This template is made with  by Colorlib</p>

      </div>

    </section>

  )
}

export default Footer