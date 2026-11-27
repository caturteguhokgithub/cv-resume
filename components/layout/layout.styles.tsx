import styled from "@emotion/styled";
import { fontFira } from "@utils/constants";
import facepaint from "facepaint";

const breakpoints = [991.98, 767.98];
const mq = facepaint(breakpoints.map((bp) => `@media (max-width: ${bp}px)`));

interface IProps {
 scrolled?: boolean;
 hovered?: string;
 props?: Record<string, unknown>;
}

export const Layout = styled.main<IProps>(({ hovered }) => ({
 margin: 0,
 padding: 0,
 backgroundColor:
  hovered === "red"
   ? "red !important"
   : hovered === "green"
   ? "green !important"
   : "transparent",
}));

export const Container = styled.section<IProps>(({ props }) => ({
 marginLeft: "auto",
 marginRight: "auto",
 width: 1280,
 maxWidth: 1280,
 minWidth: 1280,
 ...props,
}));

export const WindowScroll = styled.div<IProps>(({ scrolled, hovered }) => ({
 main: {
  transition: "all 300ms ease-in-out",
  backgroundColor: "transparent",
  ...(scrolled && {
   backgroundColor: "black",
  }),
 },
}));

export const ProjectItemStyled = styled.div<IProps>(
 ({ scrolled, hovered }) => ({
  color: "white",
  backgroundColor: scrolled ? "rgba(255, 255, 255, 0.1)" : "#171717",
  width: 400,
  height: 400,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 300ms ease-in-out",
  cursor: "pointer",
  "&:hover": {
   backgroundColor:
    hovered === "red" ? "darkred" : hovered === "green" ? "darkgreen" : "black",
  },
 })
);

export const QuoteWrapperStyled = styled.div<IProps>(({ props }) => ({
 height: "100vh",
 display: "flex",
 alignItems: "center",
 justifyContent: "center",
}));

export const QuoteHeadingStyled = styled.h2<IProps>(
 ({ scrolled, hovered }) => ({
  fontSize: 60,
  fontFamily: fontFira,
  maxWidth: 900,
  textTransform: "uppercase",
  fontWeight: 900,
  lineHeight: 1,
  color: scrolled || hovered ? "white" : "black",
 })
);

export const ContentWrapperStyled = styled.div<IProps>(({ hovered }) => ({
 margin: 0,
 padding: 0,
}));

export const WrapperStyled = styled.div<IProps>(({ hovered }) => ({
 position: "relative",
 top: "-60px",
 display: "grid",
 gridTemplateColumns: "repeat(3,1fr)",
 gap: 40,
}));
