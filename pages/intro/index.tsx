import React from "react";
import { NextPage } from "next";
import Layout from "../index.styles";
import IntroStyled, {
  BackgroundAnimationStyled,
  Contenedor,
  Content,
  OverlayBg,
  TitlePage,
} from "./intro.styles";
import classNames from "classnames";
import ReactTooltip from "react-tooltip";

const IntroPage: NextPage = () => {
  const { useState, useEffect } = React;

  const isMobile = () => {
    const ua = navigator.userAgent;
    return /Android|Mobi/i.test(ua);
  };

  const Cursor = () => {
    if (typeof navigator !== "undefined" && isMobile()) return null;

    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [clicked, setClicked] = useState(false);
    const [linkHovered, setLinkHovered] = useState(false);
    const [hidden, setHidden] = useState(false);

    // https://dev.to/andrewchmr/awesome-animated-cursor-with-react-hooks-5ec3
    // https://codesandbox.io/s/reach-router-cursor-rkjss?file=/src/index.js

    useEffect(() => {
      addEventListeners();
      handleLinkHoverEvents();
      return () => removeEventListeners();
    }, []);

    const addEventListeners = () => {
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseenter", onMouseEnter);
      document.addEventListener("mouseleave", onMouseLeave);
      document.addEventListener("mousedown", onMouseDown);
      document.addEventListener("mouseup", onMouseUp);
    };

    const removeEventListeners = () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
    };

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseDown = () => {
      setClicked(true);
    };

    const onMouseUp = () => {
      setClicked(false);
    };

    const onMouseLeave = () => {
      setHidden(true);
    };

    const onMouseEnter = () => {
      setHidden(false);
    };

    const handleLinkHoverEvents = () => {
      document.querySelectorAll("a").forEach((el) => {
        el.addEventListener("mouseover", () => setLinkHovered(true));
        el.addEventListener("mouseout", () => setLinkHovered(false));
      });
    };

    const cursorClasses = classNames("cursor", {
      "cursor--clicked": clicked,
      "cursor--hidden": hidden,
      "cursor--link-hovered": linkHovered,
    });

    if (typeof navigator !== "undefined" && isMobile()) return null;

    return (
      <div
        className={cursorClasses}
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      />
    );
  };

  const [activeClass, setClass] = useState("");

  return (
    <>
      <Layout>
        <Cursor />
        {/* <Layout>
    <BackgroundAnimationStyled>
     <div className="bg"></div>
     <div className="bgL"></div>
     <div className="bg bg2"></div>
     <div className="bg bg3"></div>
     <div className="bgL bg2"></div>
     <div className="bgL bg3"></div>
     <IntroStyled>
      <Cursor />
      <ul>
       <li>
        <p>&nbsp;</p>
        <p>Hi</p>
       </li>
       <li>
        <p>Hi</p>
        <p>I'm</p>
       </li>
       <li>
        <p>I'm</p>
        <p>Catur</p>
       </li>
       <li>
        <p>Catur</p>
        <p>Teguh Ok</p>
       </li>
       <li>
        <p>Teguh Ok</p>
        <p>as</p>
       </li>
       <li>
        <p>as</p>
        <p>UI Engineer</p>
       </li>
       <li>
        <p>UI Engineer</p>
        <p>&nbsp;</p>
       </li>
       <li>
        <p>&nbsp;</p>
        <p>
         Please have a seat & <a href="#">enjoy my resume</a>
        </p>
       </li>
      </ul>
     </IntroStyled>
    </BackgroundAnimationStyled>
   </Layout> */}
        <Contenedor>
          <div className="ct" id="t1">
            <div className="ct" id="t2">
              <div className="ct" id="t3">
                <div className="ct" id="t4">
                  <div className="ct" id="t5">
                    <div className="ct" id="t6">
                      <ul id="menu" className={activeClass}>
                        <a href="#t1">
                          <li className="icon" id="uno">
                            HOME
                          </li>
                        </a>
                        <a href="#t2">
                          <li className="icon" id="dos">
                            RESUME
                          </li>
                        </a>
                        <a href="#t3">
                          <li className="icon" id="tres">
                            EXPERIENCE
                          </li>
                        </a>
                        <a href="#t4">
                          <li className="icon" id="cuatro">
                            PROJECT
                          </li>
                        </a>
                        <a href="#t5">
                          <li className="icon" id="cinco">
                            SKILL
                          </li>
                        </a>
                        <a href="#t6">
                          <li className="icon" id="anom">
                            PORTFOLIO
                          </li>
                        </a>
                      </ul>
                      <div className="page" id="p1">
                        <section className="icon">
                          <IntroStyled>
                            {/* <Cursor /> */}
                            {/* <OverlayBg onClick={() => setClass("inactive")} /> */}
                            <ul className={activeClass}>
                              <li onClick={() => setClass("inactive")}>
                                <p>&nbsp;</p>
                                <p>Hi</p>
                              </li>
                              <li onClick={() => setClass("inactive")}>
                                <p>Hi</p>
                                <p>I'm</p>
                              </li>
                              <li onClick={() => setClass("inactive")}>
                                <p>I'm</p>
                                <p>Catur</p>
                              </li>
                              <li onClick={() => setClass("inactive")}>
                                <p>Catur</p>
                                <p>Teguh Ok</p>
                              </li>
                              <li onClick={() => setClass("inactive")}>
                                <p>Teguh Ok</p>
                                <p>as</p>
                              </li>
                              <li onClick={() => setClass("inactive")}>
                                <p>as</p>
                                <p>UI Developer</p>
                              </li>
                              <li onClick={() => setClass("inactive")}>
                                <p>UI Developer</p>
                                <p>&nbsp;</p>
                              </li>
                              <li>
                                <p>&nbsp;</p>
                                <p>
                                  Please have a seat &{" "}
                                  <a
                                    data-tip
                                    data-for="happyFace"
                                    // onClick={() => setClass("active")}
                                    href="/"
                                    className="neon"
                                  >
                                    enjoy my resume
                                  </a>
                                  {/* <ReactTooltip id="happyFace" type="error" place="bottom">
                  <span>Show happy face</span>
                 </ReactTooltip> */}
                                </p>
                              </li>
                            </ul>
                          </IntroStyled>
                        </section>
                      </div>
                      <div className="page" id="p2">
                        <section className="icon">
                          <TitlePage>Resume</TitlePage>
                        </section>
                        <Content>
                          <h1>
                            I was born on{" "}
                            <strong>
                              October 16<sup>th</sup> , 1986
                            </strong>{" "}
                            in Bekasi and I am <strong>Moslem</strong>. I began
                            to develop website <strong>since 2010</strong>, and
                            at the same time I gained my knowledge in{" "}
                            <strong>designing by myself</strong>. I am able to
                            operate designing software and tweak the computer’s
                            software and hardware if needed.
                          </h1>
                        </Content>
                      </div>
                      <div className="page" id="p3">
                        <section className="icon">
                          <TitlePage>Experience</TitlePage>
                        </section>
                      </div>
                      <div className="page" id="p4">
                        <section className="icon">
                          <TitlePage>Project</TitlePage>
                        </section>
                      </div>
                      <div className="page" id="p5">
                        <section className="icon">
                          <TitlePage>Skill</TitlePage>
                        </section>
                      </div>
                      <div className="page" id="p6">
                        <section className="icon">
                          <TitlePage>Portfolio</TitlePage>
                        </section>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Contenedor>
      </Layout>
    </>
  );
};

export default IntroPage;
