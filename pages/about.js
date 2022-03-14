import React from 'react'
import Head from "next/head";
import Image from "next/image";

import Navbar from "../src/Components/Navbar";
import Footer from "../src/Components/Footer";

import about_image from "../src/Images/about.svg";

const About = () => {
    return (
        <>
            <Head>
                <title>About | PulScope</title>
            </Head>

            <Navbar />

            <section className="about" style={{ padding: "10rem" }}>
                <h1 className="heading">ABOUT <span>US</span></h1>
                <div className="row">
                    <div className="image">
                        <Image src={about_image} alt="" className='img' />
                    </div>

                    <div className="content">
                        <h3>We provide you the fastest treatment</h3>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iure ducimus, quod ex cupiditate ullam in assumenda maiores et culpa odit tempora ipsam qui, quisquam quis facere iste fuga, minus nesciunt.</p>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Natus vero ipsam laborum porro voluptates voluptatibus a nihil temporibus deserunt vel?</p>
                    </div>
                </div>

            </section>
            <Footer />
        </>
    )
}

export default About