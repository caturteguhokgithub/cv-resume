import React from "react";
import { NextPage } from "next";
import { SectionAbout, SectionOuter } from "../index.styles";
import TitleSection from "components/titleSection";

const ResumePartial: NextPage = () => {
 return (
  <SectionOuter>
   <SectionAbout>
    <TitleSection title="Resume" iconName="person" />
    <p>
     {/* I was born on October 16<sup>th</sup>, 1986 in Bekasi and I am Moslem.  */}
     I began to develop website since 2010, and at the same time I gained my
     knowledge in designing by myself. I am able to operate designing software
     and tweak the computer’s software and hardware if needed.
    </p>
   </SectionAbout>
  </SectionOuter>
 );
};

export default ResumePartial;
