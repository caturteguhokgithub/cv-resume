import React from "react";
import { NextPage } from "next";
import {
  CurrentDotStyled,
  DateStyled,
  EventItemStyled,
  EventStyled,
  TimelineStyled,
  TimelineWrapperStyled,
  YearStyled,
} from "./timeline.styles";
import { dataExperience } from "@utils/data";
import { ConnectorLine } from "@utils/constants";
import usePreventBodyScroll from "@utils/usePreventBodyScroll";
import { useDraggable } from "react-use-draggable-scroll";

const ExperiencePartial: NextPage = () => {
  const { disableScroll, enableScroll } = usePreventBodyScroll();

  const ref =
    React.useRef<HTMLDivElement>() as React.MutableRefObject<HTMLInputElement>;
  const { events } = useDraggable(ref);

  return (
    <TimelineWrapperStyled {...events} ref={ref}>
      <TimelineStyled onMouseEnter={disableScroll} onMouseLeave={enableScroll}>
        {ConnectorLine}
        <EventStyled>
          <EventItemStyled isFirst>
            <div>
              <h2 style={{ textTransform: "uppercase" }}>
                PT Bhinneka Mentaridimensi
                <br />
                (bhinneka.com)
              </h2>
              <h3>UI Engineer</h3>
            </div>
          </EventItemStyled>
          <span />
          {/* <CurrentDotStyled>CURRENT</CurrentDotStyled> */}
          <div />
          <svg height="20" width="20">
            <circle cx="10" cy="11" r="5" fill="black" />
          </svg>
          <YearStyled isFirst>2023</YearStyled>
        </EventStyled>
        {dataExperience.map(({ id, company, position, date, year }) => (
          <>
            {ConnectorLine}
            <EventStyled key={id}>
              <EventItemStyled isOdd={id % 2 ? false : true}>
                <div>
                  <h2 style={{ textTransform: "uppercase" }}>{company}</h2>
                  <h3>{position}</h3>
                </div>
              </EventItemStyled>
              <span />
              <div />
              <svg height="20" width="20">
                <circle cx="10" cy="11" r="5" fill="black" />
              </svg>
              <DateStyled isOdd={id % 2 ? false : true}>{date}</DateStyled>
              <YearStyled isOdd={id % 2 ? false : true}>{year}</YearStyled>
            </EventStyled>
          </>
        ))}
        {ConnectorLine}
      </TimelineStyled>
    </TimelineWrapperStyled>
  );
};

export default ExperiencePartial;
