import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { fontFira } from "@utils/constants";
import facepaint from "facepaint";

const breakpoints = [991.98, 767.98];
const mq = facepaint(breakpoints.map((bp) => `@media (maxWidth: ${bp}px)`));

interface IProps {
  scrolled?: boolean;
  hovered?: string;
  props?: unknown;
  isOdd?: boolean;
  isFirst?: boolean;
  isPortfolio?: boolean;
  hasUrl?: string;
}

export const scaleUp = keyframes({
  "0%": { transform: "scale(0.5)" },
  "100%": { transform: "scale(1)" },
});

export const TimelineWrapperStyled = styled.div<IProps>(({}) => ({
  display: "block",
  maxWidth: "100%",
  overflow: "auto",
}));

export const TimelineStyled = styled.div<IProps>(({ isPortfolio }) => ({
  backgroundColor: "white",
  position: "relative",
  display: "flex",
  alignItems: "center",
  height: "500px",
  minWidth: isPortfolio ? "calc(24 * 300px)" : "calc(10 * 300px)",
  maxWidth: "100%",
  overflowX: "auto",
  "& > div": {
    "&:first-of-type": {
      ".date": {
        // color: "darkSlateGray",
        color: "black",
      },
    },
  },
}));

export const EventStyled = styled.div<IProps>(({}) => ({
  position: "relative",
  svg: {
    borderRadius: "50%",
    aspectRatio: "1",
    outline: "10px solid transparent",
    outlineOffset: "calc(30px / -2)",
    cursor: "pointer",
    transition: "0.3s",
  },
  // "&:hover": {
  //   svg: {
  //     outline: "1px solid black",
  //     outlineOffset: 1,
  //     animation: `${scaleUp} 0.4s cubic-bezier(0.600, 0.040, 0.980, 0.335) infinite alternate both`,
  //   },
  // },
  "& > span": {
    "& + div": {
      width: 10,
      height: 10,
      backgroundColor: "black",
      borderRadius: "50%",
      position: "absolute",
      top: "calc(50% - 1px)",
      left: "50%",
      transform: "translate(-50%,-50%)",
    },
  },
  "&:hover": {
    "& > span": {
      "& + div": {
        outline: "2px solid black",
        outlineOffset: 9,
        animation: `${scaleUp} 0.4s cubic-bezier(0.600, 0.040, 0.980, 0.335) infinite alternate both`,
        top: 6,
        left: 5,
      },
    },
  },
}));

export const EventItemStyled = styled.div<IProps>(
  ({ isOdd, isFirst, isPortfolio, hasUrl }) => ({
    padding: "8px 16px",
    position: "absolute",
    bottom: 36,
    left: "50%",
    userSelect: "none",
    minWidth: "120px",

    ...(isOdd && {
      top: 36,
      bottom: "unset",
    }),
    ...(isFirst && {
      bottom: 36,
    }),

    transform: "translateX(-50%)",
    borderRadius: 5,
    border: "1px solid DarkGrey",
    color: "black",
    letterSpacing: 0.5,
    transition: "all 1s ease",

    h2: {
      fontSize: isPortfolio ? 16 : 14,
      whiteSpace: "nowrap",
      lineHeight: 1.2,
      "& + div": {
        marginTop: 10,
        display: "flex",
        gap: 4,
        span: {
          padding: "2px 4px",
          fontSize: isPortfolio ? 14 : 10,
          backgroundColor: "whitesmoke",
          border: "1px solid DarkGrey",
          borderRadius: 4,
          lineHeight: 1,
        },
      },
    },
    h3: {
      fontSize: isPortfolio ? 12 : 13,
      color: "DimGray",
      lineHeight: "16px",
      marginTop: "4px",
    },
    "& + span": {
      width: 1,
      height: 12,
      backgroundColor: "LightGrey",
      display: "inline-block",
      position: "absolute",
      bottom: 24,
      left: 9,
      ...(isOdd && {
        top: 24,
        bottom: "unset",
      }),
      ...(isFirst && {
        bottom: 24,
        // left: 0,
        left: "50%",
      }),
    },
    ...(isPortfolio &&
      hasUrl && {
        padding: 0,
        "&:hover": {
          background: "#3ad2d0",
          transition: "background 0.2s linear",
          transitionDelay: "0.6s",
          border: "none",
          cursor: "pointer",
          "&:before": {
            borderRadius: 0,
            transform: "translateY(0) scaleY(1)",
            transitionDelay: "0",
          },
          "&:after": {
            borderRadius: "0 0 50% 50%",
            transform: "translateY(-100%) scaleY(0.5)",
            transitionDelay: "0",
          },
          "& > div": {
            "& > div": {
              "&:first-of-type": {
                transform: "translateY(-100%)",
              },
              "&:last-of-type": {
                transform: "translateY(-98%)",
                h2: {
                  "& + span": {
                    backgroundSize: "0 5px, 100% 5px",
                  },
                },
              },
            },
          },
        },
      }),
  }),
);

export const PortfolioHoverItem = styled.div<IProps>(({ hasUrl }) => ({
  height: 84,
  borderRadius: 5,
  position: "relative",
  overflow: "hidden",
  userSelect: "none",

  "&:before, &:after": {
    content: "''",
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "#3ad2d0",
    borderRadius: "50% 50% 0 0",
    transform: "translateY(100%) scaleY(0.5)",
    transition: "all 0.6s ease",
  },
  "&:after": {
    background: "#ffffff",
    borderRadius: 0,
    transform: "translateY(0) scaleY(1)",
  },
  "& > div": {
    padding: "8px 16px",
    position: "relative",
    zIndex: 1,
    top: 0,
    width: "100%",
    textAlign: "center",
    transition: "transform 0.5s ease",
    minHeight: 78,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    a: {
      color: "white",
      textDecoration: "none",
    },
    "&:last-of-type": {
      height: 78,
      borderRadius: 5,
      backgroundColor: "black",
      color: "white",
      transform: "translateY(100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
    },
    h2: {
      "& + div": {
        justifyContent: "center",
      },
      "& + span": {
        fontSize: 12,
        textAlign: "center",
        background:
          "linear-gradient(to right, rgba(0, 0, 200, 0), rgba(0, 0, 200, 0)), linear-gradient(to right, rgba(0, 100, 200, 0.7), rgba(0, 100, 200, 0.7), rgba(0, 100, 200, 0.8))",
        backgroundSize: "100% 5px, 0 5px",
        backgroundPosition: "100% 100%, 0 100%",
        backgroundRepeat: "no-repeat",
        transition: "background-size 2000ms",
      },
    },
    "& > div": {
      "& > div": {
        padding: 0,
      },
    },
  },
}));

export const DateStyled = styled.span<IProps>(({ isOdd }) => ({
  marginTop: 24,
  fontSize: 12,
  color: "DarkGrey",

  minWidth: 140,
  position: "absolute",
  top: 0,
  left: "50%",
  transform: "translateX(-50%)",
  textAlign: "center",
  textTransform: "uppercase",

  ...(isOdd && {
    top: "unset",
    bottom: 26,
  }),

  span: {
    fontWeight: 700,
    color: "LimeGreen",
  },
}));

export const CurrentDotStyled = styled.div({
  backgroundColor: "black",
  color: "white",
  borderRadius: 4,
  padding: "4px 8px",
  fontSize: 10,
  border: "2px solid white",
  fontWeight: "bold",
  boxShadow: "0 0 0 2px black",
  position: "absolute",
  left: "50%",
  transform: "translateX(-50%)",
  top: -14,
});

export const YearStyled = styled.span<IProps>(
  ({ isOdd, isFirst, isPortfolio }) => ({
    fontSize: 40,
    fontFamily: fontFira,
    fontStyle: "italic",
    color: "lightGrey",
    letterSpacing: 1.2,
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    top: isFirst ? 22 : isPortfolio ? 20 : 36,
    userSelect: "none",

    ...(isOdd && {
      top: "unset",
      bottom: isPortfolio ? 20 : 36,
    }),
    ...(isFirst && {
      color: "black",
    }),
  }),
);

export default TimelineWrapperStyled;
