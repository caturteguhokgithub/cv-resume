import React from "react";
import {
 ExpYear,
 TimelineLeft,
 TimelineRight,
 TimelineWrapper,
} from "./timeline.styles";
import { Icon } from "@blueprintjs/core";

export interface ITimeline {
 left?: boolean;
 right?: boolean;
 year?: string;
 title?: React.ReactNode;
 desc?: string;
 link?: string;
 dateFrom?: string;
 dateTo?: string;
 currentTo?: boolean;
 location?: string;
 deactiveProject?: boolean;
}

const TimelineComponent: React.FC<ITimeline> = ({
 left,
 right,
 year,
 title,
 desc,
 link,
 dateFrom,
 dateTo,
 currentTo,
 location,
 deactiveProject,
}) => {
 const timelineContent = (
  <div>
   <strong>{title}</strong>
   <code>
    <Icon icon="calendar" iconSize={12} color="DimGrey" />
    {!deactiveProject ? (
     <>
      {dateFrom} – {currentTo && <span>Current</span>}
      {dateTo}
     </>
    ) : (
     <>{dateFrom}</>
    )}
   </code>
   {desc && <p>{desc}</p>}
   {location && (
    <p>
     <Icon icon="map-marker" iconSize={12} color="DimGrey" />
     {location}
    </p>
   )}
   {link && (
    <p>
     <a href={link} target="_blank">
      <Icon icon="link" iconSize={12} color="darkblue" />
      View website
     </a>
    </p>
   )}
  </div>
 );

 const expYearHeading = (
  <ExpYear>
   <code>{year}</code>
  </ExpYear>
 );

 return (
  <>
   {right && (
    <TimelineWrapper right>
     <TimelineLeft>
      <div>{!deactiveProject ? expYearHeading : ""}</div>
     </TimelineLeft>
     <TimelineRight>{timelineContent}</TimelineRight>
    </TimelineWrapper>
   )}
   {left && (
    <TimelineWrapper>
     <TimelineLeft>{timelineContent}</TimelineLeft>
     <TimelineRight>
      <div>{!deactiveProject ? expYearHeading : ""}</div>
     </TimelineRight>
    </TimelineWrapper>
   )}
  </>
 );
};

export default TimelineComponent;
