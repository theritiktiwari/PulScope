import React from 'react';
import Link from 'next/link';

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
                    <Link href="/">
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            Home
                        </div>
                    </Link>
                    <Link href="/about">
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            About
                        </div>
                    </Link>
                    <Link href="/funds">
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            Raise Funds
                        </div>
                    </Link>
                    <Link href="/hospitalAuth">
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            Hospital Login
                        </div>
                    </Link>
                </div>

                <div className="box">
                    <h3>our services</h3>
                    <Link href="/resources">
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            Resources
                        </div>
                    </Link>
                    <Link href="/medicines">
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            Medicines
                        </div>
                    </Link>
                    <Link href="/consult">
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            Get Consultation
                        </div>
                    </Link>
                    <Link href="/funds">
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            Get Funds
                        </div>
                    </Link>
                </div>

                <div className="box">
                    <h3>contact info</h3>
                    <Link href="tel:+123-456-789">
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            +123-456-789
                        </div>
                    </Link>
                    <Link href="tel:+111-222-333">
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            +111-222-333
                        </div>
                    </Link>
                    <Link href="mailto:theritiktiwari@gmail.com">
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            theritiktiwari@gmail.com
                        </div>
                    </Link>
                    <Link href="mailto:theritiktiwari@gmail.com">
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            neelguy@gmail.com
                        </div>
                    </Link>
                </div>

                <div className="box">
                    <h3>follow us</h3>
                    <a href="https://linkedin.com/in/abhraneel-dey-84b5b4200" target="_blank" rel='noreferrer'>
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            LinkedIn (NeelGuy)
                        </div>
                    </a>
                    <a href="https://instagram.com/" target="_blank" rel='noreferrer'>
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            Instagram (NeelGuy)
                        </div>
                    </a>
                    <a href="https://linkedin.com/in/theritiktiwari" target="_blank" rel='noreferrer'>
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            LinkedIn (Ritik Tiwari)
                        </div>
                    </a>
                    <a href="https://instagram.com/theritiktiwari" target="_blank" rel='noreferrer'>
                        <div className='link'>
                            <i className="fas fa-chevron-right"></i> 
                            Instagram (Ritik Tiwari)
                        </div>
                    </a>
                </div>

            </div>

            <div className="credit"> Copyright © {copyright(2022)}, All Rights reserved by <span>Neelguy & RitikTiwari</span>.</div>

        </section>
    )
}

export default Footer