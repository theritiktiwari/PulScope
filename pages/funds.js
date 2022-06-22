import React, { useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';

import donate from "../src/Images/funds_donate.svg";
import apply from "../src/Images/funds_apply.svg";

const Funds = (props) => {
    useEffect(() => {
        const sign_in_btn = document.querySelector("#sign-in-btn");
        const sign_up_btn = document.querySelector("#sign-up-btn");
        const container = document.querySelector(".funds-container");

        sign_up_btn.addEventListener("click", () => {
            container.classList.add("sign-up-mode");
        });

        sign_in_btn.addEventListener("click", () => {
            container.classList.remove("sign-up-mode");
        });

    }, [])

    return (
        <>
            <Head>
                <title>Funds | {props.name}</title>
            </Head>
            <div className="funds-container">
                <div className="forms-container">
                    <div className="signin-signup">
                        <form action="#" className="sign-in-form">
                            <h2 className="title">Donate</h2>
                            <h6 className="social-text">Give a moment to a needy soul</h6>
                            <div className="input-field">
                                <i className="fas fa-user"></i>
                                <input type="text" placeholder="Name" />
                            </div>
                            <div className="input-field">
                                <i className="fas fa-envelope-open"></i>
                                <input type="email" placeholder="Email" />
                            </div>
                            <div className="input-field">
                                <i className="fas fa-phone-square"></i>
                                <input type="number" placeholder="Contact No." />
                            </div>
                            <div className="input-field">
                                <i className="fas fa-piggy-bank"></i>
                                <input type="number" placeholder="Amount" />
                            </div>
                            <div className="input-field">
                                <i className="fas fa-comment-alt"></i>
                                <input type="text" placeholder="Message" />
                            </div>
                            <input type="submit" value="Donate" className="btn solid" />

                        </form>

                        {/* <!-- --------------------------------------------------------------------------------------------------------------------------  --> */}


                        <form action="#" className="sign-up-form">
                            <h2 className="title">Apply here</h2>
                            <h6 className="social-text">Your request will be validated within 2-3 working days</h6>
                            <div className="input-field">
                                <i className="fas fa-user"></i>
                                <input type="text" placeholder="Name" />
                            </div>
                            <div className="input-field">
                                <i className="fas fa-envelope-open"></i>
                                <input type="email" placeholder="Email" />
                            </div>
                            <div className="input-field">
                                <i className="fas fa-phone-square"></i>
                                <input type="number" placeholder="Contact No." />
                            </div>
                            <div className="input-field">
                                <i className="fas fa-piggy-bank"></i>
                                <input type="number" placeholder="Amount Required" />
                            </div>
                            <div className="input-field">
                                <i className="fas fa-comment-alt"></i>
                                <input type="text" placeholder="Reason" />
                            </div>
                            <input type="submit" className="btn" value="Request Funds" />

                        </form>
                    </div>
                </div>

                <div className="panels-container">
                    <div className="panel left-panel">
                        <div className="content">
                            <h1>NEED FUNDS ?</h1>
                            <p>
                                Apply for funds through our website with valid details.
                            </p>
                            <button className="btn transparent" id="sign-up-btn">
                                APPLY
                            </button>
                        </div>
                        <Image src={apply} className="image" alt="" />
                    </div>
                    <div className="panel right-panel">
                        <div className="content">
                            <h1>WANT TO DONATE ?</h1>
                            <p>
                                Donate funds for our social cause through our website.
                            </p>
                            <button className="btn transparent" id="sign-in-btn">
                                DONATE HERE
                            </button>
                        </div>
                        <Image src={donate} className="image" alt="" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Funds