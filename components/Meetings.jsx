import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from "react-native-responsive-dimensions";
import Calendarr from "../components/Calendarr";

const MeetingsScreen = () => {
    return (
        <View style={styles.container}>
            {/* Render Calendar component that is imported here */}
            {/* Calendar Component */}
            <View style={styles.calendarWrapper}>
                <Calendarr />
            </View>
            {/* Next Scheduled Meeting */}
            <Text style={styles.sectionTitle}>Next Scheduled Meeting</Text>
            <View style={styles.row}>
                {/* Date Circle */}
                <View style={styles.dateCircleOrange}>
                    <Text style={styles.dateDay}>9</Text>
                    <Text style={styles.dateMonth}>Nov</Text>
                </View>

                {/* Meeting Card */}
                <View style={styles.cardGreen}>
                    {/* Title + Time */}
                    <View style={styles.headerRow}>
                        <Text style={styles.meetingTitle}>
                            Scheduled Meeting with Class Teacher
                        </Text>
                        <Text style={styles.time}>9:30 AM</Text>
                    </View>

                    {/* White Inner Box */}
                    <View style={styles.innerBox}>
                        <Text style={styles.agendaTitle}>Agenda:</Text>
                        <Text style={styles.agendaText}>
                            Discussion on 2nd Semester syllabus.
                        </Text>
                    </View>
                </View>
            </View>

            {/* Upcoming Meetings */}
            <Text style={styles.sectionTitle}>Upcoming Meetings</Text>
            <View style={styles.row}>
                {/* Date Circle Gray */}
                <View style={styles.dateCircleGray}>
                    <Text style={[styles.dateDay, { color: "#555" }]}>26</Text>
                    <Text style={[styles.dateMonth, { color: "#555" }]}>Nov</Text>
                </View>

                {/* Meeting Card */}
                <View style={styles.cardGreen}>
                    {/* Title + Time */}
                    <View style={styles.headerRow}>
                        <Text style={styles.meetingTitle}>PTM</Text>
                        <Text style={styles.time}>10:30 AM</Text>
                    </View>

                    {/* White Inner Box */}
                    <View style={styles.innerBox}>
                        <Text style={styles.agendaTitle}>Agenda:</Text>
                        <Text style={styles.agendaText}>
                            Discussion on 2nd Semester syllabus.
                        </Text>
                        <TouchableOpacity>
                            <Text style={styles.moreLink}>more ▼</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#fff",
    },
    sectionTitle: {
        fontSize: 16,
        fontFamily: "Poppins-SemiBold", // Only these headings bold
        color: "#333",
        marginBottom: 10,
    },
    row: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 20,
    },
    dateCircleOrange: {
        width: 55,
        height: 55,
        borderRadius: 28,
        backgroundColor: "#FF6B35",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },
    dateCircleGray: {
        width: 55,
        height: 55,
        borderRadius: 28,
        backgroundColor: "#F2F2F2",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },
    dateDay: {
        fontSize: 16,
        fontFamily: "Poppins-Medium",
        color: "#fff",
    },
    dateMonth: {
        fontSize: 12,
        fontFamily: "Poppins-Regular",
        color: "#fff",
    },
    cardGreen: {
        flex: 1,
        backgroundColor: "#D6F5D6", // light green background
        borderRadius: 12,
        padding: 10,
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 8,
    },
    meetingTitle: {
        fontSize: 14,
        fontFamily: "Poppins-Regular",
        color: "#333", // NOT bold
        flex: 1,
        paddingRight: 8,
    },
    time: {
        fontSize: 13,
        fontFamily: "Poppins-Regular",
        color: "#333", // NOT bold
    },
    innerBox: {
        backgroundColor: "#fff", // white box inside green
        padding: 10,
        borderRadius: 8,
    },
    agendaTitle: {
        fontSize: 13,
        fontFamily: "Poppins-Regular",
        color: "#333",
    },
    agendaText: {
        fontSize: 13,
        fontFamily: "Poppins-Regular",
        color: "#444",
    },
    moreLink: {
        marginTop: 4,
        fontSize: 12,
        fontFamily: "Poppins-Regular",
        color: "#007bff",
    },
    calendarWrapper: {
        marginTop: responsiveHeight(-5),
        marginBottom: responsiveHeight(2),
        marginHorizontal: -responsiveWidth(4), // cancels out container padding
    },
});

export default MeetingsScreen;
