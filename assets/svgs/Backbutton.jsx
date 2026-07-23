import React from "react";
import Svg, { Path } from "react-native-svg";

const BackButton = ({ color = "black", size = 21 }) => (
    <Svg
        width={size}
        height={size}
        viewBox="0 0 21 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <Path
            d="M9.5625 15.3125L3.9375 9.6875M3.9375 9.6875L9.5625 4.0625M3.9375 9.6875H17.0625"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default BackButton;
