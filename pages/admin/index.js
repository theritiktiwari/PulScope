import React, { useEffect } from 'react';
import Image from 'next/image';
import Head from 'next/head';

import admin from "../../src/Images/admin.svg";

const Index = (props) => {

    useEffect(() => {
        (props.user || localStorage.getItem("auth-token")) && props.router.push("/");
        const sign_in_btn = document.querySelector("#sign-in-btn");
        const sign_up_btn = document.querySelector("#sign-up-btn");
        const container = document.querySelector(".admin-container");

        // sign_up_btn.addEventListener("click", () => {
        //     container.classList.add("sign-up-mode");
        // });

        // sign_in_btn.addEventListener("click", () => {
        //     container.classList.remove("sign-up-mode");
        // });

    }, [])

    return (
        <>
        <Head>
            <title>Admin | {props.name}</title>
        </Head>
            <div className="admin-container">
                <div className="forms-container">
                    <div className="signin-signup">
                        <form action="#" className="sign-in-form">
                            <h2 className="title">Go ryt in  :)</h2>
                            <div className="input-field">
                                <i className="fas fa-user"></i>
                                <input type="text" placeholder="Username" />
                            </div>
                            <div className="input-field">
                                <i className="fas fa-lock"></i>
                                <input type="password" placeholder="Password" />
                            </div>
                            <input type="submit" value="Login" className="btn solid" />
                            {/*  <p class="social-text">Or Sign in with social platforms</p>
                            <div class="social-media">
                                <a href="#" class="social-icon">
                                    <i class="fab fa-google"></i>
                                </a>
                                <a href="#" class="social-icon">
                                    <i class="fab fa-facebook-f"></i>
                                </a>
                                <a href="#" class="social-icon">
                                    <i class="fab fa-twitter"></i>
                                </a> 
                            </div> */}
                        </form>

                        {/* <!-- --------------------------------------------------------------------------------------------------------------------------  --> */}


                        {/*  <form action="#" class="sign-up-form">
                            <h2 class="title">Sign up</h2>
                            <div class="input-field">
                                <i class="fas fa-user"></i>
                                <input type="text" placeholder="Username" />
                            </div>
                            <div class="input-field">
                                <i class="fas fa-envelope"></i>
                                <input type="email" placeholder="Email" />
                            </div>
                            <div class="input-field">
                                <i class="fas fa-lock"></i>
                                <input type="password" placeholder="Password" />
                            </div>
                            <div class="input-field">
                                <i class="fas fa-map-marked-alt"></i>
                                <input type="text" placeholder="Location" />
                            </div>
                            <input type="submit" class="btn" value="Sign up" />
                            <p class="social-text">Or Sign up with social platforms</p>
                            <div class="social-media">
                                <a href="#" class="social-icon">
                                    <i class="fab fa-google"></i>
                                </a>
                                <a href="#" class="social-icon">
                                    <i class="fab fa-facebook-f"></i>
                                </a>
                                <a href="#" class="social-icon">
                                    <i class="fab fa-twitter"></i>
                                </a>
                            </div>
                        </form>  */}

                    </div>
                </div>

                <div className="panels-container">
                    <div className="panel left-panel">
                        <div className="content">
                            <h1 style={{marginTop: "40px"}}>ADMIN LOGIN</h1>
                        </div>
                        <Image src={admin} className="image" alt="Admin" />
                    </div>
                    {/* <div class="panel right-panel">
                        <div class="content">
                            <h1>One of us ?</h1>
                            <p>
                                Hop on and login into our website. Cya!
                            </p>
                            <button class="btn transparent" id="sign-in-btn">
                                Sign in
                            </button>
                        </div>
                        <img src="img/signup.svg" class="image" alt="" />
                    </div> */}
                </div>
            </div>
        </>
    )
}

export default Index