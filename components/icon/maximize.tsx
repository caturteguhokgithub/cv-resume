import { IconProps } from "@utils/interface";

export const MaximizeIcon = (props: IconProps) => (
  <svg
    version="1.0"
    xmlns="http://www.w3.org/2000/svg"
    width="64.000000pt"
    height="64.000000pt"
    viewBox="0 0 64.000000 64.000000"
    preserveAspectRatio="xMidYMid meet"
    {...props}
  >
    <g
      transform="translate(0.000000,64.000000) scale(0.100000,-0.100000)"
      fill={props.fill}
      stroke="none"
    >
      <path
        d="M32 608 c-17 -17 -17 -559 0 -576 19 -19 561 -17 577 2 8 9 11 61 9
161 -3 130 -5 149 -21 159 -15 9 -22 7 -38 -13 -16 -20 -19 -39 -19 -137 l0
-114 -220 0 -220 0 0 225 0 225 109 0 c93 0 112 3 132 19 20 16 22 23 13 38
-10 16 -29 18 -160 21 -108 2 -153 -1 -162 -10z"
      />
      <path
        d="M419 598 c-10 -18 -8 -24 11 -40 12 -10 29 -18 38 -18 9 0 -29 -46
-86 -104 -56 -57 -102 -108 -102 -114 0 -14 28 -42 42 -42 6 0 57 46 114 101
99 98 103 101 109 76 10 -38 29 -51 54 -37 19 9 21 20 21 93 0 51 -5 88 -12
95 -7 7 -44 12 -95 12 -74 0 -83 -2 -94 -22z"
      />
    </g>
  </svg>
);

export default MaximizeIcon;
