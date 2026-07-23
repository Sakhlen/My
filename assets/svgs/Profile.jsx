import React from "react";
import Svg, { Path, Circle } from "react-native-svg";

const Profile = ({ color = "#454545", hasNotification = false }) => (
    <Svg
        width="33"
        height="33"
        viewBox="0 0 33 33"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        {/* Body */}
        <Path
            d="M5.50781 24.75C5.50781 23.2913 6.08727 21.8924 7.11872 20.8609C8.15017 19.8295 9.54912 19.25 11.0078 19.25H22.0078C23.4665 19.25 24.8654 19.8295 25.8969 20.8609C26.9283 21.8924 27.5078 23.2913 27.5078 24.75C27.5078 25.4793 27.2181 26.1788 26.7024 26.6945C26.1866 27.2103 25.4872 27.5 24.7578 27.5H8.25781C7.52847 27.5 6.82899 27.2103 6.31327 26.6945C5.79754 26.1788 5.50781 25.4793 5.50781 24.75Z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
        />

        {/* Head */}
        <Path
            d="M16.5078 13.75C18.786 13.75 20.6328 11.9032 20.6328 9.625C20.6328 7.34683 18.786 5.5 16.5078 5.5C14.2296 5.5 12.3828 7.34683 12.3828 9.625C12.3828 11.9032 14.2296 13.75 16.5078 13.75Z"
            stroke={color}
            strokeWidth="2"
        />

        {/* Notification dot (optional) */}
        {hasNotification && <Circle cx="24" cy="7" r="4" fill="#E42320" />}
    </Svg>
);

export default Profile;
