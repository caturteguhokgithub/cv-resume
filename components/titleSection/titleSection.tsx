import React from "react";
import { TitleHeading, WithBackground } from "./titleSection.styles";
import { Icon, IconName } from "@blueprintjs/core";

export interface ITitle {
 title?: string;
 iconName?: IconName;
 withBg?: boolean;
}

const TitleSectionComponent: React.FC<ITitle> = ({
 withBg,
 title,
 iconName,
}) => {
 const titleHeading = (
  <TitleHeading>
   <h2>{title}</h2>
   <Icon icon={iconName} iconSize={24} color="LimeGreen" />
  </TitleHeading>
 );

 return (
  <>{withBg ? <WithBackground>{titleHeading}</WithBackground> : titleHeading}</>
 );
};

export default TitleSectionComponent;
