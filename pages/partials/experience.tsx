import React from "react";
import { useWindowSize } from "@utils/useWindowSize";
import { NextPage } from "next";
import { ExpBlock, SectionExperience, SectionOuter } from "../index.styles";
import Timeline from "components/timeline";
import TitleSection from "components/titleSection";

const ExperiencePartial: NextPage = () => {
 const size = useWindowSize();

 return (
  <SectionOuter>
   <SectionExperience>
    <TitleSection withBg title="Experience" iconName="cube-add" />
    <ExpBlock>
     {/* Bhinneka.com */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="UI/UX Engineer - PT Bhinneka Mentaridimensi (bhinneka.com)"
      year="2019"
      dateFrom="Jan 2019"
      currentTo
      desc="Make the application (including: website & mobile apps) to be well, eye-catching look, and according to the place."
      location="Gunung Sahari, DKI Jakarta - Indonesia"
     />
     {/* Aerofood */}
     <Timeline
      right
      title="UI/UX Designer – PT Aerofood ACS"
      year="2017"
      dateFrom="Nov 2017"
      dateTo="Jan 2019"
      desc="Make the application (including: website & mobile apps) to be well, eye-catching look, and according to the place."
      location="Tebet, DKI Jakarta - Indonesia"
     />
     {/* Biogreen */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="Web Developer – PT Bio Organik Nusantara"
      year="2015"
      dateFrom="Aug 2015"
      dateTo="Nov 2017"
      desc="Make a responsive (desktop & mobile version) website for company, Make responsive web replica (introduction and payment page), Update the website daily, Make all page web member area."
      location="Cikini, DKI Jakarta - Indonesia"
     />
     {/* Trans Global Solution */}
     <Timeline
      right
      title="Front End Developer – PT Trans Global Solution"
      year="2015"
      dateFrom="Apr 2015"
      dateTo="Jul 2015"
      desc="Make layout and control application Android based using Android studio."
      location="Slipi, DKI Jakarta - Indonesia"
     />
     {/* ICCTF */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="Reporting – ICCTF Project (Project Base)"
      year="2013"
      dateFrom="Jul 2013"
      dateTo="Dec 2014"
      desc="Design and layout the website, Edit format and report layout, Make booklet project, Design report cover."
      location="Bogor, Jawa Barat - Indonesia"
     />
     {/* Nusa Consultant */}
     <Timeline
      right
      title="Editing & Layouting – PT Nusa Consultants (Project Base)"
      year="2010"
      dateFrom="Jul 2010"
      dateTo="Jul 2011"
      desc="Edit format and report layout, Design report cover."
      location="Bogor, Jawa Barat - Indonesia"
     />
     {/* Project Resource Services */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="Editing & Layouting – Project Resources Services (Project Base)"
      year="2010"
      dateFrom="Feb 2010"
      dateTo="Jul 2010"
      desc="Edit format and report layout, Design report cover."
      location="Tanjung Barat, DKI Jakarta - Indonesia"
     />
     {/* Rasicipta Consultama */}
     <Timeline
      right
      title="Data Processing Supervisor – PT Rasicipta Consultama (Project Base)"
      year="2009"
      dateFrom="Jul 2009"
      dateTo="Jan 2010"
      desc="Build and set the LAN, Install and handle troubleshooting problem in Windows Server 2000, Modify data in SQL Server 2000, Responsible for weekly database back up, Help out the document control, Handle the error problem in Input Data Application, Design CD Cover and GIS Application (Geographic Information System)."
      location="Tebet, DKI Jakarta - Indonesia"
     />
     {/* NOK */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="Senior Clerk – PT. NOK Indonesia"
      year="2008"
      dateFrom="Jul 2008"
      dateTo="Oct 2008"
      desc="Responsible for the problems of user's IT tools (hardware and software). Prepare the PC and install applications needed by user. Input and update data of tools, IT inventories, and labels on hardware. Responsible for weekly checking on computer's functions and performance."
      location="Cibitung MM2100, Jawa Barat - Indonesia"
     />
     {/* Surya Motor */}
     <Timeline
      right
      title="Assistant Chief Claims – CV Surya Motor"
      year="2006"
      dateFrom="Jun 2006"
      dateTo="Jul 2008"
      desc="Check and record the flow of the goods in warehouse, Responsible for data modification process (input and replace data) both online and offline, Serve the customer, Check and handle error problems occur in PC, Printer, and Scanner."
      location="Jatibening, Jawa Barat - Indonesia"
     />
    </ExpBlock>
   </SectionExperience>
  </SectionOuter>
 );
};

export default ExperiencePartial;
