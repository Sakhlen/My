import React from "react";
import Svg, { Path } from "react-native-svg";

export const CalendarIcon = ({ color = "#727272", size = 17 }) => (
    <Svg
        width={size}
        height={(size * 16) / 17} // maintain aspect ratio
        viewBox="0 0 17 16"
        fill="none"
    >
        <Path
            d="M2.25606 2.33594C1.9566 2.33594 1.66941 2.4549 1.45766 2.66664C1.24591 2.87839 1.12695 3.16558 1.12695 3.46505V14.1916C1.12695 14.491 1.24591 14.7783 1.45766 14.99C1.66941 15.2017 1.9566 15.3207 2.25606 15.3207H14.6762C14.9757 15.3207 15.2629 15.2017 15.4746 14.99C15.6863 14.7783 15.8054 14.491 15.8054 14.1916V3.46505C15.8054 3.16558 15.6863 2.87839 15.4746 2.66664C15.2629 2.4549 14.9757 2.33594 14.6762 2.33594H12.418"
            stroke={color}
            strokeWidth={1.12911}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M1.12695 6.28906H15.8054"
            stroke={color}
            strokeWidth={1.12911}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M4.51562 0.644531V4.03186"
            stroke={color}
            strokeWidth={1.12911}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M12.418 0.644531V4.03186"
            stroke={color}
            strokeWidth={1.12911}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M4.51562 2.33594H10.1612"
            stroke={color}
            strokeWidth={1.12911}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);
