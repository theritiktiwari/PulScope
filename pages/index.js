import React from "react";
import Head from "next/head";
import Landing from "../src/Components/Landing";
import Footer from "../src/Components/Footer";

export default function Home(props) {
  return (
    <>
      <Head>
        <title>Home | PulScope</title>
      </Head>
      <Landing />
      <Footer name={props.name} />
    </>
  )
}
