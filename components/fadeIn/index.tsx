import React from "react";

export const FadeInSection = (props: { children?: React.ReactNode; className?: string }) => {
  const [isVisible, setVisible] = React.useState(false);
  const { className } = props;

  const domRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => setVisible(entry.isIntersecting));
    });
    if (domRef.current) {
      observer.observe(domRef.current);
    }
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className={`fade-in-section ${className ? className : ""} ${
        isVisible ? "is-visible" : ""
      }`}
      ref={domRef}
    >
      {props.children}
    </div>
  );
};

export default FadeInSection;
