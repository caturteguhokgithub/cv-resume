import React, { useState, useEffect } from "react";
import {
  FlexCenterStyled,
  HeaderLinkStyled,
  HeaderWrapperStyled,
  LogoTextAnimation,
  TextAnimation,
} from "./header.styles";
import LogoCTOK from "components/icon/ctok";
import Link from "next/link";
import { useWindowSize } from "@utils/useWindowSize";

interface IProps {
  hovered?: string;
  page?: string;
  scrolled?: boolean;
}

const HeaderPartial = ({ hovered, page, scrolled }: IProps) => {
  //  const [scrolled, setScrolled] = useState(false);
  const [activeHover, setActiveHover] = useState(false);

  useEffect(() => {
    const timerHover = setTimeout(() => setActiveHover(true), 1000);
    return () => {
      clearTimeout(timerHover);
    };
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      //  setScrolled(window.scrollY > 50);
      setTimeout(() => setActiveHover(false), 1000);
    });
  }, []);

  const size = useWindowSize();
  const isMobile = size.width < 991.98;

  return (
    <HeaderWrapperStyled>
      <FlexCenterStyled>
        <TextAnimation logoHover={activeHover}>
          <section>
            <LogoTextAnimation scrolled={scrolled}>
              <LogoCTOK
                size={
                  scrolled ? 40 : isMobile && scrolled ? 40 : isMobile ? 30 : 60
                  //   scrolled ? 40 : 60
                }
                color={scrolled ? "white" : hovered ? "white" : "black"}
                onMouseOver={() => setActiveHover(true)}
                onMouseOut={() => setActiveHover(false)}
              />
              <p>
                CATUR TEGUH OK
                <span data-text="CATUR TEGUH OK"></span>
                <span data-text="CATUR TEGUH OK"></span>
              </p>
            </LogoTextAnimation>
          </section>
        </TextAnimation>
      </FlexCenterStyled>
      <Link href={page === "about" ? "/portfolio" : "/about"}>
        <HeaderLinkStyled
          // href={page === "about" ? "/portfolio" : "/about"}
          scrolled={scrolled}
          hovered={hovered}
        >
          {page === "about" ? "Portfolio" : "About"}
        </HeaderLinkStyled>
      </Link>
    </HeaderWrapperStyled>
  );
};

export default HeaderPartial;
