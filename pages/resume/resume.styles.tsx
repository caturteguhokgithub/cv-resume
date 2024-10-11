import styled from "@emotion/styled";
import facepaint from "facepaint";

const breakpoints = [991.98, 767.98];
const mq = facepaint(breakpoints.map((bp) => `@media (max-width: ${bp}px)`));

interface IProps {
  scrolled?: boolean;
}

export const Layout = styled.div({
  margin: 0,
  padding: 0,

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

export const HeaderStyled = styled.div<IProps>(({ scrolled }) => ({
  padding: 32,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  div: {
    transition: "all 1000ms",
    color: scrolled ? "white" : "black",
    cursor: "pointer",
  },
}));

export const ContentStyled = styled.div({
  paddingTop: 100,
  height: 3000,
  display: "block",
});

export const WindowScroll = styled.div<IProps>(({ scrolled }) => ({
  "& > div": {
    transition: "all 500ms",
    backgroundColor: scrolled ? "black" : "white",
  },
}));

export default Layout;
