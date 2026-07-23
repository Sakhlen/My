import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Calendarr from "../components/Calendarr";
import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from "react-native-responsive-dimensions";

const ExtraCurricularScreen = () => {
    const activities = [
        {
            date: "Mar 12",
            title: "Dance Class",
            time: "10:30 AM",
            instructions: "Bring shoes please",
        },
        {
            date: "Mar 16",
            title: "Dance Class",
            time: "10:30 AM",
            instructions: "Bring shoes please",
            showMore: true,
        },
    ];

    return (
        <View style={styles.container}>
            {/* Render Calendar component that is imported here */}
            {/* Calendar Component */}
            <View style={styles.calendarWrapper}>
                <Calendarr />
            </View>
            {/* Section heading */}
            <View style={styles.headerRow}>
                <View style={styles.dateHeaderCol}>
                    <Text style={styles.headerLabel}>Date</Text>
                </View>
                <View style={styles.timelineHeaderCol} />
                <View style={styles.cardHeaderCol}>
                    <View style={styles.cardHeaderInner}>
                        <Text style={styles.headerLabel}>Subject</Text>
                        <Text style={styles.headerLabel}>Time</Text>
                    </View>
                </View>
            </View>
            {activities.map((item, index) => (
                <View key={index} style={styles.row}>
                    {/* Date (left column) */}
                    <View style={styles.dateColumn}>
                        <Text style={styles.dateText}>{item.date}</Text>
                    </View>

                    {/* Timeline column */}
                    <View style={styles.timelineColumn}>
                        <View style={styles.dot} />
                        {/* Draw line only if not last item */}
                        {index !== activities.length - 1 && <View style={styles.line} />}
                    </View>

                    {/* Card (right column) */}
                    <View style={styles.card}>
                        <View style={styles.headerRow}>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.time}>{item.time}</Text>
                        </View>
                        <View style={styles.innerBox}>
                            <Text style={styles.label}>Instructions:</Text>
                            <Text style={styles.value}>{item.instructions}</Text>
                            {item.showMore && (
                                <TouchableOpacity>
                                    <Text style={styles.moreLink}>more ▼</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#fff",
    },
    row: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 40, // controls gap between dots
    },
    dateColumn: {
        width: 60,
        justifyContent: "flex-start",
        alignItems: "flex-start",
    },
    calendarWrapper: {
        marginTop: responsiveHeight(-3),
        marginBottom: responsiveHeight(2),
        marginHorizontal: -responsiveWidth(4), // cancels out container padding
    },
    dateText: {
        fontSize: 14,
        fontFamily: "Poppins-Regular",
        color: "#333",
        marginTop: 4,
    },
    timelineColumn: {
        width: 20,
        alignItems: "center",
        position: "relative",
    },
    dot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: "#FF6B35",
        zIndex: 2,
    },
    line: {
        position: "absolute",
        top: 12, // start right below the dot
        width: 2,
        bottom: -145, // extends until next dot (depends on row marginBottom)
        backgroundColor: "#FF6B35",
        zIndex: 1,
    },
    card: {
        flex: 1,
        backgroundColor: "#E0F7FF",
        borderRadius: 11,
        padding: 10,
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 8,
    },
    title: {
        fontSize: 14,
        fontFamily: "Poppins-Regular",
        color: "#333",
    },
    time: {
        fontSize: 13,
        fontFamily: "Poppins-Regular",
        color: "#333",
    },
    innerBox: {
        backgroundColor: "#fff",
        padding: 10,
        borderRadius: 8,
    },
    label: {
        fontSize: 13,
        fontFamily: "Poppins-Regular",
        color: "#555",
    },
    value: {
        fontSize: 13,
        fontFamily: "Poppins-Regular",
        color: "#333",
    },
    moreLink: {
        marginTop: 4,
        fontSize: 12,
        fontFamily: "Poppins-Regular",
        color: "#007bff",
    },
    // headerRow: {
    //     flexDirection: "row",
    //     alignItems: "center",
    //     marginTop: 8,
    //     marginBottom: 12,
    // },
    dateHeaderCol: { width: 60, alignItems: "flex-start" },
    timelineHeaderCol: { width: 30 },
    cardHeaderCol: { flex: 1 },
    cardHeaderInner: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingRight: 8,
    },
    headerLabel: {
        fontSize: 12,
        color: "#6B6B6B",
        fontFamily: "Poppins-SemiBold",
    },
});

export default ExtraCurricularScreen;
