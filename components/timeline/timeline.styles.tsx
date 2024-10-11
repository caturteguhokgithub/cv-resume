import styled from "@emotion/styled";
import facepaint from "facepaint";

const breakpoints = [991.98, 767.98];
const mq = facepaint(breakpoints.map((bp) => `@media (max-width: ${bp}px)`));

const baseColor = "#efefef";
interface IProps {
 mobile?: boolean;
 desktop?: boolean;
 right?: boolean;
 education?: boolean;
}

export const TimelineWrapper = styled.div<IProps>(({ right }) =>
 mq({
  maxWidth: [800, undefined, "100%"],
  display: "flex",
  flexDirection: ["row", undefined, "column"],
  "& > div": {
   maxWidth: ["50%", undefined, "100%"],
   flex: ["0 0 50%", undefined, "0 0 100%"],
   "& > div": {
    display: "flex",
    flexDirection: "column",
    "& > strong": {
     lineHeight: 1.3,
    },

    "& > code": {
     lineHeight: 1,
     color: "DimGrey",
     display: "flex",
     alignItems: "center",
     justifyContent: right ? "flex-start" : "flex-end",
     marginTop: 8,

     "& > span": {
      position: "relative",
      top: 2,
      lineHeight: 1,
      display: "inline-block",
      marginRight: 8,
      "& + span": {
       background: "LightGreen",
       borderRadius: 8,
       padding: "4px 8px",
       display: "inline-block",
       color: "DarkGreen",
       paddingTop: 2,
       marginLeft: 8,
       marginRight: 0,
      },
     },
    },
    "& > p": {
     marginTop: 16,
     color: "DimGrey",
     display: "inline-block",
     minHeight: [70, undefined, 0],

     "& + p": {
      marginTop: 16,
      color: "DimGrey",
      minHeight: 0,

      span: {
       position: "relative",
       top: 1,
       lineHeight: 1,
       display: "inline-block",
       marginRight: 4,
      },
      "& > a": {
       fontWeight: 500,
       color: "darkblue",
       background:
        "linear-gradient(to right, rgba(0, 0, 200, 0), rgba(0, 0, 200, 0)), linear-gradient(to right, rgba(255, 0, 0, 1), rgba(255, 0, 180, 1), rgba(0, 100, 200, 1))",
       backgroundSize: "100% 0.1em, 0 0.1em",
       backgroundPosition: "100% 100%, 0 100%",
       backgroundRepeat: "no-repeat",
       transition: "background-size 400ms",

       "&:hover, &:focus": {
        backgroundSize: "0 0.1em, 100% 0.1em",
       },
      },

      "& + p": {
       minHeight: 0,
      },
     },
    },
   },
  },
 })
);
export const TimelineLeft = styled.div<IProps>(({ education }) =>
 mq({
  paddingRight: 36,
  paddingTop: education ? 0 : 36,
  textAlign: "right",
 })
);

export const TimelineRight = styled.div<IProps>(({ education }) =>
 mq({
  position: "relative",
  "&:before": {
   background: "LightGrey",
   bottom: 0,
   content: "''",
   left: 0,
   position: "absolute",
   top: 0,
   width: 1,
   height: "100%",
  },
  "& > div": {
   paddingLeft: 36,
   paddingTop: 0,

   "& > code": {
    justifyContent: education ? "flex-start !important" : "flex-end",
   },

   "&:after": {
    background: "LimeGreen",
    border: "3px solid #ffffff",
    borderRadius: "50%",
    content: "''",
    width: 16,
    height: 16,
    top: [100, undefined, 0],
    left: -7,
    position: "absolute",
    textAlign: "center",
   },
  },
 })
);

export const ExpYear = styled.div(
 mq({
  fontSize: 60,
  lineHeight: ["10px", undefined, 1],
  color: "DimGray",
  fontStyle: "italic",
  letterSpacing: [-10, undefined, 0.5],
  marginLeft: [undefined, undefined, 36],
  padding: [undefined, undefined, "24px 0 16px 0"],
 })
);

export const DeactiveProjectStyled = styled.div({
 "& > div": {
  paddingTop: "0 !important",
  paddingBottom: "0 !important",
  "& > div": {
   paddingTop: "30px !important",
   paddingBottom: "30px !important",
   "& > div": {
    "&:after": {
     top: 30,
    },
   },
  },
 },
});
