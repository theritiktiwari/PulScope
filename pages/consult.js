import React from 'react'
import Head from 'next/head'
import Image from 'next/image'

import consult from "../src/Images/consult.svg";

const Consult = (props) => {
    return (
        <>
            <Head>
                <title>Consult | {props.name}</title>
            </Head>
            <section className="book" id="book">

                <h1 className="heading"> <span>Search</span> Now </h1>

                <div className="row">

                    <div className="image">
                        <Image src={consult} alt="Consult" />
                    </div>

                    <form action="">
                        <h3>Get the consultation from here</h3>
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
                            <option value="">Doctor speciality</option>
                            <option value="">General Physician</option>
                            <option value="">Pediatrician</option>
                            <option value="">Neurologist</option>
                            <option value="">Cardiologist</option>
                            <option value="">Obstetrician/Gynecologist</option>
                            <option value="">Gastroenterologist</option>
                            <option value="">Endocrinologist</option>
                            <option value="">Ophthalmologist</option>
                            <option value="">Dermatologist</option>
                            <option value="">Psychiatrist</option>


                        </select>
                        <input type="submit" value="Submit" className="btn" />
                    </form>

                </div>

            </section>
        </>
    )
}

export default Consult