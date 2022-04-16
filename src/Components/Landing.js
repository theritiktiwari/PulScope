import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import main_image from "../Images/main.svg";
import about_image from "../Images/about.svg";
import contact_image from "../Images/contact.svg";
import review1_image from "../Images/review1.png";
import review2_image from "../Images/review2.png";
import review3_image from "../Images/review3.png";

const Landing = () => {

    const contactUs = async (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const message = e.target.message.value;

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'auth-token': localStorage.getItem('auth-token')
                },
                body: JSON.stringify({
                    name,
                    email,
                    message
                })
            });
            const data = await response.json();
            if(data.success) 
                alert(data.message);
            else
                alert("Please Login for contacting us");

        } catch (error) {
            alert("Some Internal Error");
        }

        e.target.name.value = '';
        e.target.email.value = '';
        e.target.message.value = '';
    }
    return (
        <>
            <section className="home" id="home">

                <div className="image">
                    <Image className='img' src={main_image} alt="Main Image" />
                </div>

                <div className="content">
                    <h3><span>Stay</span> safe, <span>Stay</span> healthy</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem sed autem vero? Magnam, est laboriosam!</p>
                    <a href="#contact" className="btn"> contact us <span className="fas fa-chevron-right"></span> </a>
                </div>

            </section>

            <section className="about" id="about">

                <h1 className="heading"><span>WHO</span> ARE WE</h1>
                <div className="row">
                    <div className="image">
                        <Image src={about_image} alt="" className='img' />
                    </div>

                    <div className="content">
                        <h3>We provide you the fastest treatment</h3>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iure ducimus, quod ex cupiditate ullam in assumenda maiores et culpa odit tempora ipsam qui, quisquam quis facere iste fuga, minus nesciunt.</p>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Natus vero ipsam laborum porro voluptates voluptatibus a nihil temporibus deserunt vel?</p>
                        <Link href="/about" passHref>
                            <div className='btn'>
                                Know More 
                                <span className="fas fa-chevron-right"></span>
                            </div>
                        </Link>
                    </div>

                </div>

            </section>


            <section className="icons-container">
                <div className="icons">
                    <i className="fas fa-users"></i>
                    <h3>1040+</h3>
                    <p>satisfied patients</p>
                </div>

                <div className="icons">
                    <i className="fas fa-procedures"></i>
                    <h3>500+</h3>
                    <p>bed facilities</p>
                </div>

                <div className="icons">
                    <i className="fas fa-hospital"></i>
                    <h3>80+</h3>
                    <p>connected hospitals</p>
                </div>

                <div className="icons">
                    <i className="fas fa-hand-holding-usd"></i>
                    <h3>35k+</h3>
                    <p>Funds Raised</p>
                </div>

            </section>

            <section className="services" id="services">

                <h1 className="heading"> Our <span>Services</span> </h1>

                <div className="box-container">

                    <div className="box">
                        <i className="fas fa-procedures"></i>
                        <h3>hospital resources</h3>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ad, omnis.</p>
                        <Link href="/hospitals" passHref>
                            <div className="btn">
                                Learn More 
                                <span className="fas fa-chevron-right"></span>
                            </div>
                        </Link>
                    </div>

                    <div className="box">
                        <i className="fas fa-pills"></i>
                        <h3>medicines</h3>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ad, omnis.</p>
                        <Link href="/resources" passHref>
                            <div className="btn">
                                Learn More 
                                <span className="fas fa-chevron-right"></span>
                            </div>
                        </Link>
                    </div>

                    <div className="box">
                        <i className="fas fa-user-md"></i>
                        <h3>expert doctors</h3>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ad, omnis.</p>
                        <Link href="/hospitals" passHref>
                            <div className="btn">
                                Learn More 
                                <span className="fas fa-chevron-right"></span>
                            </div>
                        </Link>
                    </div>

                    <div className="box">
                        <i className="fas fa-wallet"></i>
                        <h3>Financial Help</h3>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ad, omnis.</p>
                        <Link href="/funds" passHref>
                            <div className="btn">
                                Learn More 
                                <span className="fas fa-chevron-right"></span>
                            </div>
                        </Link>
                    </div>


                </div>

            </section>


            <section className="review" id="review">

                <h1 className="heading"> client&apos;s <span>review</span> </h1>

                <div className="box-container">

                    <div className="box">
                        <Image className='img' src={review1_image} alt="Review 1" width={100} height={100} />
                        <h3>Tejashwa Agarwal</h3>
                        <div className="stars">
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="far fa-star"></i>
                        </div>
                        <p className="text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam sapiente nihil aperiam? Repellat sequi nisi aliquid perspiciatis libero nobis rem numquam nesciunt alias sapiente minus voluptatem, reiciendis consequuntur optio dolorem!</p>
                    </div>

                    <div className="box">
                        <Image className='img' src={review2_image} alt="Review 2" width={100} height={100} />
                        <h3>Jahnavi Menon</h3>
                        <div className="stars">
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                        </div>
                        <p className="text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam sapiente nihil aperiam? Repellat sequi nisi aliquid perspiciatis libero nobis rem numquam nesciunt alias sapiente minus voluptatem, reiciendis consequuntur optio dolorem!</p>
                    </div>

                    <div className="box">
                        <Image className='img' src={review3_image} alt="Review 3" width={100} height={100} />
                        <h3>Abhinav Shukla</h3>
                        <div className="stars">
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star-half-alt"></i>
                        </div>
                        <p className="text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam sapiente nihil aperiam? Repellat sequi nisi aliquid perspiciatis libero nobis rem numquam nesciunt alias sapiente minus voluptatem, reiciendis consequuntur optio dolorem!</p>
                    </div>

                </div>

            </section>


            <section className="contact" id="contact">

                <h1 className="heading"> <span>Contact</span> Us </h1>

                <div className="row">

                    <div className="image">
                        <Image src={contact_image} alt="Contact Image" className='img' />
                    </div>

                    <form onSubmit={contactUs}>
                        <h3>Write you queries here</h3>
                        <input type="text" name='name' placeholder="Enter Your Name" className="box" required />
                        <input type="email" name='email' placeholder="Enter Your Email" className="box" required />
                        <input type="text" name='message' placeholder="Enter Your Query" className="box" required />
                        <input type="submit" value="Submit" className="btn" />
                    </form>

                </div>

            </section>
        </>
    )
}

export default Landing