import React, { useState, useEffect } from "react";
import { NextPage } from "next";
import Image from "next/image";
import {
  Container,
  ContentWrapperStyled,
  Layout,
  MaximizeStyled,
  MorePortfolioButton,
  ProjectItemStyled,
  QuoteHeadingStyled,
  QuoteWrapperStyled,
  WindowScroll,
  WrapperStyled,
} from "./portfolio.styles";
import { useWindowSize } from "@utils/useWindowSize";
import { dataPortfolio } from "@utils/constants";
import HeaderPartial from "components/header";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import Modal from "components/modal";
import PortfolioPartial from "./partials/portfolio";
import { MaximizeIcon } from "components/icon";
import AnimatedLogo from "@/components/motion/logo";

type IProject = {
  company: string;
  background: string;
  logo?: React.ReactNode;
  logoImg?: string;
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  href?: string;
};

const ProjectItem = ({
  company,
  background,
  logo,
  logoImg,
  handleMouseEnter,
  handleMouseLeave,
  href,
}: IProject) => {
  const size = useWindowSize();
  const isMobile = size.width < 991.98;

  const [showButton, setShowButton] = React.useState(false);
  const [showAlt, setShowAlt] = React.useState(false);

  const toggleShowButton = () => {
    setShowButton(!showButton);
  };

  const hideShowButton = () => {
    setShowButton(false);
  };

  const handleShowAlt = () => {
    setShowAlt(true);
  };

  const hideShowAlt = () => {
    setShowAlt(false);
  };

  //   if (typeof window !== "undefined") {
  //     var cursor = document.querySelector(".follow-img");
  //   }
  //   if (typeof window !== "undefined") {
  //     document.addEventListener("mousemove", (e) => {
  //       var x = e.clientX;
  //       var y = e.clientY;

  //       cursor.style.left = `${x}px`;
  //       cursor.style.top = `${y}px`;
  //     });
  //   }

  return (
    <>
      {isMobile ? (
        <>
          {/* <a target="_blank"> */}
          <ProjectItemStyled
            hovered={company}
            onMouseLeave={hideShowButton}
            onClick={toggleShowButton}
          >
            <Image
              src={background}
              alt={`${company} project background`}
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={false}
            />
            {logo}

            <MaximizeStyled
              isVisible={showButton}
              onMouseEnter={handleShowAlt}
              onMouseLeave={hideShowAlt}
            >
              <Link
                href={`${href}`}
                target="_blank"
                aria-label={`View ${company} project`}
              >
                <MaximizeIcon fill="white" width={24} height={24} />
                <span className="sr-only">View {company} project</span>

                {/* <img
                  src="https://github.com/coreDeiv/reveal-and-follow-image-on-text-hover/blob/master/cover-img.jpg?raw=true"
                  alt="img-cover"
                  className="follow-img"
                  style={{ left: 0, top: 0, width: 40 }}
                ></img> */}
              </Link>
            </MaximizeStyled>
            {/* {showAlt ? (
              <div
                className="follow-img"
                style={{
                  left: 0,
                  top: 0,
                  width: 40,
                  backgroundColor: "white",
                  color: "black",
                  opacity: 1,
                }}
              >
                Open Link
              </div>
            ) : (
              <div
                className="follow-img"
                style={{
                  left: 0,
                  top: 0,
                  width: 40,
                  backgroundColor: "white",
                  color: "black",
                  opacity: 0,
                }}
              >
                Open Link
              </div>
            )} */}
          </ProjectItemStyled>
          {/* </a> */}
        </>
      ) : (
        <Link href={`${href}`} target="_blank">
          <ProjectItemStyled
            hovered={company}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Image
              src={background}
              alt={`${company} project background`}
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={false}
            />
            {logo}
            {logoImg && (
              <Image
                src={logoImg}
                alt={`${company} logo`}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority={false}
              />
            )}
          </ProjectItemStyled>
        </Link>
      )}
    </>
  );
};

const PortfolioPage: NextPage = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState("");
  const [showHomePage, setShowHomePage] = useState(true);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScrolled(window.scrollY > 50);
    });
  });

  const handleMouseEnter = (bgColor: string) => {
    setHovered(bgColor);
  };

  const handleMouseLeave = (bgColorLeave: string) => {
    setHovered(bgColorLeave);
  };

  const [modalOpen, setModalOpen] = useState(false);

  const close = () => setModalOpen(false);
  const open = () => setModalOpen(true);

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

  return (
    <>
      <WindowScroll scrolled={scrolled}>
        <Layout hovered={hovered} showHome={showHomePage}>
          <HeaderPartial page="portfolio" scrolled={scrolled} />
          {/* <div className="fixed left-[50%] text-center p-10 m-10">
            <AnimatedLogo size={300} />
          </div> */}
          <QuoteWrapperStyled>
            <Container>
              {qOne && (
                <QuoteHeadingStyled
                  scrolled={scrolled}
                  hovered={hovered}
                  onMouseEnter={handleQTwo}
                >
                  <span>You</span>&nbsp;
                  <span>{"don't"}</span>&nbsp;
                  <span>have</span>&nbsp;
                  <span>to</span>&nbsp;
                  <span>be</span>&nbsp;
                  <span>a</span>&nbsp;
                  <span>great</span>&nbsp;
                  <span>man</span>&nbsp;
                  <span>first</span>&nbsp;
                  <span>to</span>&nbsp;
                  <span>get</span>&nbsp;
                  <span>started,</span>&nbsp;
                  <span>but</span>&nbsp;
                  <span>you</span>&nbsp;
                  <span>have</span>&nbsp;
                  <span>to</span>&nbsp;
                  <span>start</span>&nbsp;
                  <span>to</span>&nbsp;
                  <span>be</span>&nbsp;
                  <span>great.</span>&nbsp;
                  {/* You don't have to be a great man
                first to get started, but you have to start to be great. */}
                  {/* "Kamu tidak harus menjadi seorang yang hebat dulu untuk memulai, tetapi kamu harus memulai untuk menjadi hebat." -Zig Ziglar */}
                </QuoteHeadingStyled>
              )}
              {qTwo && (
                <QuoteHeadingStyled
                  scrolled={scrolled}
                  hovered={hovered}
                  onMouseLeave={handleQOne}
                  onMouseOut={handleQOne}
                >
                  <span>Try</span>&nbsp;
                  <span>not</span>&nbsp;
                  <span>to</span>&nbsp;
                  <span>be</span>&nbsp;
                  <span>to</span>&nbsp;
                  <span>successful,</span>&nbsp;
                  <span>but</span>&nbsp;
                  <span>try</span>&nbsp;
                  <span>to</span>&nbsp;
                  <span>be</span>&nbsp;
                  <span>worthwhile.</span>
                  {/* Try not to be to successful, but try to be worthwhile. */}
                  {/* "Berusahalah untuk tidak menjadi sukses, tapi berusahalah untuk menjadi bernilai." - Albert Einstein
                   */}
                </QuoteHeadingStyled>
              )}
            </Container>
          </QuoteWrapperStyled>
          <ContentWrapperStyled>
            <Container>
              <WrapperStyled>
                {dataPortfolio.map(
                  ({ id, company, background, logo, href }) => (
                    <ProjectItem
                      key={id}
                      href={href}
                      company={company}
                      background={background}
                      logo={logo}
                      handleMouseEnter={() => handleMouseEnter(company)}
                      handleMouseLeave={() => handleMouseLeave("")}
                    />
                  ),
                )}
              </WrapperStyled>
              <MorePortfolioButton scrolled={scrolled} onClick={open}>
                <a
                  href="#"
                  className="btn-flip animate__animated animate__heartBeat animate__infinite"
                  data-back="View More"
                  data-front="+"
                  aria-label="View More Portfolio Items"
                >
                  <span className="sr-only">View More Portfolio Items</span>
                </a>
              </MorePortfolioButton>
            </Container>
          </ContentWrapperStyled>
        </Layout>
      </WindowScroll>
      <AnimatePresence initial={false} mode="wait" onExitComplete={() => null}>
        {modalOpen && (
          <Modal handleClose={close}>
            <PortfolioPartial />
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
};

export default PortfolioPage;
