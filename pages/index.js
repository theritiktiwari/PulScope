import React, { useState, useEffect } from "react";
import Head from "next/head";
import Navbar from "../src/Components/Navbar";
import Landing from "../src/Components/Landing";
import Footer from "../src/Components/Footer";

export default function Home() {
  const [user, setUser] = useState();
  useEffect(() => {
    const token = localStorage.getItem("auth-token");
    if (token) {
      const repsonse = fetch("/api/users/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ token })
      });

      repsonse.then(res => res.json()).then(data => {
        if (data.success)
          setUser(data.data);
      });
    } else {
      setUser(false);
    }
  }, []);

  return (
    <>
      <Head>
        <title>Home | PulScope</title>
      </Head>

      <Navbar user={user} />
      <Landing />
      <Footer />
    </>
  )
}
