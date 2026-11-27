import React from "react";
import { NextPage } from "next";
import { Desc, Logo, SectionIntro } from "../index.styles";

const IntroPartial: NextPage = () => {
 return (
  <SectionIntro>
   <Desc>
    <div>
     <h1>Catur Teguh Ok</h1>
     <p>Web Developer/UI Engineer</p>
     <h2>I gained my knowledge in designing by myself</h2>
     <p>
      {/* Experienced Web Developer with a demonstrated history of working in the
      design industry. Skilled in Microsoft Word, Databases, InDesign, Web
      Design, and HTML. Strong engineering professional with a Bachelor's Degree
      focused in Computer Science from Institut Pertanian Bogor (IPB). */}
      Experienced Web Developer with a demonstrated history of working in the
      design industry. Skilled in Reactjs, HTML, SASS, and Web Development.
      Strong engineering professional with a {"Bachelor's Degree"} focused in
      Computer Science from Institut Pertanian Bogor (IPB).
     </p>
    </div>
   </Desc>
   <Logo>
    <div />
   </Logo>
  </SectionIntro>
 );
};

export default IntroPartial;
