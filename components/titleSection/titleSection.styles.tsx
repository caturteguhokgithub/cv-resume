import styled from "@emotion/styled";

const baseColor = "#efefef";

export const WithBackground = styled.div({
 background: baseColor,
 paddingTop: 36,
 width: "100%",
});

export const TitleHeading = styled.div({
 display: "flex",
 alignItems: "center",
 flexDirection: "column",
 marginBottom: 36,

 h2: {
  fontSize: 16,
  fontWeight: 700,
  textTransform: "uppercase",

  "& + span": {
   marginTop: 8,
   "&:before, &:after": {
    backgroundColor: "LightGrey",
    content: "''",
    display: "inline-block",
    height: 1,
    position: "relative",
    verticalAlign: "middle",
    width: 40,
    top: -8,
   },
   "&:before": {
    right: 16,
    marginLeft: -40,
   },
   "&:after": {
    left: 16,
    marginRight: -40,
   },
  },
 },
});
