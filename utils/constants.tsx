import facepaint from "facepaint";
import {
 AfcLogo,
 AravaLogo,
 AresaLogo,
 RiswaterLogo,
 SivarisLogo,
 SportamaLogo,
} from "components/icon";
import GaspolLogo from "components/icon/gaspol";

export const fontRuso = `'Russo One', sans-serif`;
export const fontFira = `'Fira Sans', sans-serif`;
export const fontOswald = `'Oswald', sans-serif`;

export const breakpoints = [991.98, 767.98];
export const mq = facepaint(
 breakpoints.map((bp) => `@media (max-width: ${bp}px)`)
);

export const dataPortfolio = [
 {
  id: 7,
  href: "https://web.gaspol.co.id/",
  company: "gaspol",
  background:
   "https://res.cloudinary.com/caturteguh/image/upload/v1720662059/caturteguhok/image_company/gaspol_gy2wfm.jpg",
  logo: <GaspolLogo height={50} />,
 },
 {
  id: 6,
  href: "http://www.sportama.com/",
  company: "sportama",
  background:
   "https://res.cloudinary.com/caturteguh/image/upload/v1685444078/caturteguhok/image_company/sportama_hr685n.jpg",
  logo: <SportamaLogo />,
 },
 {
  id: 5,
  href: "https://afc-lifescience.com/",
  company: "afc",
  background:
   "https://res.cloudinary.com/caturteguh/image/upload/v1685347020/caturteguhok/image_company/afc_v3qg3v.jpg",
  logo: <AfcLogo filllogo="white" fill="white" height={50} />,
 },
 {
  id: 4,
  href: "https://www.aravamandiri.com/",
  company: "arava",
  background:
   "https://res.cloudinary.com/caturteguh/image/upload/v1685346900/caturteguhok/image_company/arava_lxnq25.jpg",
  logo: <AravaLogo width={75} height={75} />,
 },
 {
  id: 3,
  href: "https://aresaprima.com/",
  company: "aresa",
  background:
   "https://res.cloudinary.com/caturteguh/image/upload/v1685693834/caturteguhok/image_company/aresa_iyvjeb.jpg",
  logo: <AresaLogo width={75} height={75} />,
 },
 {
  id: 2,
  href: "https://riswater.com/",
  company: "riswater",
  background:
   "https://res.cloudinary.com/caturteguh/image/upload/v1685699436/caturteguhok/image_company/riswater_lkye8g.jpg",
  logo: <RiswaterLogo />,
 },
 //  {
 //   id: 1,
 //   href: "https://sivaris.vercel.app/",
 //   company: "sivaris",
 //   background:
 //    "https://res.cloudinary.com/caturteguh/image/upload/v1685702036/caturteguhok/image_company/sivaris_iaqceg.jpg",
 //   logo: <SivarisLogo width={75} height={75} />,
 //  },
];

export const ConnectorLine = (
 <svg height="3" width="400">
  <line
   x1="0"
   y1="0"
   x2="400"
   y2="0"
   style={{ stroke: "LightGrey", strokeWidth: 3 }}
  />
  Sorry, your browser does not support inline SVG.
 </svg>
);
