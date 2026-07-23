import React from "react";
import Svg, { Path } from "react-native-svg";

const DropDown = ({ color = "black", size = 21 }) => (
    <Svg width="11" height="6" viewBox="0 0 11 6" fill="none" xmlns="http://www.w3.org/2000/svg">
        <Path d="M1.5 1L5.5 5L9.5 1" stroke="#B8B8B8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
    </Svg>

);

export default DropDown;
