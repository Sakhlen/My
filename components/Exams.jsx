// ExamsScreen.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import Calendarr from "../components/Calendarr";
import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from "react-native-responsive-dimensions";

const DOT_SIZE = 10;

const ExamsScreen = () => {
    const exams = [
        { date: "Mar 12", subject: "Mathematics", time: "10:30 AM", instructions: ["Bring Assignment Book", "Pencils"] },
        { date: "Mar 13", subject: "English", time: "10:30 AM", instructions: ["Bring Assignment Book", "Pencils"] },
        { date: "Mar 14", subject: "Drawing", time: "10:30 AM", instructions: ["Bring Assignment Book", "Pencils"] },
        { date: "Mar 15", subject: "English", time: "10:30 AM", instructions: ["Bring Assignment Book", "Pencils"] },
        { date: "Mar 16", subject: "Hindi", time: "10:30 AM", instructions: ["Bring Assignment Book", "Pencils"], showMore: true },
    ];

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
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

            {exams.map((exam, index) => (
                <View key={index} style={styles.row}>
                    {/* Date */}
                    <View style={styles.dateColumn}>
                        <Text style={styles.dateText}>{exam.date}</Text>
                    </View>

                    {/* Timeline column */}
                    <View style={styles.timelineColumn}>
                        <View style={styles.dot} />
                        {index !== exams.length - 1 && <View style={styles.line} />}
                    </View>

                    {/* Card */}
                    <View style={styles.card}>
                        <View style={styles.subjectTimeRow}>
                            <Text style={styles.subject}>{exam.subject}</Text>
                            <Text style={styles.time}>{exam.time}</Text>
                        </View>

                        <View style={styles.innerBox}>
                            <Text style={styles.instructionLabel}>Instructions:</Text>
                            {exam.instructions.map((t, i) => (
                                <Text key={i} style={styles.instructionText}>{t}</Text>
                            ))}
                            {exam.showMore && (
                                <TouchableOpacity activeOpacity={0.7}>
                                    <Text style={styles.moreLink}>more ▼</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                </View>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 16 },

    /* --- Section header --- */
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 8,
        marginBottom: 12,
    },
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

    /* --- Timeline rows --- */
    row: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 40, // controls gap between dots
    },
    dateColumn: { width: 60, alignItems: "flex-start" },
    dateText: {
        fontSize: 14,
        color: "#000",
        fontFamily: "Poppins-SemiBold",
        marginTop: 2,
    },
    timelineColumn: {
        width: 30,
        alignItems: "center",
        position: "relative",
    },
    dot: {
        width: DOT_SIZE,
        height: DOT_SIZE,
        borderRadius: DOT_SIZE / 2,
        backgroundColor: "#FF6B35",
        zIndex: 2,
    },
    line: {
        position: "absolute",
        top: DOT_SIZE,
        width: 2,
        bottom: -173, // same as row marginBottom
        backgroundColor: "#FF6B35",
        zIndex: 1,
    },
    calendarWrapper: {
        marginTop: responsiveHeight(-3),
        marginBottom: responsiveHeight(2),
        marginHorizontal: -responsiveWidth(4), // cancels out container padding
    },

    /* --- Card --- */
    card: {
        flex: 1,
        backgroundColor: "#FFE3E8",
        borderRadius: 12,
        padding: 10,
    },
    subjectTimeRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 8,
    },
    subject: {
        fontSize: 14,
        color: "#333",
        fontFamily: "Poppins-Regular",
    },
    time: {
        fontSize: 13,
        color: "#333",
        fontFamily: "Poppins-Regular",
    },
    innerBox: {
        backgroundColor: "#fff",
        padding: 10,
        borderRadius: 10,
    },
    instructionLabel: {
        fontSize: 13,
        color: "#666",
        fontFamily: "Poppins-Regular",
        marginBottom: 4,
    },
    instructionText: {
        fontSize: 13,
        color: "#333",
        fontFamily: "Poppins-Regular",
    },
    moreLink: {
        marginTop: 4,
        fontSize: 12,
        color: "#007bff",
        fontFamily: "Poppins-Regular",
    },
});

export default ExamsScreen;
