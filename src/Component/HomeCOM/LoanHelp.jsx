import React from "react";
//import "../../CSS/HomeCSS/LoanHelp.css"; 
import "../../CSS/HomeCSS/loanHelp.css"; 
import { FaArrowRight } from "react-icons/fa";

const LoanHelp = () => {
  return (
    <section className="loan-help">
      <h2 className="loan-help-title">How a personal loan can help</h2>
      <div className="loan-help-text">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Class aptent taciti
          sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
          Suspendisse potenti. Ut gravida mattis magna, non varius lorem sodales nec.
        </p>
        <p>
          Sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua. Class aptent taciti sociosqu ad litora
          torquent per conubia nostra, per inceptos himenaeos. Suspendisse potenti.
          Ut gravida mattis magna, non varius lorem sodales nec. In libero orci,
          ornare non nisl.
        </p>
      </div>

      <div className="loan-help-list">
        <ul>
          <li><span className="icon"><FaArrowRight /></span> Buying a car</li>
          <li><span className="icon"><FaArrowRight /></span> Take control of your finances</li>
          <li><span className="icon"><FaArrowRight /></span> Pay school tuitions</li>
          <li><span className="icon"><FaArrowRight /></span> Adding value to your home</li>
        </ul>

        <ul>
          <li><span className="icon"><FaArrowRight /></span> Increase your budget</li>
          <li><span className="icon"><FaArrowRight /></span> Have a day to remember</li>
          <li><span className="icon"><FaArrowRight /></span> Get a new card</li>
          <li><span className="icon"><FaArrowRight /></span> Go on a holiday</li>
        </ul>

        <ul>
          <li><span className="icon"><FaArrowRight /></span> Get an Insurance</li>
          <li><span className="icon"><FaArrowRight /></span> Take a trip</li>
          <li><span className="icon"><FaArrowRight /></span> Help your kids</li>
          <li><span className="icon"><FaArrowRight /></span> Renovate your home</li>
        </ul>
      </div>
    </section>
  );
};

export default LoanHelp;
