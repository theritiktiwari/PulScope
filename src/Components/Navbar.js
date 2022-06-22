import Link from 'next/link';
import React, { useEffect } from 'react'

const Navbar = ({ name, user, logout }) => {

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

    return (
        <header className="header">
            <a href="#" className="logo"> <i className="fas fa-heartbeat"></i> {name} <i className="fas fa-stethoscope"></i></a>
            <nav className="navbar">
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
                <Link href="/consult">Doctor</Link>
                <Link href="/resources">Resources</Link>
                <Link href="/medicines">Medicines</Link>
                <Link href="/funds">Funds</Link>
                {user ? <button className='logout' onClick={logout}>Logout</button> : <Link href="/auth">Login</Link>}
            </nav>
            <div id="menu-btn" className="fas fa-bars"></div>
        </header>
    )
}

export default Navbar