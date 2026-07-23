// ../assets/svgs/BarChart.js
import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import Svg, { Rect, Text as SvgText } from "react-native-svg";

/**
 * Props:
 *  - data: [{ month, present, absent, percent }, ...]
 *  - width: total SVG width (recommended: data.length * groupWidth)
 *  - height: svg height
 *  - onSelectMonth(item, index)
 *  - groupWidth: width allocated per month group
 *  - selectedMonth: currently active month object
 */
const BarChart = ({
    data = [],
    width = 700,
    height = 200,
    onSelectMonth = () => { },
    groupWidth = 60,
    selectedMonth,
}) => {
    const barWidth = 18;
    const gap = 3; // gap between present and absent bars
    const chartBottom = height - 30;
    const maxDays = 31;
    const barsMaxHeight = 120;

    return (
        <View style={[styles.container, { width, height }]}>
            <Svg width={width} height={height}>
                {data.map((item, idx) => {
                    const centerX = idx * groupWidth + groupWidth / 2;
                    const xPresent = centerX - barWidth - gap / 2;
                    const xAbsent = centerX + gap / 2;

                    const presentHeight = (item.present / maxDays) * barsMaxHeight;
                    const absentHeight = (item.absent / maxDays) * barsMaxHeight;

                    // ✅ Check if this month is selected
                    const isActive = selectedMonth?.month === item.month;
                    const opacity = isActive ? 1 : 0.3;

                    return (
                        <React.Fragment key={item.month + idx}>
                            {/* Present (blue) */}
                            <Rect
                                x={xPresent}
                                y={chartBottom - presentHeight}
                                width={barWidth}
                                height={presentHeight}
                                fill="#3C7EFF"
                                rx={4}
                                opacity={opacity}
                            />

                            {/* Absent (red) */}
                            <Rect
                                x={xAbsent}
                                y={chartBottom - absentHeight}
                                width={barWidth}
                                height={absentHeight}
                                fill="#e74c3c"
                                rx={4}
                                opacity={opacity}
                            />

                            {/* Values above bars */}
                            <SvgText
                                x={xPresent + barWidth / 2}
                                y={chartBottom - presentHeight - 6}
                                fontSize="10"
                                textAnchor="middle"
                                fill="#111"
                                opacity={opacity}
                            >
                                {item.present}
                            </SvgText>
                            <SvgText
                                x={xAbsent + barWidth / 2}
                                y={chartBottom - absentHeight - 6}
                                fontSize="10"
                                textAnchor="middle"
                                fill="#111"
                                opacity={opacity}
                            >
                                {item.absent}
                            </SvgText>

                            {/* Month label */}
                            <SvgText
                                x={centerX}
                                y={height - 8}
                                fontSize="12"
                                textAnchor="middle"
                                fill="#333"
                                opacity={opacity}
                            >
                                {item.month}
                            </SvgText>
                        </React.Fragment>
                    );
                })}
            </Svg>

            {/* Touchable overlays for each month */}
            {data.map((item, idx) => {
                const left = idx * groupWidth;
                return (
                    <TouchableOpacity
                        key={"touch-" + item.month + idx}
                        activeOpacity={0.7}
                        onPress={() => onSelectMonth(item, idx)}
                        style={[styles.touchable, { left, width: groupWidth, height }]}
                    />
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { position: "relative" },
    touchable: { position: "absolute", top: 0 },
});

export default BarChart;
