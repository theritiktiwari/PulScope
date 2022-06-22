import React, { useEffect } from 'react'
import Router from 'next/router';
import Head from "next/head";
import Image from "next/image";

import login_image from "../src/Images/login.svg";
import signup_image from "../src/Images/signup.svg";

const Auth = ({ router, user }) => {
    useEffect(() => {
        const sign_in_btn = document.querySelector("#sign-in-btn");
        const sign_up_btn = document.querySelector("#sign-up-btn");
        const container = document.querySelector(".auth-container");

        sign_up_btn.addEventListener("click", () => {
            container.classList.add("sign-up-mode");
        });

        sign_in_btn.addEventListener("click", () => {
            container.classList.remove("sign-up-mode");
        });

        (user || localStorage.getItem("auth-token")) && router.push("/");
    }, []);

    const login_auth = async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        if (email && password) {
            if (password.length >= 8) {
                const response = await fetch("/api/users/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                });
                const data = await response.json();
                if (data.success) {
                    localStorage.setItem("auth-token", data.token);
                    Router.push("/");
                } else {
                    alert(data.message);
                }
            } else {
                alert("Password must be at least 8 characters");
            }
        }
        e.target.email.value = "";
        e.target.password.value = "";
    }

    const signup_auth = async (e) => {
        e.preventDefault();
        const username = e.target.username.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(username, email, password);

        if (username && email && password) {
            if (password.length >= 8) {
                const response = await fetch('/api/users', {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username,
                        email,
                        password
                    })
                });

                const data = await response.json();
                if (data.success) {
                    localStorage.setItem("auth-token", data.token);
                    Router.push("/");
                } else {
                    alert(data.message);
                }
            }
        }
    }

    return (
        <>
            <Head>
                <title>Auth | PulScope</title>
            </Head>

            <div className="auth-container">
                <div className="forms-container">
                    <div className="signin-signup">
                        <form className="sign-in-form" onSubmit={login_auth}>
                            <h2 className="title">Sign in</h2>
                            <div className="input-field">
                                <i className="fas fa-user"></i>
                                <input type="email" placeholder="Email" name='email' required />
                            </div>
                            <div className="input-field">
                                <i className="fas fa-lock"></i>
                                <input type="password" placeholder="Password" name='password' required />
                            </div>
                            <input type="submit" value="Login" className="btn" />
                        </form>


                        <form className="sign-up-form" onSubmit={signup_auth}>
                            <h2 className="title">Sign up</h2>
                            <div className="input-field">
                                <i className="fas fa-user"></i>
                                <input type="text" placeholder="Name" name='username' required />
                            </div>
                            <div className="input-field">
                                <i className="fas fa-envelope"></i>
                                <input type="email" placeholder="Email" name='email' required />
                            </div>
                            <div className="input-field">
                                <i className="fas fa-lock"></i>
                                <input type="password" placeholder="Password" name='password' required />
                            </div>
                            <input type="submit" className="btn" value="Sign up" />
                        </form>
                    </div>
                </div>

                <div className="panels-container">
                    <div className="panel left-panel">
                        <div className="content">
                            <h1>New here ?</h1>
                            <p>Register yourself in our platform to avail our services. Cya!</p>
                            <button className="btn transparent" id="sign-up-btn">Sign up</button>
                        </div>
                        <Image src={login_image} className="image" alt="Login" />
                    </div>
                    <div className="panel right-panel">
                        <div className="content">
                            <h1>One of us ?</h1>
                            <p>Hop on and login into our website. Cya!</p>
                            <button className="btn transparent" id="sign-in-btn">Sign in</button>
                        </div>
                        <Image src={signup_image} className="image" alt="Sign Up" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Auth