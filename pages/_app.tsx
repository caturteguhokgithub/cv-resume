import React from "react";
import { AppProps } from "next/app";
import Head from "next/head";
import "../assets/global.css";
import "../assets/index.scss";
import "animate.css";
// import TransitionEffect3 from "components/pageTransition";

const App = ({ Component, pageProps }: AppProps) => {
  return (
    <>
      <Head>
        <title>Catur Teguh Ok</title>
        {/* Primary Meta Tags */}
        {/* <meta name="title" content="Catur Teguh Ok CTOK Resume" />
        <meta
          name="description"
          content="Catur Teguh Oktavianto caturteguhok.com Portfolio Resume Curriculum Vitae CV Indonesia UI Engineer User Interface Web Developer Software Developer"
        /> */}
        <meta
          name="title"
          //   content="Catur Teguh Ok | CTOK Resume | Portfolio Resume Curriculum Vitae CV Indonesia UI Engineer User Interface Web Developer Software Developer"
          content="Catur Teguh OK"
        />
        <meta
          name="description"
          //   content="Catur Teguh Ok | CTOK Resume | Portfolio Resume Curriculum Vitae CV Indonesia UI Engineer User Interface Web Developer Software Developer"
          content="Experienced in designing & developing user interface of software applications & websites."
        />
        <meta
          property="image"
          content="https://res.cloudinary.com/caturteguh/image/upload/v1728642049/caturteguhok/ylier1a2xoun3w6kyoia.png"
        />
        <meta name="theme-color" content="#092c52" />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://caturteguhok.com/" />
        <meta property="og:url" content="https://caturteguhok.com/" />
        <meta
          property="og:title"
          //   content="Catur Teguh Ok | CTOK Resume | Portfolio Resume Curriculum Vitae CV Indonesia UI Engineer User Interface Web Developer Software Developer"
          content="Catur Teguh OK"
        />
        <meta
          property="og:description"
          //   content="Catur Teguh Ok | CTOK Resume | Portfolio Resume Curriculum Vitae CV Indonesia UI Engineer User Interface Web Developer Software Developer"
          content="Experienced in designing and developing user interface of software applications and websites."
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/caturteguh/image/upload/v1728642049/caturteguhok/ylier1a2xoun3w6kyoia.png"
        />

        <meta
          name="twitter:title"
          //   content="Catur Teguh Ok | CTOK Resume | Portfolio Resume Curriculum Vitae CV Indonesia UI Engineer User Interface Web Developer Software Developer"
          content="Catur Teguh OK"
        />
        <meta
          name="twitter:description"
          //   content="User Interface Developer Engineer from Bekasi Indonesia"
          content="Experienced in designing and developing user interface of software applications and websites."
        />
        <meta
          name="twitter:image"
          content="https://res.cloudinary.com/caturteguh/image/upload/v1728642049/caturteguhok/ylier1a2xoun3w6kyoia.png"
        />
        <meta
          name="twitter:card"
          content="https://res.cloudinary.com/caturteguh/image/upload/v1728642049/caturteguhok/ylier1a2xoun3w6kyoia.png"
        />
        <meta
          name="google-site-verification"
          content="-_mVZYhrJRl5f432apqz7PUoJogGdV71YfY1zeyp08s"
        />
        <meta name="next-head-count" content="19" />
        {/* Favicon */}
        <link
          rel="icon"
          href="https://res.cloudinary.com/caturteguh/image/upload/v1728642049/caturteguhok/ylier1a2xoun3w6kyoia.png"
        />
        {/* Fonts */}
        {/* <link
     rel="stylesheet"
     type="text/css"
     href="https://static.bmdstatic.com/sf/assets/fonts/geomanist/geomanist-webfont.css"
    /> */}
        {/* <link
     href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap"
     rel="stylesheet"
    />
    <link
     href="https://fonts.googleapis.com/css2?family=Gugi&display=swap"
     rel="stylesheet"
    /> */}
        {/* <script src="@fortawesome/fontawesome-free/js/brands.js" /> */}
      </Head>
      {/* <TransitionEffect3> */}
      <Component {...pageProps} />
      {/* </TransitionEffect3> */}
    </>
  );
};

export default App;
