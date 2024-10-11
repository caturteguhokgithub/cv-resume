import styled from "@emotion/styled";
import facepaint from "facepaint";

const breakpoints = [991.98, 767.98];
const mq = facepaint(breakpoints.map((bp) => `@media (max-width: ${bp}px)`));

const baseColor = "#efefef";
// const primaryColor = "#3e7b82";

export const Layout = styled.div({
  margin: 0,
  padding: 0,
  fontFamily: "'Open Sans', sans-serif",

  ".cursor": {
    width: 20,
    height: 20,
    border: "2px solid #fefefe",
    borderRadius: "100%",
    position: "fixed",
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
    transition: "all 150ms ease",
    transitionProperty: "background-color, opacity, transform, mix-blend-mode",
    zIndex: 9999,
    mixBlendMode: "difference",
    backgroundColor: "darkgrey",
  },

  ".cursor--hidden": {
    opacity: 1,
  },

  ".cursor--link-hovered": {
    transform: "translate(-50%, -50%) scale(1.25)",
    backgroundColor: "red",
  },

  ".cursor--clicked": {
    transform: "translate(-50%, -50%) scale(0.9)",
    backgroundColor: "blue",
  },
});

export const SectionOuter = styled.div({
  paddingTop: 52,
  paddingBottom: 0,
  "& > div": {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
});

export const SectionIntro = styled.div(
  mq({
    display: "flex",
    alignItems: "center",
    flexDirection: [undefined, "column-reverse"],
    "& > div": {
      flex: ["0 0 50%", "0 0 100%"],
      maxWidth: ["50%", "100%"],
      minHeight: 360,
      display: "flex",
      alignItems: "center",
      justifyContent: [undefined, "center"],
      width: [undefined, undefined, "100%"],
    },
  })
);

export const Desc = styled.div(
  mq({
    background: baseColor,
    display: "flex",
    justifyContent: "flex-end",
    width: [undefined, "100%"],

    "& > div": {
      width: 480,
      textAlign: "right",
      padding: 48,

      h1: {
        fontSize: 28,
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: 1.2,
        lineHeight: 1,

        "& + p": {
          marginBottom: 24,
          color: "DimGrey",

          "& + h2": {
            fontSize: 28,
            textTransform: "uppercase",
            fontWeight: 200,
            marginBottom: 16,
            lineHeight: 1.2,

            "& + p": {
              color: "DimGrey",
            },
          },
        },
      },
    },
  })
);

export const Logo = styled.div({
  position: "relative",
  "& > div": {
    // backgroundImage: "url(https://i.ibb.co/bQtg6qx/smoke-bg.png)",
    // backgroundImage: "url(https://i.ibb.co/6sxrfm8/smoke.png)",
    backgroundImage:
      "url(https://res.cloudinary.com/caturteguh/image/upload/v1646918973/caturteguhok/smoke_vsiqsg.png)",
    backgroundSize: "180%",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    minHeight: 360,
    width: "100%",
    position: "relative",
    opacity: 0.7,
    "&:after": {
      content: "''",
      width: "100%",
      height: "100%",
      backgroundImage:
        "url(https://res.cloudinary.com/caturteguh/image/upload/v1646918973/caturteguhok/logo-ctok_1_1_1_hlrvul.png)",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      backgroundSize: "24%",
      position: "absolute",
      //  opacity: 0.7,
    },
  },
});

export const SectionAbout = styled.div(
  mq({
    padding: [undefined, undefined, "0 48px"],
    // paddingBottom: 52,
    "& > p": {
      maxWidth: 480,
      textAlign: "center",
      color: "DimGrey",
    },
  })
);

export const SectionEducation = styled.div(
  mq({
    // marginTop: 52,
    padding: [undefined, undefined, "0 48px"],
    "& > div": {
      "& + div": {
        "& > div": {
          paddingBottom: 52,
          "& + div": {
            "& > div": {
              paddingTop: [0, undefined, 36],
              "&:after": {
                top: [0, undefined, 36],
              },
            },
          },
        },
      },
    },
  })
);

export const SectionExperience = styled.div(
  mq({
    marginTop: -52,
    "& > div": {
      "& + div": {
        "& > div": {
          "& > div": {
            paddingTop: [100, undefined, 0],
            paddingBottom: [50, undefined, 0],
            textAlign: [undefined, undefined, "left"],

            "& > div": {
              "& > p": {
                minHeight: 0,
              },
            },

            "& + div": {
              paddingBottom: [undefined, undefined, 50],
              "&:before": {
                top: [undefined, undefined, -104],
                height: [undefined, undefined, "unset"],
              },
              "& > div": {
                "&:after": {
                  top: [undefined, undefined, -54],
                },
              },
            },
          },
        },
      },
    },
  })
);

export const ExpBlock = styled.div(
  mq({
    padding: [undefined, undefined, "0 48px"],
    minWidth: [600, undefined, 0],
  })
);

export const Badge = styled.div({
  background: "LimeGreen",
  borderRadius: 8,
  padding: "4px 8px",
});

export const DeactiveProjectStyled = styled.div(
  mq({
    "& > div": {
      paddingTop: "0 !important",
      paddingBottom: "0 !important",
      "& > div": {
        paddingTop: ["30px !important", undefined, "0 !important"],
        paddingBottom: ["30px !important"],
        "& > div": {
          "&:after": {
            top: 30,
          },
        },
        "& + div": {
          "&:before": {
            top: [undefined, undefined, -30],
            height: [undefined, undefined, "unset"],
          },
          "& > div": {
            "&:after": {
              top: [undefined, undefined, 0],
            },
          },
        },
      },
    },
  })
);

// Bottom limit

export default Layout;
