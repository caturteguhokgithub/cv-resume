import React from "react";

export const FadeInSection = (props: any) => {
  const [isVisible, setVisible] = React.useState(false);
  const { className } = props;

  const domRef: any = React.useRef<null>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => setVisible(entry.isIntersecting));
    });
    observer.observe(domRef.current);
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
