import React from "react";
import "../../CSS/HomeCSS/WhyChooseUs.css"; // css file
import { Ri24HoursLine } from "react-icons/ri";
import { RiCustomerService2Fill } from "react-icons/ri";
import { LiaInfoSolid } from "react-icons/lia";
const WhyChooseUs = () => {
  return (
    <>
      <section className="choose-section">
        <h2 className="choose-title">Why Choose us?</h2>
        <div className="choose-container">
          <div className="choose-card">
            <div className="icon-circle"><Ri24HoursLine style={{ fontSize: "2.4rem" }} /></div>
            <h3>Money in 1 Hour!</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div className="choose-card">

            <div className="icon-circle"><RiCustomerService2Fill style={{ fontSize: "2.4rem" }} /></div>
            <h3>Helpfull Staff</h3>
            <p>
              Class aptent taciti sociosqu ad litora torquent per conubia nostra,
              per inceptos himenaeos. Suspendisse potenti. Ut gravida mattis.
            </p>
          </div>

          <div className="choose-card">
            <div className="icon-circle"><LiaInfoSolid style={{ fontSize: "2.4rem" }} /></div>
            <h3>Credit History Considered</h3>
            <p>
              Conubia nostra, per inceptos himenaeos. Suspendisse potenti. Ut
              gravida mattis magna, non varius lorem sodales nec. In libero orci.
            </p>
          </div>
        </div>

        <button className="apply-btn">APPLY NOW!</button>
      </section>

      <section className="Bank-Loan">
        <h2>Already have a <strong>L2Go</strong> Bank Loan?</h2>
        <p>If you're thinking about borrowing more, we're here to help.</p>
        <button className="apply-btn" style={{backgroundColor:"#22242B"}}>FIND OUT MORE</button>
      </section>
    </>
  );
};

export default WhyChooseUs;
