import React from 'react'
import Head from 'next/head';
import Image from 'next/image';

import resources from "../src/Images/resources.svg";

const Resources = (props) => {
    return (
        <>
        <Head>
            <title>Resources | {props.name}</title>
        </Head>
            <section className="book" id="book">

                <h1 className="heading"> <span>Search</span> Now </h1>

                <div className="row">

                    <div className="image">
                        <Image src={resources} alt="Resources" />
                    </div>

                    <form action="">
                        <h3>Get your resources from here</h3>
                        <input type="text" placeholder="your name" className="box" />
                        <input type="" placeholder="your number" className="box" />
                        <select name="" id="" placeholder="your location" className="box">
                            <option value="">Your Location</option>
                            <option value="">Bihar</option>
                            <option value="">Chattisgarh</option>
                            <option value="">Goa</option>
                            <option value="">Gujarat</option>
                            <option value="">Haryana</option>
                            <option value="">Himachal Pradesh</option>
                            <option value="">Jharkhand</option>
                            <option value="">Karnataka</option>
                            <option value="">Kerala</option>
                            <option value="">Madhya Pradesh</option>
                            <option value="">Maharashtra</option>
                            <option value="">Odisha</option>
                            <option value="">Punjab</option>
                            <option value="">Rajasthan</option>
                            <option value="">Tamil Nadu</option>
                            <option value="">Telangana</option>
                            <option value="">Uttar Pradesh</option>
                            <option value="">Uttarakhand</option>
                            <option value="">West Bengal</option>
                        </select>
                        <select name="" id="" className="box">
                            <option value="">Resouces Required</option>
                            <option value="">Beds</option>
                            <option value="">Oxygen Cylinders</option>
                            <option value="">Dialysis Centres</option>
                            <option value="">Physiotherapy</option>
                        </select>

                        <input type="submit" value="Submit" className="btn" />
                    </form>

                </div>

            </section>
        </>
    )
}

export default Resources