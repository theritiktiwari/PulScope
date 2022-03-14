import Link from 'next/link';
import React, { useEffect } from 'react'

const Navbar = (props) => {

    useEffect(() => {
        let menu = document.querySelector('#menu-btn');
        let navbar = document.querySelector('.navbar');

        menu.onclick = () => {
            menu.classList.toggle('fa-times');
            navbar.classList.toggle('active');
        }

        window.onscroll = () => {
            menu.classList.remove('fa-times');
            navbar.classList.remove('active');
        }
    }, []);



    const logout = () => {
        localStorage.removeItem('auth-token');
        window.location.href = '/';
    }
    return (
        <header className="header">
            <a href="#" className="logo"> <i className="fas fa-heartbeat"></i> PulScope <i className="fas fa-stethoscope"></i></a>
            <nav className="navbar">
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
                <Link href="/hospitals">Locate Hospital</Link>
                <Link href="/funds">Funds</Link>
                <Link href="/resources">Find Resources</Link>
                {!props.user && <Link href="/auth">Login</Link>}
                {props.user && <button className='logout' onClick={logout}>Logout</button>}
            </nav>
            <div id="menu-btn" className="fas fa-bars"></div>
        </header>
    )
}

export default Navbar