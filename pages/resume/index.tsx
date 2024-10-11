import React from "react";
import { NextPage } from "next";
import Layout from "../index.styles";
import ResumePartial from "../partials/resume";
import IntroPartial from "../partials/intro";
import EducationPartial from "../partials/education";
import ExperiencePartial from "../partials/experience";
import ProjectPartial from "../partials/project";

const ResumePage: NextPage = () => {
  return (
    <>
      <Layout>
        <IntroPartial />
        <ResumePartial />
        <EducationPartial />
        <ExperiencePartial />
        <ProjectPartial />
      </Layout>
    </>
  );
};

export default ResumePage;
