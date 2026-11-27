import React, { ReactElement } from "react";
import {
  MoreButton,
  PortfolioItem,
  PortfolioItemContent,
  PortfolioItemTitle,
} from "../about.styles";
import Link from "next/link";
import { motion } from "framer-motion";

type IPortfolio = {
  title: string;
  children: ReactElement;
  viewMore?: ReactElement;
};

type IPortfolioMaster = {
  handleOpenModal?: () => void;
};

const Portfolio = ({ title, children, viewMore }: IPortfolio) => {
  return (
    <PortfolioItem>
      <PortfolioItemTitle>
        <span>{title}</span>
        {viewMore}
      </PortfolioItemTitle>
      {children}
    </PortfolioItem>
  );
};

const PortfolioPartial = ({ handleOpenModal }: IPortfolioMaster) => {
  return (
    <>
      <Portfolio title="Education">
        <>
          <PortfolioItemContent>
            <div>
              <strong>
                Institut Pertanian Bogor (IPB), <span>2011 - 2015</span>
              </strong>
              <span>
                {"Bachelor's Degree"}, <span>Field of Study</span> Computer
                Science, <span>Grade-A</span>
              </span>
            </div>
          </PortfolioItemContent>
          <PortfolioItemContent>
            <div>
              <strong>
                Akademi Bina Insani, <span>2004 - 2007</span>
              </strong>
              <span>
                {"Associate's Degree"}, <span>Field of Study</span>{" "}
                Computer/Information Technology Administration and Management,{" "}
                <span>Grade-B</span>
              </span>
            </div>
          </PortfolioItemContent>
        </>
      </Portfolio>
      <Portfolio
        title="Work Experience"
        viewMore={
          <motion.div onClick={handleOpenModal}>
            <MoreButton>
              <div className="animate__animated animate__heartBeat animate__infinite">
                <span>+</span>
                <span>View More</span>
              </div>
            </MoreButton>
          </motion.div>
        }
      >
        <>
          <PortfolioItemContent>
            <div>
              <strong>
                PT CMA, <span>2025 - 2026</span>
              </strong>
              <span>Frontend UI Dev</span>
            </div>
          </PortfolioItemContent>
          <PortfolioItemContent>
            <div>
              <strong>
                PT Bhinneka Mentaridimensi, <span>2019 - 2023</span>
              </strong>
              <span>UI Engineer</span>
            </div>
          </PortfolioItemContent>
          {/* <PortfolioItemContent>
            <div>
              <strong>
                PT Aerofood ACS, <span>2017 - 2019</span>
              </strong>
              <span>UI/UX Designer</span>
            </div>
          </PortfolioItemContent> */}
        </>
      </Portfolio>
      <Portfolio title="Contact">
        <PortfolioItemContent>
          <div
            style={{
              display: "inline-flex",
              gap: "24px",
              flexDirection: "row",
            }}
          >
            <Link
              href="https://www.linkedin.com/in/caturteguhoktavianto/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>LINKEDIN</strong>
            </Link>
            <Link
              href="mailto: caturteguhok@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>EMAIL</strong>
            </Link>
          </div>
        </PortfolioItemContent>
      </Portfolio>
    </>
  );
};

export default PortfolioPartial;
