import React, { useState, useEffect } from "react";
import { useRouter } from 'next/router';
import Head from 'next/head';
import '../styles/globals.css';
import LoadingBar from 'react-top-loading-bar';
import Navbar from "../src/Components/Navbar";

function MyApp({ Component, pageProps }) {
  const name = "PulScope";
  const color = "#88144e"
  const router = useRouter();

  const [progress, setProgress] = useState(0)
  const [user, setUser] = useState();

  useEffect(() => {
    router.events.on('routeChangeStart', () => {
      setProgress(40)
    })
    router.events.on('routeChangeComplete', () => {
      setProgress(100)
    })

    const getUser = async () => {
      const token = localStorage.getItem("auth-token");
      if (token) {
        const repsonse = await fetch("/api/users/check", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ token })
        });
        let data = await repsonse.json();
        setUser(data.success);
      } else {
        setUser(false);
      }
    }
    getUser();
  }, [router]);

  const logout = () => {
    localStorage.removeItem("auth-token");
    setUser({ token: null, email: null });
    router.push("/");
  }


  return (
    <>
      <Head>
        <title>Home | {name}</title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <meta name="description" content="PulScope Description" />
      </Head>

      <LoadingBar
        color={color}
        height={3}
        progress={progress}
        waitingTime={800}
        onLoaderFinished={() => setProgress(0)}
      />
      {pageProps.statusCode !== 404 && pageProps.statusCode !== 500 && router.asPath !== "/auth" && !router.pathname.includes("/admin") && <Navbar user={user} name={name} logout={logout} />}
      <Component {...pageProps} name={name} router={router} user={user} />
    </>
  )
}

export default MyApp
