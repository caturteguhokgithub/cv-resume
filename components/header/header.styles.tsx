import styled from "@emotion/styled";
import { fontFira, fontOswald, fontRuso } from "@utils/constants";
import { keyframes } from "@emotion/react";
import facepaint from "facepaint";

const breakpoints = [991.98, 767.98];
const mq = facepaint(breakpoints.map((bp) => `@media (maxWidth: ${bp}px)`));

interface IProps {
  scrolled?: boolean;
  hovered?: string;
  logoHover?: boolean;
  showAbout?: boolean;
}

export const strokeAnimation = keyframes({
  "0%": {
    fill: "rgba(72,138,20,0)",
    stroke: "rgba(54,95,160,1)",
    strokeDashoffset: "25%",
    strokeWsharray: "0 50%",
    strokeWidth: 2,
  },

  "70%": {
    fill: "rgba(72,138,20,0)",
    stroke: "rgba(54,95,160,1)",
  },

  "80%": {
    fill: "rgba(72,138,20,0)",
    stroke: "rgba(54,95,160,1)",
    strokeWidth: 3,
  },

  "100%": {
    fill: "rgba(72,138,20,0)",
    stroke: "rgba(54,95,160,1)",
    strokeDashoffset: "-25%",
    strokeWsharray: "50% 0",
    strokeWidth: 0,
  },
});

export const dashAnimation = keyframes({
  "0%, 50%": {
    strokeDashoffset: "100%",
  },

  to: {
    strokeDashoffset: 0,
  },
});

export const LogoTextAnimation = styled.div<IProps>(({ scrolled }) => ({
  p: {
    "&:before": {
      borderBottom: `solid 2px ${scrolled ? "white" : "black"}`,
    },
    span: {
      "&:first-of-type:before, &:last-child:before": {
        color: scrolled ? "white" : "black",
      },
    },
  },
}));

export const TextAnimation = styled.div<IProps>(({ logoHover }) => ({
  section: {
    boxSizing: "border-box",
    position: "relative",
    "& > div": {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",

      p: {
        transition: "all ease-out 0.5s",
        color: "transparent",
        fontSize: "1rem",
        marginLeft: "16px",
        overflow: "hidden",
        display: "block",
        position: "relative",
        lineHeight: 1,
        "&:before": {
          content: "''",
          width: "50%",
          position: "absolute",
          left: "-50%",
          top: "10px",
          transition: "transform 0.5s cubic-bezier(1, -0.04, 0, 1.16)",
        },

        span: {
          display: "block",
          position: "absolute",
          height: "50%",
          width: "100%",
          overflow: "hidden",

          "&:first-of-type:before, &:last-child:before": {
            content: "attr(data-text)",
            display: "block",
            transition: "ease-out all 0.3s -0.1s",
          },

          "&:first-of-type": {
            top: 0,
          },

          "&:last-child": {
            bottom: 0,
          },

          "&:first-of-type:before": {
            transform: "translateY(10px)",
          },

          "&:last-child:before": {
            transform: "translateY(-22px)",
          },
        },
      },

      svg: {
        cursor: "pointer",
        ...(logoHover && {
          //  "&:hover": {
          "~ p": {
            transition: "all ease-out 0s",
            textShadow: "none",
          },

          "~ p:before": {
            transform: "translateX(15rem)",
          },

          "~ p span:first-of-type:before, ~ p span:last-child:before": {
            transition: "ease-out all 0.3s",
            transitionDelay: "0.3s",
          },

          "~ p span:first-of-type:before": {
            transform: "translateY(0)",
          },

          "~ p span:last-child:before": {
            transform: "translateY(-8px)",
          },
          //  },
        }),
      },
    },
  },
}));

// export const TextAnimation = styled.div`
//  section {
//   box-sizing: border-box;
//   position: relative;

//   > div {
//    display: flex;
//    flex-direction: row;
//    align-items: center;
//    justify-content: center;
//    position: relative;

//    p {
//     transition: all ease-out 0.5s;
//     color: transparent;
//     font-size: 1rem;
//     margin-left: 16px;
//     overflow: hidden;
//     display: block;
//     position: relative;
//     line-height: 1;
//    }

//    p:before {
//     content: "";
//     width: 50%;
//     position: absolute;
//     left: -50%;
//     top: 10px;
//     transition: transform 0.5s cubic-bezier(1, -0.04, 0, 1.16);
//    }

//    p span {
//     display: block;
//     position: absolute;
//     height: 50%;
//     width: 100%;
//     overflow: hidden;
//    }

//    p span:first-of-type:before,
//    p span:last-child:before {
//     content: attr(data-text);
//     display: block;
//     transition: ease-out all 0.3s -0.1s;
//    }

//    p span:first-of-type {
//     top: 0;
//    }

//    p span:last-child {
//     bottom: 0;
//    }

//    p span:first-of-type:before {
//     transform: translateY(10px);
//    }

//    p span:last-child:before {
//     transform: translateY(-22px);
//    }

//    svg {
//     cursor: pointer;
//     &:hover {
//      ~ p {
//       transition: all ease-out 0s;
//       text-shadow: none;
//      }

//      ~ p:before {
//       transform: translateX(15rem);
//      }

//      ~ p span:first-of-type:before,
//      ~ p span:last-child:before {
//       transition: ease-out all 0.3s;
//       transition-delay: 0.3s;
//      }

//      ~ p span:first-of-type:before {
//       transform: translateY(0);
//      }

//      ~ p span:last-child:before {
//       transform: translateY(-8px);
//      }
//     }
//    }
//   }
//  }
// `;

export const HeaderLinkStyled = styled.div<IProps>(
  ({ scrolled, hovered, showAbout }) =>
    mq({
      fontWeight: 400,
      fontSize: 12,
      letterSpacing: "7px",
      color: scrolled || hovered ? "white" : "black",
      textTransform: "uppercase",
      cursor: "pointer",
      lineHeight: "1",
      // Ensure minimum touch target size of 44x44px
      minHeight: "44px",
      minWidth: "44px",
      padding: "12px 16px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",

      background: scrolled
        ? "linear-gradient(to right, rgba(0, 0, 200, 0), rgba(0, 0, 200, 0)), linear-gradient(to right, rgba(255, 166, 0, 0.8), rgba(255, 166, 0, 0.8), rgba(255, 166, 0, 1))"
        : "linear-gradient(to right, rgba(0, 0, 200, 0), rgba(0, 0, 200, 0)), linear-gradient(to right, rgba(255, 166, 0, 0.3), rgba(255, 166, 0, 0.3), rgba(255, 166, 0, 0.4))",
      backgroundSize: "100% 5px, 0 5px",
      backgroundPosition: "100% 100%, 0 100%",
      backgroundRepeat: "no-repeat",
      transition: "background-size 400ms",

      a: {
        color: "white",
        textDecoration: "none",
      },

      ...(showAbout && {
        marginTop: [48, undefined, 32],
        fontWeight: 900,
        fontSize: 14,
        fontFamily: fontFira,
        color: "white",
        display: "inline-block",
        background:
          "linear-gradient(to right, rgba(0, 0, 200, 0), rgba(0, 0, 200, 0)), linear-gradient(to right, rgba(255, 166, 0, 0.7), rgba(255, 166, 0, 0.7), rgba(255, 166, 0, 0.8))",
      }),

      "&:hover, &:focus": {
        backgroundSize: "0 5px, 100% 5px",
      },
    })
);

export const HeaderWrapperStyled = styled.div({
  padding: 24,
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  zIndex: 999,
});

export const FlexCenterStyled = styled.div({
  display: "inline-flex",
  alignItems: "center",
});
