import styled from "@emotion/styled";
import { fontFira } from "@utils/constants";
import facepaint from "facepaint";
import { keyframes } from "@emotion/react";

const breakpoints = [1279.98, 991.98, 767.98];
const mq = facepaint(breakpoints.map((bp) => `@media (max-width: ${bp}px)`));

interface IProps {
  scrolled?: boolean;
  scrolledAbout?: boolean;
  hovered?: string;
  props?: Record<string, unknown>;
  showAbout?: boolean;
  showHome?: boolean;
  backgroundImage?: string;
  backgroundSize?: string;
  isVisible?: boolean;
}

export const fadeslideUp = keyframes({
  "0%": {
    // opacity: 0,
    transform: "translateY(-100%)",
  },
  "10%": {
    // opacity: 1,
    transform: "translateY(-50%)",
  },
  "20%": {
    // opacity: 1,
    transform: "translateY(-50%)",
  },
  "25%": {
    // opacity: 0,
    transform: "translateY(-60%)",
  },
  "100%": {
    transform: "translateY(100%)",
  },
});

export const scale = keyframes({
  "0%": {
    opacity: 0,
  },
  "100%": {
    opacity: 1,
    transform: "scale(1)",
  },
});

export const fadeIn = keyframes({
  "100%": {
    opacity: 1,
    filter: "blur(0)",
  },
});

export const fadeOut = keyframes({
  "100%": {
    opacity: 1,
    filter: "blur(0)",
  },
  "0%": {
    opacity: 0,
    filter: "blur(4px)",
  },
});

export const WindowScroll = styled.div<IProps>(
  ({ scrolled, showAbout, showHome, scrolledAbout }) => ({
    // position: "relative",
    "&::-webkit-scrollbar": {
      width: 3,
    },
    "&::-webkit-scrollbar-track": {
      "-webkit-box-shadow": "inset 0 0 6px rgba(0, 0, 0, 0.05)",
      borderRadius: 4,
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "rgba(0, 0, 0, 0.1)",
      borderRadius: 4,
    },
    transition: "all 500ms ease-in-out",
    main: {
      //  transition: "all 500ms ease-in-out",
      transition: "background-color 0.75s cubic-bezier(0.8, 0, 0.2, 1) 0s",
      backgroundColor: "transparent",
      ...(scrolled && {
        backgroundColor: "black",
      }),
      //  "&:before": {
      //   content: "''",
      //   backgroundColor: "transparent",
      //   width: "100vw",
      //   height: "100vh",
      //   position: "fixed",
      //   display: "block",
      //   transition: "background-color 0.75s cubic-bezier(0.8, 0, 0.2, 1) 0s",
      //  },
      ...(scrolledAbout && {
        color: "white",
        "&:before": {
          content: "''",
          backgroundColor: "rgba(0,0,0,0.8)",
          width: "100vw",
          height: "100vh",
          position: "fixed",
          display: "block",
          transition: "background-color 0.75s cubic-bezier(0.8, 0, 0.2, 1) 0s",
        },
      }),
    },
  })
);

export const Layout = styled.main<IProps>(
  ({ hovered, showAbout, showHome, scrolled }) => ({
    margin: 0,
    padding: 0,
    transition: "background-color 0.75s cubic-bezier(0.8, 0, 0.2, 1) 0s",
    backgroundColor:
      hovered === "sportama"
        ? "#19376D !important"
        : hovered === "afc"
        ? "#800000 !important"
        : hovered === "arava"
        ? "#525100 !important"
        : hovered === "aresa"
        ? "#B3541E !important"
        : hovered === "gaspol"
        ? "#B3541E !important"
        : hovered === "riswater"
        ? "#19376D !important"
        : hovered === "sivaris"
        ? "#616F39 !important"
        : hovered === "walimatulurs"
        ? "#653937 !important"
        : "transparent",

    // position: "absolute",
    // left: 0,
    // top: 0,
    // width: "100%",

    // transform: showHome
    //  ? "translateX(0)"
    //  : showAbout
    //  ? "translateX(200%)"
    //  : "translateX(-100%)",
    // transition: "transform 500ms ease-in",

    ...(showAbout && {
      transform: "translateX(0)",
    }),
  })
);

export const Container = styled.section<IProps>(({ props }) =>
  mq({
    marginLeft: "auto",
    marginRight: "auto",
    width: [1280, "calc(100% - 80px)"],
    maxWidth: [1280, "calc(100% - 80px)"],
    minWidth: [1280, 0],
    ...props,
  })
);

export const ProjectItemStyled = styled.div<IProps>(
  ({ scrolled, hovered, backgroundImage, backgroundSize }) =>
    mq({
      color: "white",
      backgroundColor: scrolled ? "rgba(255, 255, 255, 0.1)" : "#171717",
      width: "100%",
      height: [400, undefined, undefined, 300],
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      backgroundSize: "100%",
      transition: "background-size 1s",
      boxShadow: "inset 0 0 0 2000px rgba(255, 255, 255, 0.1)",
      position: "relative",
      overflow: "hidden",
      img: {
        width: "100%",
        opacity: 0,
        transform: "scale(1.1)",
        transition: "transform 1s, opacity 1s",
        position: "relative",
        zIndex: 1,
      },
      // Next.js Image component styles
      "& > div": {
        opacity: 0,
        transform: "scale(1.1)",
        transition: "transform 1s, opacity 1s",
        zIndex: 1,
      },
      "&:after": {
        content: "''",
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        transition: "background-color 0.3s ease 0.3s",
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: 2,
      },
      svg: {
        position: "absolute",
        zIndex: 4,
        transform: [undefined, undefined, undefined, "scale(0.8)"],
      },
      "&:hover": {
        backgroundColor:
          hovered === "sportama"
            ? "#1D267D"
            : hovered === "afc"
            ? "#6f0000"
            : hovered === "arava"
            ? "#998100"
            : hovered === "aresa"
            ? "#B3541E"
            : hovered === "gaspol"
            ? "#B3541E"
            : hovered === "riswater"
            ? "#1D267D"
            : hovered === "sivaris"
            ? "#616F39"
            : hovered === "walimatulurs"
            ? "#653937"
            : "black",
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: backgroundSize ? backgroundSize : "105%",
        backgroundPosition: "center",
        img: {
          opacity: 1,
          transform: "scale(1)",
        },
        "&:after": {
          backgroundColor:
            hovered === "sportama"
              ? "rgba(29,38,125,0.6)"
              : hovered === "afc"
              ? "rgba(111,0,0,0.6)"
              : hovered === "arava"
              ? "rgba(153,129,0,0.6)"
              : hovered === "aresa"
              ? "rgba(179,84,30,0.6)"
              : hovered === "gaspol"
              ? "rgba(179,84,30,0.6)"
              : hovered === "riswater"
              ? "rgba(29,38,125,0.6)"
              : hovered === "sivaris"
              ? "rgba(97,111,57,0.6)"
              : hovered === "walimatulurs"
              ? "rgba(101,57,55,0.6)"
              : "rgba(0,0,0,0.5)",
        },
      },
    })
);

export const QuoteWrapperStyled = styled.div<IProps>(({ props }) => ({
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
}));

export const QuoteHeadingStyled = styled.h2<IProps>(
  ({ scrolled, hovered, scrolledAbout }) =>
    mq({
      fontSize: [60, undefined, 36],
      fontFamily: fontFira,
      maxWidth: 900,
      textTransform: "uppercase",
      fontWeight: 900,
      lineHeight: 1.2,
      transition: "color 300ms ease-in",
      color: scrolled || hovered || scrolledAbout ? "white" : "black",
      // animation: `${fadeIn} 1s infinite`,

      // animation: `${scale} 15s forwards cubic-bezier(0.5, 1, 0.89, 1) infinite`,
      // animation: `${fadeIn} 1s ease-in-out 3s forwards`,
      cursor: "pointer",
      span: {
        display: "inline-block",
        opacity: 0,
        filter: "blur(4px)",
        transition: "all 1s ease-in",
        userSelect: "none",

        "&:nth-of-type(1)": {
          animation: `${fadeIn} 0.8s 0.1s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(2)": {
          animation: `${fadeIn} 0.8s 0.2s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(3)": {
          animation: `${fadeIn} 0.8s 0.3s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(4)": {
          animation: `${fadeIn} 0.8s 0.4s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(5)": {
          animation: `${fadeIn} 0.8s 0.5s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(6)": {
          animation: `${fadeIn} 0.8s 0.6s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(7)": {
          animation: `${fadeIn} 0.8s 0.7s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(8)": {
          animation: `${fadeIn} 0.8s 0.8s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(9)": {
          animation: `${fadeIn} 0.8s 0.9s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(10)": {
          animation: `${fadeIn} 0.8s 1s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(11)": {
          animation: `${fadeIn} 0.8s 1.1s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(12)": {
          animation: `${fadeIn} 0.8s 1.2s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(13)": {
          animation: `${fadeIn} 0.8s 1.3s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(14)": {
          animation: `${fadeIn} 0.8s 1.4s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(15)": {
          animation: `${fadeIn} 0.8s 1.5s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(16)": {
          animation: `${fadeIn} 0.8s 1.6s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(17)": {
          animation: `${fadeIn} 0.8s 1.7s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(18)": {
          animation: `${fadeIn} 0.8s 1.8s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(19)": {
          animation: `${fadeIn} 0.8s 1.9s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
        "&:nth-of-type(20)": {
          animation: `${fadeIn} 0.8s 2s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
        },
      },
      // "&#q1": {
      //   animationDelay: "-9s",
      // },
      // "&#q2": {
      //   animationDelay: "-6s",
      // },
      // "&:hover": {
      //   span: {
      //     display: "inline-block",
      //     opacity: 1,
      //     filter: "blur(0)",

      //     "&:nth-of-type(18)": {
      //       animation: `${fadeOut} 0.8s 0.1s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //       filter: "blur(4px)",
      //       opacity: 0,
      //     },
      //     "&:nth-of-type(17)": {
      //       animation: `${fadeOut} 0.8s 0.2s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //       filter: "blur(4px)",
      //       opacity: 0,
      //     },
      //     "&:nth-of-type(16)": {
      //       animation: `${fadeOut} 0.8s 0.3s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(15)": {
      //       animation: `${fadeOut} 0.8s 0.4s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(14)": {
      //       animation: `${fadeOut} 0.8s 0.5s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(13)": {
      //       animation: `${fadeOut} 0.8s 0.6s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(12)": {
      //       animation: `${fadeOut} 0.8s 0.7s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(11)": {
      //       animation: `${fadeOut} 0.8s 0.8s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(10)": {
      //       animation: `${fadeOut} 0.8s 0.9s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(9)": {
      //       animation: `${fadeOut} 0.8s 1s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(8)": {
      //       animation: `${fadeOut} 0.8s 1.1s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(7)": {
      //       animation: `${fadeOut} 0.8s 1.2s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(6)": {
      //       animation: `${fadeOut} 0.8s 1.3s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(5)": {
      //       animation: `${fadeOut} 0.8s 1.4s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(4)": {
      //       animation: `${fadeOut} 0.8s 1.5s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(3)": {
      //       animation: `${fadeOut} 0.8s 1.6s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(2)": {
      //       animation: `${fadeOut} 0.8s 1.7s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //     "&:nth-of-type(1)": {
      //       animation: `${fadeOut} 0.8s 1.8s forwards cubic-bezier(0.11, 0, 0.5, 0)`,
      //     },
      //   },
      // },
    })
);

export const ContentWrapperStyled = styled.div<IProps>(
  ({ hovered, showAbout }) => ({
    margin: 0,
    padding: 0,
    ...(showAbout && {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
    }),
  })
);

export const WrapperStyled = styled.div<IProps>(({ hovered }) =>
  mq({
    position: "relative",
    top: "-60px",
    display: "grid",
    gridTemplateColumns: [
      "repeat(auto-fit, minmax(400px, 1fr))",
      undefined,
      undefined,
      "1fr",
    ],
    // gridTemplateColumns: "repeat(3,1fr)",
    gap: 40,
    visibility: "hidden",
    transition: "visibility 500ms ease-in",
    "&:hover": {
      "& > *": {
        opacity: 0.4,
      },
    },
    "& > *": {
      transition:
        "opacity 500ms linear 500ms, transform 500ms ease-in-out 500ms",
      visibility: "visible",
      "&:hover": {
        opacity: 1,
        transitionDelay: "0ms, 0ms",
      },
    },
  })
);

export const DescribeWrapperStyled = styled.div(
  mq({
    padding: "48px 0",
    display: "grid",
    // gridTemplateColumns: "repeat(auto-fit, minmax(3fr 1.7fr))",
    gridTemplateColumns: ["3fr 1.7fr", "repeat(auto-fit, minmax(100%, 1fr))"],
    gap: "160px",
    position: "relative",
    zIndex: 2,
  })
);

export const DescStyled = styled.div(
  mq({
    fontSize: [20, undefined, undefined, 16],
    fontFamily: fontFira,
    fontWeight: 300,
    letterSpacing: 1.3,
    lineHeight: 1.8,
    p: {
      "& + p": {
        marginTop: [48, undefined, undefined, 32],
      },
    },
  })
);

export const SectionRightStyled = styled.div({
  position: "relative",
  zIndex: 2,
});

export const PhotoStyled = styled.div({
  position: "fixed",
  bottom: "-26vh",
  right: "-40vw",
  zIndex: -1,
  ".contactColor": {
    filter: "grayscale(0)",
    transition: "filter 1s ease-in",
    "&.contact": {
      filter: "grayscale(100%)",
      transition: "filter 1s ease-in",
    },
  },
});

export const MorePortfolioButton = styled.div<IProps>(({ scrolled }) => ({
  padding: "0 0 80px 0",
  margin: "0 auto",
  cursor: "pointer",
  textAlign: "center",
  color: scrolled ? "white" : "black",

  ".btn-flip": {
    opacity: 1,
    outline: 0,
    color: "#fff",
    lineHeight: "40px",
    position: "relative",
    textAlign: "center",
    letterSpacing: "1px",
    display: "inline-block",
    textDecoration: "none",
    textTransform: "uppercase",
    // Ensure minimum touch target size of 44x44px
    minHeight: "44px",
    minWidth: "44px",
    padding: "12px 16px",
  },
  ".btn-flip:hover:after": {
    opacity: 1,
    transform: "translateY(0) rotateX(0)",
  },
  ".btn-flip:hover:before": {
    opacity: 0,
    transform: "translateY(50%) rotateX(90deg)",
  },
  ".btn-flip:before": {
    fontSize: 50,
    top: 0,
    left: 0,
    opacity: 1,
    color: "#adadaf",
    display: "block",
    padding: "0 30px",
    lineHeight: "40px",
    transition: "0.5s",
    position: "relative",
    content: "attr(data-front)",
    transform: "translateY(0) rotateX(0)",
  },
  ".btn-flip:after": {
    top: 0,
    left: 0,
    opacity: 0,
    width: "100%",
    color: "#FFFFFF",
    display: "block",
    transition: "0.5s",
    position: "absolute",
    content: "attr(data-back)",
    transform: "translateY(-50%) rotateX(90deg)",
  },
}));

export const MaximizeStyled = styled.div<IProps>(({ isVisible }) => ({
  visibility: isVisible ? "visible" : "hidden",
  position: "absolute",
  bottom: 48,
  right: 48,
  zIndex: 3,
  opacity: isVisible ? 1 : 0,
  transition: isVisible ? "opacity 0.5s ease-in" : "opacity 0.5s ease-in",
  // Ensure minimum touch target size for the link inside
  minHeight: "44px",
  minWidth: "44px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  ".follow-img": {
    opacity: isVisible ? 1 : 0,
    width: "100%",
    height: "auto",
    maxWidth: 400,
    boxSizing: "border-box",
    transition: "ease .2s",
    position: "absolute",
    transform: "translate(-50%, -50%)",
    zIndex: 4,
    objectFit: "cover",
  },
}));

export default WindowScroll;
