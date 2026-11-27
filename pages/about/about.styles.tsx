import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { fontFira } from "@utils/constants";
import facepaint from "facepaint";

const breakpoints = [991.98, 767.98];
const mq = facepaint(breakpoints.map((bp) => `@media (max-width: ${bp}px)`));

interface IProps {
  scrolled?: boolean;
  hovered?: string;
  props?: unknown;
}

export const slideAnimate = keyframes({
  "0%": {
    transform: "translateX(-100%)",
  },
  "100%": {
    transform: "translateX(100%)",
  },
});

export const PortfolioItem = styled.div<IProps>(({ hovered }) => ({
  "& + div": {
    marginTop: 36,
  },
}));

export const PortfolioItemTitle = styled.div<IProps>(({ hovered }) => ({
  marginBottom: 16,
  display: "flex",
  alignItems: "center",
  "& > span": {
    fontSize: 14,
    fontWeight: 400,
    textTransform: "uppercase",
    letterSpacing: 5,
  },
}));

export const PortfolioItemContent = styled.div<IProps>(({ hovered }) => ({
  fontSize: 18,
  fontFamily: fontFira,
  fontWeight: 900,
  textTransform: "uppercase",
  div: {
    display: "flex",
    flexDirection: "column",
    strong: {
      span: {
        opacity: 0.7,
        fontWeight: 500,
      },
    },
    "& > span": {
      span: {
        opacity: 0.7,
        fontWeight: 500,
      },
    },
    a: {
      color: "white",
      background:
        "linear-gradient(to right, rgba(0, 0, 200, 0), rgba(0, 0, 200, 0)), linear-gradient(to right, rgba(255, 166, 0, 0.7), rgba(255, 166, 0, 0.7), rgba(255, 166, 0, 0.8))",
      backgroundSize: "100% 5px, 0 5px",
      backgroundPosition: "100% 100%, 0 100%",
      backgroundRepeat: "no-repeat",
      transition: "background-size 400ms",
      lineHeight: 1,

      "&:hover, &:focus": {
        backgroundSize: "0 5px, 100% 5px",
      },
    },
  },
  "& + div": {
    marginTop: 24,
  },
}));

export const MoreButton = styled.div<IProps>(({ hovered }) => ({
  marginLeft: 8,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  cursor: "pointer",
  transition: "all 500ms",
  position: "relative",
  div: {
    color: "black",
    backgroundColor: "white",
    width: 16,
    height: 16,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 500ms",
    position: "relative",
    overflow: "hidden",
    top: 3,
    "& > span": {
      overflow: "hidden",
      position: "relative",
      lineHeight: 1,
      fontSize: 20,
      top: -2,
      "&:after": {
        content: "''",
        top: 2,
        transform: "translateX(100%)",
        width: 16,
        height: 16,
        position: "absolute",
        zIndex: 1,
        animation: `${slideAnimate} 2s infinite 4s`,
        // background:
        //  "linear-gradient(to right, rgba(128,186,232,0) 0%,rgba(128,186,232,0.8) 50%,rgba(128,186,232,0) 99%,rgba(125,185,232,0) 100%)",
      },
      "& + span": {
        marginLeft: 8,
        fontSize: 12,
        position: "absolute",
        top: "50%",
        left: "-100%",
        transform: "translateY(-50%)",
        whiteSpace: "nowrap",
        opacity: 0,
        "&:after": {
          content: "none",
        },
      },
    },
    "&:hover": {
      backgroundColor: "rgba(255, 166, 0, 1)",
      color: "white",
      overflow: "unset",
      "& > span": {
        "& + span": {
          left: 16,
          opacity: 1,
        },
      },
    },
  },
}));

export default PortfolioItem;
