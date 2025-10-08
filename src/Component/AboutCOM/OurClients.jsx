import React from 'react'
import { FaStar } from "react-icons/fa6";
import '../../CSS/AboutCSS/OurClients.css'
function OurClients() {
    return (
        <section className='our_clients_section'>
            <h2>What Our Clients Say </h2>
            <div className="clients_container">
                <div className="client_card">
                    <div className="star_container">
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                    </div>
                    <p>Lorem ipsum dolor sit amet, consecte-tur adipiscing elit, sed do eiusmod tem por incididunt ut labore et dolore mag na aliqua. Class aptent taciti sociosqu ad litora torquent per conubia.</p>
                    <p><span>Maria Smith,</span> 25 min ago</p>
                </div>
                <div className="client_card">
                    <div className="star_container">
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                    </div>
                    <p>Sed do eiusmod tem por incididunt ut labore et dolore mag na aliqua. Class aptent taciti sociosqu ad litora torquent per conubia.</p>
                    <p><span>Marta Black,,</span> 25 min ago</p>
                </div>
                <div className="client_card">
                    <div className="star_container">
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                    </div>
                    <p>Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Suspendisse po-tenti. Ut gravida mattis magna, non varius lorem sodales nec. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.</p>
                    <p><span>Carl Brown,</span> 25 min ago</p>
                </div>
                <div className="client_card">
                    <div className="star_container">
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                        <FaStar style={{ color: "#FFD200" }} />
                    </div>
                    <p>Per conubia nostra, per inceptos hime-naeos. Suspendisse potenti. Ut gravida mattis magna, non varius lorem sodales nec.</p>
                    <p><span>Paul David, </span> 25 min ago</p>
                </div>
            </div>
        </section>
    )
}

export default OurClients