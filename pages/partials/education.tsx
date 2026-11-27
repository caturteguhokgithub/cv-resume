import React from "react";
import { useWindowSize } from "@utils/useWindowSize";
import { NextPage } from "next";
import { SectionEducation, SectionOuter } from "../index.styles";
import { Icon } from "@blueprintjs/core";
import TitleSection from "components/titleSection";
import {
 TimelineLeft,
 TimelineRight,
 TimelineWrapper,
} from "components/timeline/timeline.styles";

const EducationPartial: NextPage = () => {
 const size = useWindowSize();

 const educationLeft = (
  <div>
   <strong>Akademi Bina Insani</strong>
   <code>
    <Icon icon="calendar" iconSize={12} color="DimGrey" />
    2004 – 2007
   </code>
   <p>
    {"Associate's Degree"}, <em>Field of Study</em>{" "}
    <strong>
     Computer/Information Technology Administration and Management
    </strong>
    , Grade-B
   </p>
   <p>
    <Icon icon="map-marker" iconSize={12} color="DimGrey" />
    Bekasi, Jawa Barat - Indonesia
   </p>
   <p>
    <a
     href="https://binainsani.ac.id/program/manajemen-informatika-diploma-3/"
     target="_blank"
    >
     <Icon icon="link" iconSize={12} color="darkblue" />
     Go to university website
    </a>
   </p>
  </div>
 );

 const educationRight = (
  <div>
   <strong>Institut Pertanian Bogor (IPB)</strong>
   <code>
    <Icon icon="calendar" iconSize={12} color="DimGrey" />
    2011 – 2015
   </code>
   <p>
    {"Bachelor's Degree"}, <em>Field of Study</em> <strong>Computer Science</strong>
    , Grade-A
   </p>
   <p>
    <Icon icon="map-marker" iconSize={12} color="DimGrey" />
    Bogor, Jawa Barat - Indonesia
   </p>
   <p>
    <a href="https://cs.ipb.ac.id/" target="_blank">
     <Icon icon="link" iconSize={12} color="darkblue" />
     Go to university website
    </a>
   </p>
  </div>
 );

 return (
  <SectionOuter>
   <SectionEducation>
    <TitleSection title="Education" iconName="book" />
    <TimelineWrapper>
     {size.width < 767.98 ? (
      <>
       <TimelineRight education>{educationRight}</TimelineRight>
       <TimelineRight education>{educationLeft}</TimelineRight>
      </>
     ) : (
      <>
       <TimelineLeft education>{educationLeft}</TimelineLeft>
       <TimelineRight education>{educationRight}</TimelineRight>
      </>
     )}
    </TimelineWrapper>
   </SectionEducation>
  </SectionOuter>
 );
};

export default EducationPartial;
