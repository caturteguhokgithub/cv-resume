import React, { useState, useEffect } from "react";
import { NextPage } from "next";
import {
 Container,
 ContentWrapperStyled,
 DescStyled,
 DescribeWrapperStyled,
 Layout,
 PhotoStyled,
 QuoteHeadingStyled,
 QuoteWrapperStyled,
 SectionRightStyled,
 WindowScroll,
} from "@pages/portfolio/portfolio.styles";
import HeaderPartial from "components/header";
import { HeaderLinkStyled } from "components/header/header.styles";
import PortfolioPartial from "./partials/portfolio";
import { AnimatePresence } from "framer-motion";
import Modal from "components/modal";
import ExperiencePartial from "./partials/experience";
import FadeInSection from "components/fadeIn";

const AboutPage: NextPage = () => {
 const [scrolled, setScrolled] = useState(false);
 const [hovered, setHovered] = useState("");

 const [modalOpen, setModalOpen] = useState(false);

 const close = () => setModalOpen(false);
 const open = () => setModalOpen(true);

 useEffect(() => {
  window.addEventListener("scroll", () => {
   setScrolled(window.scrollY > 0);
  });
 });

 const describeUi = (
  <>
   <p>
    Experienced in designing and developing user interface of software
    applications and websites. Responsible for implementing the visual design of
    an application or website, ensuring consistency in the layout, typography,
    colors, and overall aesthetics.{" "}
   </p>
   <p>
    Use programming languages such as{" "}
    <span style={{ textDecoration: "underline" }}>HTML</span>,{" "}
    <span style={{ textDecoration: "underline" }}>CSS</span>,{" "}
    <span style={{ textDecoration: "underline" }}>JavaScript</span>,{" "}
    <span style={{ textDecoration: "underline" }}>ReactJS</span> to bring the
    design to life and create interactive elements.
   </p>
   <p>
    Collaborate with cross-functional teams, such as designers, developers, and
    product managers, to gather requirements, provide input on design decisions,
    and iterate on designs based on user feedback.
   </p>
  </>
 );

 if (typeof window !== "undefined") {
  var images = document.getElementsByClassName("contactColor");
  var changeFrom = 200; // from which amount of scroll do you want the effect to appear ?
 }

 if (typeof window !== "undefined") {
  window.addEventListener("scroll", function () {
   if (window.scrollY >= changeFrom) {
    [].forEach.call(images, function (image) {
     image.classList.add("contact");
    });
   } else {
    [].forEach.call(images, function (image) {
     image.classList.remove("contact");
    });
   }
  });
 }

 const [qOne, setQOne] = useState(true);
 const [qTwo, setQTwo] = useState(false);

 const handleQOne = () => {
  setQOne(true);
  setQTwo(false);
 };
 const handleQTwo = () => {
  setQTwo(true);
  setQOne(false);
 };

 const InterSectionComponent: React.ReactNode[] = [
  <QuoteWrapperStyled>
   <Container>
    {qOne && (
     <QuoteHeadingStyled
      scrolled={scrolled}
      hovered={hovered}
      onMouseEnter={handleQTwo}
     >
      <span>Never</span>&nbsp;
      <span>be</span>&nbsp;
      <span>afraid</span>&nbsp;
      <span>to</span>&nbsp;
      <span>let</span>&nbsp;
      <span>go</span>&nbsp;
      <span>of</span>&nbsp;
      <span>the</span>&nbsp;
      <span>good,</span>&nbsp;
      <span>to</span>&nbsp;
      <span>be</span>&nbsp;
      <span>the</span>&nbsp;
      <span>best.</span>
      {/* Never be afraid to let go of the good, to be the best. */}
      {/* "Jangan pernah takut untuk melepaskan yang baik, untuk menjadi yang terbaik." -John D. Rockefeller */}
     </QuoteHeadingStyled>
    )}
    {qTwo && (
     <QuoteHeadingStyled
      scrolled={scrolled}
      hovered={hovered}
      onMouseLeave={handleQOne}
      onMouseOut={handleQOne}
     >
      <span>Terwujud</span>&nbsp;
      <span>tak</span>&nbsp;
      <span>terwujud.</span>&nbsp;
      <span>Tetaplah</span>&nbsp;
      <span>bersujud.</span>
      {/* Terwujud tak terwujud. Tetaplah bersujud. */}
     </QuoteHeadingStyled>
    )}
   </Container>
  </QuoteWrapperStyled>,
  <ContentWrapperStyled showAbout>
   <Container>
    <DescribeWrapperStyled>
     <DescStyled>
      {/* <p>
          A UI (User Interface) engineer is a professional who specializes in
          designing and developing the user interface of software applications
          and websites. They focus on creating visually appealing, intuitive,
          and user-friendly interfaces that enhance the overall user experience.
          UI engineers work closely with UX (User Experience) designers and
          front-end developers to translate design concepts into functional
          interfaces.
         </p> 

         <p>
          The role of a UI engineer involves several key responsibilities. They
          are responsible for implementing the visual design of an application
          or website, ensuring consistency in the layout, typography, colors,
          and overall aesthetics. They use programming languages like HTML, CSS,
          and JavaScript to bring the design to life and create interactive
          elements. UI engineers also conduct thorough testing and debugging to
          ensure that the interface functions correctly across different devices
          and browsers. They collaborate with cross-functional teams, such as
          designers, developers, and product managers, to gather requirements,
          provide input on design decisions, and iterate on designs based on
          user feedback.
         </p>

         <p>
          In summary, UI engineers play a crucial role in bridging the gap
          between design and development. Their expertise lies in crafting
          visually pleasing interfaces and translating design concepts into
          functional code. With their skills in programming and design
          principles, UI engineers contribute to creating seamless and engaging
          user experiences.
         </p> */}
      {describeUi}
      <HeaderLinkStyled showAbout hovered={hovered}>
       <a
        href="https://res.cloudinary.com/caturteguh/image/upload/v1706876039/caturteguhok/xmwjrismahoaukexjou3.pdf"
        target="_blank"
       >
        Download Resume
       </a>
      </HeaderLinkStyled>
     </DescStyled>
     <SectionRightStyled>
      <PortfolioPartial handleOpenModal={open} />
     </SectionRightStyled>
    </DescribeWrapperStyled>
   </Container>
  </ContentWrapperStyled>,
 ].map((el, index: number) => {
  return <FadeInSection key={index}>{el}</FadeInSection>;
 });

 return (
  <>
   <WindowScroll scrolledAbout={scrolled}>
    <Layout>
     <HeaderPartial page="about" scrolled={scrolled} />
     <PhotoStyled>
      <img
       src="https://res.cloudinary.com/caturteguh/image/upload/v1692326204/caturteguhok/photo-ctok-shadow_w4ucn7.webp"
       alt="caturteguhok.com"
       width="65%"
       className="contactColor"
      />
     </PhotoStyled>
     {InterSectionComponent}
    </Layout>
   </WindowScroll>
   <AnimatePresence
    initial={false}
    exitBeforeEnter={true}
    onExitComplete={() => null}
   >
    {modalOpen && (
     <Modal handleClose={close}>
      <ExperiencePartial />
     </Modal>
    )}
   </AnimatePresence>
  </>
 );
};

export default AboutPage;
