import React, { useState, useEffect } from "react";
import { NextPage } from "next";
import {
 Container,
 ContentWrapperStyled,
 Layout,
 ProjectItemStyled,
 QuoteHeadingStyled,
 QuoteWrapperStyled,
 WindowScroll,
 WrapperStyled,
} from "./layout.styles";
import { useWindowSize } from "@utils/useWindowSize";
import HeaderPartial from "components/header";
import PageWithTransition from "components/transition";
// import { LogoCTOK } from "@utils/icon";
// import { fontFira, fontRuso } from "@utils/constants";
// import HeaderPartial from "./partials/header";
// import { LogoStyled } from "./partials/header/header.styles";

const PortfolioPage: NextPage = () => {
 const [scrolled, setScrolled] = useState(false);
 const [hovered, setHovered] = useState("");
 //  const [bgcolor, setBgcolor] = useState("white");
 const size = useWindowSize();

 const handleScroll = () => {
  const offset = window.scrollY;
  if (offset > 50) {
   setScrolled(true);
  } else {
   setScrolled(false);
  }
 };

 //  const changeColor = (bgcolor) => {
 //   setBgcolor(bgcolor);
 //  };

 useEffect(() => {
  window.addEventListener("scroll", handleScroll);
  // document.body.style.backgroundColor = bgcolor;
 });

 //  useEffect(() => {
 //   document.body.style.backgroundColor = bgcolor;
 //  }, [bgcolor]);

 //  const handleMouseEnter = () => {
 //   setHovered(true);
 //  };

 //  const handleMouseLeave = () => {
 //   setHovered(false);
 //  };

 const handleMouseEnter = (bgColor: string) => {
  setHovered(bgColor);
 };

 const handleMouseLeave = (bgColorLeave: string) => {
  setHovered(bgColorLeave);
 };

 return (
  <WindowScroll scrolled={scrolled}>
   <Layout hovered={hovered}>
    <HeaderPartial hovered={hovered} page="" />
    <QuoteWrapperStyled>
     <Container>
      <QuoteHeadingStyled scrolled={scrolled} hovered={hovered}>
       While it is wise to learn from experience, it is wiser to learn from the
       experiences of others.
      </QuoteHeadingStyled>
     </Container>
    </QuoteWrapperStyled>
    <ContentWrapperStyled>
     <Container>
      <WrapperStyled>
       <ProjectItemStyled
        hovered="red"
        onMouseEnter={() => handleMouseEnter("red")}
        onMouseLeave={() => handleMouseLeave("")}
       >
        Tes
       </ProjectItemStyled>
       <ProjectItemStyled
        hovered="green"
        onMouseEnter={() => handleMouseEnter("green")}
        onMouseLeave={() => handleMouseLeave("")}
       >
        Tes
       </ProjectItemStyled>
       {/* {[...new Array(20)].map((_, i) => (
        <ProjectItemStyled scrolled={scrolled} hovered={hovered}>
         Tes
        </ProjectItemStyled>
       ))} */}
      </WrapperStyled>
     </Container>
    </ContentWrapperStyled>
   </Layout>
  </WindowScroll>
 );
};

export default PortfolioPage;
