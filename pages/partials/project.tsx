import React from "react";
import { useWindowSize } from "@utils/useWindowSize";
import { NextPage } from "next";
import {
 DeactiveProjectStyled,
 ExpBlock,
 SectionExperience,
 SectionOuter,
} from "../index.styles";
import Timeline from "components/timeline";
import TitleSection from "components/titleSection";

const ProjectPartial: NextPage = () => {
 const size = useWindowSize();

 return (
  <SectionOuter>
   <SectionExperience>
    <TitleSection withBg title="Project" iconName="cube-add" />
    <ExpBlock>
     {/* Arava */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="AFC Official Website"
      year="2022"
      dateFrom="May 2022"
      currentTo
      desc="Responsive website based on HTML"
      link="https://afc-lifescience.com"
     />
     {/* AFC */}
     <Timeline
      right
      title="Arava Kinami Mandiri Website"
      year="2021"
      dateFrom="Sep 2021"
      currentTo
      desc="Website based on nextjs"
      link="https://aravamandiri.com"
     />
     {/* Aresa */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="Aresa Prima"
      year="2021"
      dateFrom="Aug 2021"
      currentTo
      desc="Wordpress base website"
      link="https://aresaprima.com"
     />
     {/* Riswater */}
     <Timeline
      right
      title="RIS Water"
      year="2021"
      dateFrom="Jul 2021"
      currentTo
      desc="Wordpress base website"
      link="https://riswater.com"
     />
     {/* Sivaris */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="Sistem Inventaris KLHK"
      year="2021"
      dateFrom="Jun 2021"
      dateTo="Dec 2021"
      desc="Responsive website based on nextjs"
      link="https://sivaris.vercel.app"
     />
     {/* Luminoum */}
     <Timeline
      right
      title="Luminoum"
      year="2021"
      dateFrom="Jun 2021"
      currentTo
      desc="Responsive website based on nextjs"
      link="https://luminoum.vercel.app/"
     />
     {/* Transporter */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="Transporter"
      year="2021"
      dateFrom="Mar 2021"
      currentTo
      desc="Responsive website based on nextjs"
      link="https://transporter.vercel.app"
     />
     {/* Coir Indonesia */}
     <Timeline
      right
      title="Coir Indonesia"
      year="2021"
      dateFrom="Mar 2021"
      currentTo
      desc="Wordpress base website"
      link="https://coirindonesia.com"
     />
     {/* Indonesia Water Association (IdWA) */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="Indonesia Water Association (IdWA)"
      year="2021"
      dateFrom="Jan 2021"
      currentTo
      desc="Wordpress base website"
      link="https://idwa.or.id/"
     />
     {/* Indonesia Water Association (IdWA) */}
     <Timeline
      right
      title="Arus Tirta Niagatama"
      year="2019"
      dateFrom="Nov 2019"
      currentTo
      desc="Wordpress base website"
      link="https://arus.co.id/"
     />
     {/* MyCarrier (Telkom Indonesia) */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="MyCarrier (Telkom Indonesia)"
      year="2019"
      dateFrom="Jan 2019"
      dateTo="Sep 2019"
      desc="Responsive website based on nextjs"
      link="https://mycarrier.telkom.co.id/"
     />
     {/* Aerofood Learning */}
     <Timeline
      right
      title="Aerofood Learning Website"
      year="2018"
      dateFrom="Sep 2018"
      dateTo="Dec 2018"
      desc="Laravel website base"
      link="https://learning.aerofood.co.id/"
     />
     {/* Aerofood Career */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="Aerofood Career Website"
      year="2018"
      dateFrom="Mar 2018"
      dateTo="Dec 2018"
      desc="Laravel website base"
      link="https://career.aerofood.co.id/"
     />
     {/* Aerofood */}
     <Timeline
      right
      title="Aerofood Official Website"
      year="2018"
      dateFrom="Jan 2018"
      dateTo="Dec 2018"
      desc="Wordpress base website"
      link="http://aerowisatafood.com/en/home/"
     />
     {/* PT Bio Organik Nusantara */}
     <Timeline
      left={size.width < 767.98 ? false : true}
      right={size.width < 767.98 ? true : false}
      title="PT Bio Organik Nusantara"
      year="2015"
      dateFrom="Aug 2015"
      dateTo="Nov 2017"
      desc="Biogreen Science, Responsive Website Sub-website contents: - Live search with highlight, - Web replica & payment method page template"
      link="https://www.biogreenscience.com/index.php"
     />
     {/* Deactive Project */}
     <DeactiveProjectStyled>
      <Timeline
       right
       deactiveProject
       title={
        <>
         Wedding Website
         <br />
         Tiara & Nico
        </>
       }
       dateFrom="2017"
      />
      <Timeline
       left={size.width < 767.98 ? false : true}
       right={size.width < 767.98 ? true : false}
       deactiveProject
       title={
        <>
         Official Website
         <br />
         Kementerian PUPR
        </>
       }
       dateFrom="2017"
      />
      <Timeline
       right
       deactiveProject
       title={
        <>
         Convection Clothing Website
         <br />
         CV. 913 Production
        </>
       }
       dateFrom="2017"
      />
      <Timeline
       left={size.width < 767.98 ? false : true}
       right={size.width < 767.98 ? true : false}
       deactiveProject
       title={
        <>
         Report Layout & Design
         <br />
         Kementerian PUPR
        </>
       }
       dateFrom="2016"
      />
      <Timeline
       right
       deactiveProject
       title={
        <>
         Profile Website
         <br />
         Dian Sophia
        </>
       }
       dateFrom="2016"
      />
      <Timeline
       left={size.width < 767.98 ? false : true}
       right={size.width < 767.98 ? true : false}
       deactiveProject
       title={
        <>
         Brochure Design
         <br />
         PT. Bina Hijau Lestari
        </>
       }
       dateFrom="2015"
      />
      <Timeline
       right
       deactiveProject
       title={
        <>
         Company Website
         <br />
         PT. Bina Hijau Lestari
        </>
       }
       dateFrom="2015"
      />
      <Timeline
       left={size.width < 767.98 ? false : true}
       right={size.width < 767.98 ? true : false}
       deactiveProject
       title={
        <>
         Profile Website
         <br />
         Ratu Dewi Imasy
        </>
       }
       dateFrom="2015"
      />
      <Timeline
       right
       deactiveProject
       title={
        <>
         Booklet Design
         <br />
         Green Madura
        </>
       }
       dateFrom="2014"
      />
      <Timeline
       left={size.width < 767.98 ? false : true}
       right={size.width < 767.98 ? true : false}
       deactiveProject
       title={
        <>
         Project Website
         <br />
         Green Madura
        </>
       }
       dateFrom="2014"
      />
     </DeactiveProjectStyled>
    </ExpBlock>
   </SectionExperience>
  </SectionOuter>
 );
};

export default ProjectPartial;
