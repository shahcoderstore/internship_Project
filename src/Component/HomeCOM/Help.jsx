import React from 'react'
import "../../CSS/HomeCSS/Help.css"
function Help() {
  return (
    <section className="help-section">
  <div className="container">
   
    <div className="image-box">
      <img src="https://preview.colorlib.com/theme/loans2go/img/info-img.jpg.webp" alt="Piggy Bank"/>
    </div>

   
    <div className="content-box">
      <h2>We’re here to help</h2>
      <p className="sub-text">
        Monday to Thursday (8am to 8pm), and Friday (8am to 5pm).
      </p>
      <p className="desc">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. className aptent taciti
        sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
        Suspendisse potenti. Ut gravida mattis magna, non varius lorem sodales
        nec. In libero orci, ornare non nisl.
      </p>
      <p className="phone">+34 56873 2246</p>
      <p className="email">contact@loans2go.com</p>
    </div>
  </div>
</section>

  )
}

export default Help