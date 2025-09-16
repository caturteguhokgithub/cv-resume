import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import Color from "assets/color";

export const slideAnimate = keyframes({
  "0%": {
    transform: "translateX(-25%)",
  },
  "100%": {
    transform: "translateX(25%)",
  },
});

export const slideAnimateL = keyframes({
  "0%": {
    transform: "translateY(-25%)",
  },
  "100%": {
    transform: "translateY(25%)",
  },
});

export const multiLayerAnimation = keyframes({
  //  "0%": {
  //   transform: "rotate(0deg)",
  //   "-webkit-filter": "blur(0)",
  //  },
  //  "20%": {
  //   transform: "rotate(3deg)",
  //   "-webkit-filter": "blur(0)",
  //  },
  //  "40%": {
  //   transform: "rotate(-2deg)",
  //   "-webkit-filter": "blur(3px)",
  //  },
  //  "60%": {
  //   transform: "rotate(1deg)",
  //   "-webkit-filter": "blur(3px)",
  //  },
  //  "80%": {
  //   transform: "rotate(-1deg)",
  //   "-webkit-filter": "blur(2px)",
  //  },
  //  "100%": {
  //   transform: "rotate(0deg)",
  //   "-webkit-filter": "blur(0)",
  //  },
  "0%": {
    transform: "translateX(0)",
    transformOrigin: "50% 50%",
    textShadow: "none",
  },
  "50%": {
    transform: "translateX(10px)",
    transformOrigin: "50% 50%",
    textShadow: `0 1px 0 ${Color.colorGroup1.darkSlateGrey}, 0 2px 0 ${Color.colorGroup1.darkSlateGrey}, 0 3px 0 ${Color.colorGroup1.darkSlateGrey}, 0 4px 0 ${Color.colorGroup1.darkSlateGrey}`,
  },
  "100%": {
    transform: "translateX(0)",
    transformOrigin: "50% 50%",
    textShadow: "none",
  },
});

export const BackgroundAnimationStyled = styled.div({
  ".bg": {
    animation: `${slideAnimate} 10s ease-in-out infinite alternate`,
    backgroundImage: "linear-gradient(-60deg, #dedede 50%, #f2f2f2 50%)",
    bottom: 0,
    left: "-100%",
    opacity: 0.5,
    position: "fixed",
    right: "-100%",
    top: 0,
    zIndex: -1,
  },

  ".bgL": {
    animation: `${slideAnimateL} 8s ease-in-out infinite alternate`,
    backgroundImage: "linear-gradient(120deg, #f3f3f3 50%, #dedede 50%)",
    bottom: 0,
    left: "-100%",
    opacity: 0.4,
    position: "fixed",
    right: "-100%",
    top: 0,
    zIndex: -1,
  },

  ".bg2": {
    animationDirection: "alternate-reverse",
    animationDuration: "5s",
  },

  ".bg3": {
    animationDuration: "6s",
  },
});

export const OverlayBg = styled.div({
  background: "transparent",
  width: "100%",
  height: "100vh",
  position: "absolute",
  left: 0,
  top: 0,
  zIndex: 0,
});

export const IntroStyled = styled.div({
  height: "100vh",
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",
  "& > ul": {
    listStyle: "none",
    margin: "0 auto",
    marginTop: -80,
    transform: "rotate(30deg)",
    fontFamily: "Arial-Black",
    fontSize: 68,
    fontWeight: 900,
    letterSpacing: "-2px",
    textTransform: "uppercase",
    WebkitFontSmoothing: "antialiased",
    "-webkit-font-kerning": "normal",
    WebkitTextSizeAdjust: "100%",
    left: -60,
    position: "relative",
    li: {
      height: 50,
      overflow: "hidden",
      position: "relative",
      marginLeft: -130,
      p: {
        height: 50,
        lineHeight: "45px",
        padding: "0 10px",
        transition: "all 0.4s ease-in-out",
        transform: "translate3d(0, 0, 0)",
        verticalAlign: "top",
        whiteSpace: "nowrap",
        color: "darkgrey",
        a: {
          color: Color.colorGroup1.blackCoffee,
          transition: "all 500ms ease",
        },
      },
      "&:nth-of-type(odd)": {
        transform: "skew(60deg, -30deg) scaleY(0.66667)",
      },
      "&:nth-of-type(even)": {
        transform: "skew(0deg, -30deg) scaleY(1.33333)",
      },
      "&:nth-of-type(1)": {
        left: 29,
      },
      "&:nth-of-type(2)": {
        left: 58,
      },
      "&:nth-of-type(3)": {
        left: 87,
      },
      "&:nth-of-type(4)": {
        left: 116,
        p: {
          color: Color.colorGroup1.laurelGreen,
        },
      },
      "&:nth-of-type(5)": {
        left: 145,
        p: {
          color: Color.colorGroup1.laurelGreen,
        },
      },
      "&:nth-of-type(6)": {
        left: 174,
        p: {
          "& + p": {
            color: Color.colorGroup1.laurelGreen,
          },
        },
      },
      "&:nth-of-type(7)": {
        left: 203,
        p: {
          color: Color.colorGroup1.laurelGreen,
        },
      },
      "&:last-of-type": {
        top: -60,
        left: 203,
        p: {
          fontSize: 24,
        },
      },
    },
    "&:hover, &.active": {
      p: {
        transform: "translate3d(0, -50px, 0)",
        color: "#bec5ad",
      },
      li: {
        "&:nth-of-type(3)": {
          p: {
            color: "inherit",
            "& + p": {
              color: "#3b5249",
            },
          },
        },
        "&:nth-of-type(4)": {
          p: {
            color: "#3b5249",
            "& + p": {
              color: "#3b5249",
            },
          },
        },
        "&:nth-of-type(5)": {
          p: {
            color: "inherit",
            "& + p": {
              color: "#bec5ad",
            },
          },
        },
        "&:nth-of-type(6)": {
          p: {
            color: "inherit",
            "& + p": {
              color: "#3b5249",
            },
          },
        },
        "&:last-of-type": {
          ".neon": {
            color: Color.greenNeon,
            cursor: "pointer",
            animation: `${multiLayerAnimation} 2s cubic-bezier(0.250, 0.460, 0.450, 0.940) both infinite`,
            "&:hover": {
              opacity: 0.7,
            },
            // "&:before": {
            //  content: '"ENJOY MY RESUME"',
            //  position: "absolute",
            //  color: "transparent",
            //  backgroundImage: `repeating-linear-gradient(45deg, ${Color.colorGroup1.darkSlateGrey} 0, ${Color.colorGroup1.darkSlateGrey} 2px, ${Color.colorGroup1.darkSlateGrey}, 2px, ${Color.colorGroup1.darkSlateGrey} 4px)`,
            //  "-webkit-background-clip": "text",
            //  top: 0,
            //  right: 10,
            //  zIndex: -1,
            //  // animation: `${multiLayerAnimation} 2s ease-in-out infinite alternate`,
            //  animation: `${multiLayerAnimation} 2s cubic-bezier(0.250, 0.460, 0.450, 0.940) both infinite`,
            // },
          },
        },
      },
    },
  },
  "& > span": {
    marginTop: 60,
    marginLeft: 180,
    fontFamily: "Arial-Black",
    // fontFamily: "'Dancing Script', cursive",
    fontSize: 20,
    textTransform: "uppercase",
  },
});

export const Contenedor = styled.div({
  ".page": {
    width: "100%",
    height: "100%",
    margin: 0,
    padding: 0,
    transition: "all .6s cubic-bezier(.5, .2, .2, 1.1)",
    color: "#fff",
    // overflow: "hidden",
    position: "absolute",
  },

  "#p2, #p3, #p4, #p5, #p6": {
    bottom: "200%",
    background: Color.colorGroup1.laurelGreen,
    WebkitBoxShadow:
      "rgba(50, 50, 93, 0.25) 0px 13px 27px -5px, rgba(0, 0, 0, 1) 0px 16px 16px -8px",
  },

  "#p1": {
    left: 0,
    background: Color.colorGroup1.russianGreen,
  },

  "#t2:target #p2, #t3:target #p3, #t4:target #p4, #t5:target #p5, #t6:target #p6":
    {
      transform: "translateY(240%)",
      //  transform: "translate(-50%,230%)",
      transitionDelay: ".4s !important",
      padding: 60,
      margin: 60,
      width: "calc(100% - 120px)",
      height: "calc(100vh - 180px)",
    },

  "#t2:target #p1, #t3:target #p1, #t4:target #p1, #t5:target #p1, #t6:target #p1":
    {
      background: Color.colorGroup1.blackCoffee,
    },

  "#t2:target #p1 .icon, #t3:target #p1 .icon, #t4:target #p1 .icon, #t5:target #p1 .icon, #t6:target #p1 .icon":
    {
      "-webkit-filter": "blur(3px)",
    },

  ".icon": {
    // color: Color.colorGroup1.russianGreen,
    fontSize: 24,
    display: "block",
    fontFamily: "Arial-Black",
  },

  "ul#menu .icon:hover": {},

  ".page .icon .title": {
    lineHeight: 2,
  },

  "#t2, #t3, #t4, #t5, #t6": {
    "&:target": {
      ul: {
        ".icon": {
          transform: "scale(.6)",
          transitionDelay: ".25s",
          "-webkit-filter": "blur(1px)",
        },
      },
    },
  },

  "#t2:target #dos, #t3:target #tres, #t4:target #cuatro, #t5:target #cinco, #t6:target #anom":
    {
      marginTop: -8,
      marginLeft: -30,
      left: -1000,
      position: "relative",
      width: 0,
      overflow: "hidden",
    },

  "ul#menu": {
    position: "fixed",
    zIndex: 1,
    left: "50%",
    margin: "auto",
    padding: 0,
    textAlign: "center",
    transform: "translate(-50%,0)",
    display: "flex",
    transition: "all .5s ease-out !important",
    bottom: "-15%",
    "& > a": {
      transform: "rotate(30deg)",
      "&:hover": {
        color: Color.colorGroup1.liver,
      },
    },
    ".icon": {
      margin: "0 32px",
      transition: "all .5s ease-out !important",
      transform: "skew(0deg, -30deg) scaleY(1.33333)",
    },
    "&.active": {
      bottom: "5%",
      "& > a": {
        transform: "rotate(30deg)",
      },
      ".icon": {
        margin: "0 32px",
        transition: "all .5s ease-out !important",
        transform: "skew(0deg, -30deg) scaleY(1.33333)",
        color: Color.colorGroup1.darkSlateGrey,
        "&:hover": {
          color: Color.greenNeon,
          textShadow: `0 1px 0 ${Color.colorGroup1.darkSlateGrey}, 0 2px 0 ${Color.colorGroup1.darkSlateGrey}, 0 3px 0 ${Color.colorGroup1.darkSlateGrey}, 0 4px 0 ${Color.colorGroup1.darkSlateGrey}`,
        },
      },
    },
    "&.inactive": {
      bottom: "-15%",
    },
  },

  a: {
    textDecoration: "none",
  },

  ".page .icon": {
    transform: "translateY(-360%)",
    transition: "all .5s cubic-bezier(.25, 1, .5, 1.25)",
  },

  ".page#p1 .icon": {
    transform: "translateX(0) !important",
    height: 220,
  },

  "#t2:target .page#p2 .icon, #t3:target .page#p3 .icon, #t4:target .page#p4 .icon, #t5:target .page#p5 .icon, #t6:target .page#p6 .icon":
    {
      transform: "translateX(0)",
      transitionDelay: "1s",
    },
});

export const TitlePage = styled.div({
  margin: "0 32px",
  transition: "all .5s ease-out !important",
  transform: "skew(0deg, -30deg) scaleY(1.33333) rotate(23.33333deg)",
  color: Color.greenNeon,
  marginTop: -100,
  marginLeft: -40,
  textTransform: "uppercase",
  fontSize: 40,
  textShadow: `1px 1px 0 ${Color.colorGroup1.darkSlateGrey}, 2px 2px 0 ${Color.colorGroup1.darkSlateGrey}, 3px 3px 0 ${Color.colorGroup1.darkSlateGrey}, 4px 4px 0 ${Color.colorGroup1.darkSlateGrey}`,
  "&:hover": {
    textShadow: `0 1px 0 ${Color.colorGroup1.darkSlateGrey}, 0 2px 0 ${Color.colorGroup1.darkSlateGrey}, 0 3px 0 ${Color.colorGroup1.darkSlateGrey}, 0 4px 0 ${Color.colorGroup1.darkSlateGrey}`,
  },
});

export const Content = styled.div({
  color: Color.colorGroup1.darkSlateGrey,
  marginTop: 40,
  h1: {
    fontFamily: "Arial-Black",
    strong: {
      color: Color.colorGroup1.russianGreen,
    },
  },
});

export default IntroStyled;
