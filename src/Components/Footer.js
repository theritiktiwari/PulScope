import React from 'react'

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const copyright = (year) => {
        if (currentYear === year) {
            return currentYear;
        } else {
            return `${year}-${currentYear % 100}`;
        }
    }
    return (
        <section className="footer">

            <div className="box-container">

                <div className="box">
                    <h3>quick links</h3>
                    <a href=""> <i className="fas fa-chevron-right"></i> Home </a>
                    <a href="/about"> <i className="fas fa-chevron-right"></i> About </a>
                    <a href="/funds"> <i className="fas fa-chevron-right"></i> Funds </a>
                    <a href="/hospitalAuth"> <i className="fas fa-chevron-right"></i> Hospital Login </a>

                </div>

                <div className="box">
                    <h3>our services</h3>
                    <a href="/hospitals"> <i className="fas fa-chevron-right"></i> Hospital Resources </a>
                    <a href="/resources"> <i className="fas fa-chevron-right"></i> Medicines </a>
                    <a href="#"> <i className="fas fa-chevron-right"></i> Doctor Consultation </a>
                    <a href="/funds"> <i className="fas fa-chevron-right"></i> Fund Raising </a>
                    <a href="/funds"> <i className="fas fa-chevron-right"></i> Get Funds </a>
                </div>

                <div className="box">
                    <h3>contact info</h3>
                    <a href="#"> <i className="fas fa-phone"></i> +123-456-789 </a>
                    <a href="#"> <i className="fas fa-phone"></i> +111-222-333 </a>
                    <a href="#"> <i className="fas fa-envelope"></i> abc@gmail.com </a>
                    <a href="#"> <i className="fas fa-envelope"></i> xyz@gmail.com </a>
                    <a href="#"> <i className="fas fa-map-marker-alt"></i> kolkata, india - 700008 </a>
                </div>

                <div className="box">
                    <h3>follow us</h3>
                    <a href="#"> <i className="fab fa-linkedin"></i> LinkedIn </a>
                    <a href="#"> <i className="fab fa-twitter"></i> Twitter </a>
                    <a href="#"> <i className="fab fa-instagram"></i> Instagram </a>
                </div>

            </div>

            <div className="credit"> Copyright © {copyright(2022)}, All Rights reserved by <span>Neelguy & RitikTiwari</span>.</div>

        </section>
    )
}

export default Footer