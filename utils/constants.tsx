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
  breakpoints.map((bp) => `@media (max-width: ${bp}px)`),
);

export const dataPortfolio = [
  //   {
  //     id: 8,
  //     href: "https://pixodiary.vercel.app/",
  //     company: "pixodiary",
  //     background: "/image_company/pixodiary.png",
  //     logo: <GaspolLogo height={50} />,
  //   },
  //   {
  //     id: 7,
  //     href: "https://web.gaspol.co.id/",
  //     company: "gaspol",
  //     background: "/image_company/gaspol_gy2wfm.jpg",
  //     logo: <GaspolLogo height={50} />,
  //   },
  {
    id: 6,
    href: "http://www.sportama.com/",
    company: "sportama",
    background: "/image_company/sportama_hr685n.jpg",
    logo: <SportamaLogo />,
  },
  {
    id: 5,
    href: "https://afc-lifescience.com/",
    company: "afc",
    background: "/image_company/afc_v3qg3v.jpg",
    logo: <AfcLogo filllogo="white" fill="white" height={50} />,
  },
  {
    id: 4,
    href: "https://www.aravamandiri.com/",
    company: "arava",
    background: "/image_company/arava_lxnq25.jpg",
    logo: <AravaLogo width={75} height={75} />,
  },
  {
    id: 3,
    href: "https://aresaprima.com/",
    company: "aresa",
    background: "/image_company/aresa_iyvjeb.jpg",
    logo: <AresaLogo width={75} height={75} />,
  },
  {
    id: 2,
    href: "https://riswater.com/",
    company: "riswater",
    background: "/image_company/riswater_lkye8g.jpg",
    logo: <RiswaterLogo />,
  },
  {
    id: 1,
    href: "https://sivaris-klhk.vercel.app/",
    company: "sivaris",
    background: "/image_company/sivaris_iaqceg.jpg",
    logo: <SivarisLogo width={75} height={75} />,
  },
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
