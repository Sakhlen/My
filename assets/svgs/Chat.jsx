import React from "react";
import Svg, { Path } from "react-native-svg";

const Chat = ({ size = 28, color = "#000" }) => (
    <Svg
        width={size}
        height={size}
        viewBox="0 0 28 27"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        {/* Chat bubble outline */}
        <Path
            d="M16.9661 24.613C22.1961 24.2668 26.3611 20.0418 26.7036 14.738C26.7698 13.7005 26.7698 12.6255 26.7036 11.588C26.3611 6.28553 22.1961 2.06303 16.9661 1.71428C15.1597 1.59524 13.3474 1.59524 11.5411 1.71428C6.31107 2.06178 2.14607 6.28553 1.80357 11.5893C1.73735 12.6382 1.73735 13.6903 1.80357 14.7393C1.92857 16.6705 2.78232 18.4593 3.78857 19.9693C4.37232 21.0255 3.98732 22.3443 3.37857 23.498C2.94107 24.3293 2.72107 24.7443 2.89732 25.0443C3.07232 25.3443 3.46607 25.3543 4.25232 25.373C5.80857 25.4105 6.85732 24.9705 7.68982 24.3568C8.16107 24.008 8.39732 23.8343 8.55982 23.8143C8.72232 23.7943 9.04357 23.9268 9.68357 24.1893C10.2586 24.4268 10.9273 24.573 11.5398 24.6143C13.3211 24.7318 15.1823 24.7318 16.9673 24.6143"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        {/* Three dots inside */}
        <Path
            d="M14.25 13.5H14.26"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M19.25 13.5H19.26"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M9.25 13.5H9.26"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default Chat;
