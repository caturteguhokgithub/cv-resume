import React from "react";
import { NextPage } from "next";
import {
 EventItemStyled,
 EventStyled,
 PortfolioHoverItem,
 TimelineStyled,
 TimelineWrapperStyled,
 YearStyled,
} from "@pages/about/partials/timeline.styles";
import usePreventBodyScroll from "@utils/usePreventBodyScroll";
import { useDraggable } from "react-use-draggable-scroll";
import { dataPortfolioJob } from "@utils/data";
import { ConnectorLine } from "@utils/constants";

const PortfolioPartial: NextPage = () => {
 const { disableScroll, enableScroll } = usePreventBodyScroll();

 const ref =
  React.useRef<HTMLDivElement>() as React.MutableRefObject<HTMLInputElement>;
 const { events } = useDraggable(ref);

 return (
  <TimelineWrapperStyled {...events} ref={ref}>
   <TimelineStyled
    isPortfolio
    onMouseEnter={disableScroll}
    onMouseLeave={enableScroll}
   >
    {dataPortfolioJob?.map((data, index) => (
     <>
      {ConnectorLine}
      <EventStyled key={index}>
       <EventItemStyled
        isPortfolio
        isOdd={index % 2 ? true : false}
        hasUrl={data.url}
       >
        <PortfolioHoverItem>
         <div>
          <div>
           <h2 style={{ textTransform: "capitalize" }}>{data.company}</h2>
           <div>
            {data.based?.map((base, index) => (
             <span key={index}>{base}</span>
            ))}
           </div>
          </div>
         </div>
         <div>
          <a href={data.url} target="_blank">
           <h2 style={{ textTransform: "lowercase" }}>{data.url}</h2>
           <span style={{ fontSize: 12 }}>View More</span>
          </a>
         </div>
        </PortfolioHoverItem>
       </EventItemStyled>
       <span />
       <div />
       <svg height="20" width="20">
        <circle cx="10" cy="11" r="5" fill="black" />
       </svg>
       <YearStyled
        isPortfolio
        isOdd={index % 2 ? true : false}
        className="date"
       >
        {data.year}
       </YearStyled>
      </EventStyled>
     </>
    ))}
    {ConnectorLine}
   </TimelineStyled>
  </TimelineWrapperStyled>
 );
};

export default PortfolioPartial;
