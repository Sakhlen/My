import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from "react-native";
import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from "react-native-responsive-dimensions";
import Calendarr from "../components/Calendarr";

const EventsScreen = () => {
    const [showMore, setShowMore] = useState(false);

    const todayEvent = {
        date: "8 Nov",
        title: "Exam",
        time: "10:30 AM – 12:30 PM",
        subject: "English Poem",
    };

    const upcomingEvents = [
        { date: "12 Nov", title: "Diwali Holiday Start", color: "#FFE4BC" },
        { date: "25 Nov", title: "Diwali Holiday End", color: "#FFE4BC" },
        {
            date: "26 Nov",
            title: "PTM",
            time: "10:30 AM – 11:30 AM",
            agenda: "Discussion on 2nd Semester syllabus.",
            color: "#D7FFD4",
        },
        {
            date: "26 Nov",
            title: "Result",
            time: "11:30 AM – 12:30 PM",
            color: "#DBF8FF",
        },
        {
            date: "24 Dec",
            title: "Christmas Party",
            time: "11:30 AM – 12:30 PM",
            instructions: "Please send your child dressed in Red & White colour.",
            color: "#DBF8FF",
            expandable: true,
        },
        { date: "25 Dec", title: "Winter Vacation Start", color: "#FFE4BC" },
        { date: "01 Jan", title: "Winter Vacation End", color: "#FFE4BC" },
        { date: "02 Jan", title: "Happy New Year", color: "#FFE4BC" },
    ];

    return (
        <ScrollView style={styles.container}>
            {/* Render Calendar component that is imported here */}
            {/* Calendar Component */}
            <View style={styles.calendarWrapper}>
                <Calendarr />
            </View>
            {/* Today’s Event */}
            <Text style={styles.sectionTitle}>Today's Event</Text>
            <View style={styles.row}>
                {/* Date Pill */}
                <View style={styles.todayDateBox}>
                    <Text style={styles.todayDay}>{todayEvent.date.split(" ")[0]}</Text>
                    <Text style={styles.todayMonth}>{todayEvent.date.split(" ")[1]}</Text>
                </View>

                {/* Event Card (Pink Background) */}
                <View style={[styles.eventCard, { backgroundColor: "#FFDEDE" }]}>
                    <View style={styles.eventHeader}>
                        <Text style={styles.eventTitle}>{todayEvent.title}</Text>
                        <Text style={styles.eventTime}>{todayEvent.time}</Text>
                    </View>
                    <View style={styles.detailBox}>
                        <Text style={styles.detailText}>Subject: {todayEvent.subject}</Text>
                    </View>
                </View>
            </View>

            {/* Upcoming Events */}
            <Text style={[styles.sectionTitle, { marginTop: responsiveHeight(3) }]}>
                Upcoming Events
            </Text>

            {upcomingEvents.map((event, index) => (
                <View key={index} style={styles.row}>
                    {/* Date Pill */}
                    <View style={styles.dateBox}>
                        <Text style={styles.day}>{event.date.split(" ")[0]}</Text>
                        <Text style={styles.month}>{event.date.split(" ")[1]}</Text>
                    </View>

                    {/* Event Card */}
                    <View style={[styles.eventCard, { backgroundColor: event.color }]}>
                        <View style={styles.eventHeader}>
                            <Text style={styles.eventTitle}>{event.title}</Text>
                            {event.time && <Text style={styles.eventTime}>{event.time}</Text>}
                        </View>

                        {/* Inner white card only for extra details */}
                        {event.agenda && (
                            <View style={styles.detailBox}>
                                <Text style={styles.detailText}>Agenda: {event.agenda}</Text>
                            </View>
                        )}
                        {event.instructions && (
                            <View style={styles.detailBox}>
                                <Text style={styles.detailText}>
                                    Instructions:{" "}
                                    {showMore
                                        ? event.instructions
                                        : event.instructions.slice(0, 25) + "..."}
                                </Text>
                                {event.expandable && (
                                    <TouchableOpacity onPress={() => setShowMore(!showMore)}>
                                        <Text style={styles.moreBtn}>
                                            {showMore ? "less ▲" : "more ▼"}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        )}
                    </View>
                </View>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff", padding: responsiveWidth(4) },

    sectionTitle: {
        fontSize: responsiveFontSize(2),
        fontWeight: "700", // Bold only for headings
        color: "#000",
        marginBottom: responsiveHeight(1),
        fontFamily: "Poppins-Bold",
    },

    row: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: responsiveHeight(2),
    },

    // Date Pill
    todayDateBox: {
        width: responsiveWidth(14),
        height: responsiveWidth(14),
        borderRadius: responsiveWidth(7),
        backgroundColor: "#FF6B35",
        justifyContent: "center",
        alignItems: "center",
        marginRight: responsiveWidth(3),
    },
    todayDay: {
        fontSize: responsiveFontSize(2),
        color: "#FFFFFF",
        fontFamily: "Poppins-Regular",
    },
    todayMonth: {
        fontSize: responsiveFontSize(1.5),
        color: "#fff",
        fontFamily: "Poppins-Regular",
    },
    dateBox: {
        width: responsiveWidth(14),
        height: responsiveWidth(14),
        borderRadius: responsiveWidth(7),
        backgroundColor: "#F2F2F2",
        justifyContent: "center",
        alignItems: "center",
        marginRight: responsiveWidth(3),
    },
    day: {
        fontSize: responsiveFontSize(2),
        color: "#A3A3A3",
        fontFamily: "Poppins-Regular",
    },
    month: {
        fontSize: responsiveFontSize(1.5),
        color: "#A3A3A3",
        fontFamily: "Poppins-Regular",
    },

    // Event Card
    eventCard: {
        flex: 1,
        borderRadius: responsiveWidth(4),
        padding: responsiveWidth(3),
    },
    eventHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    eventTitle: {
        fontSize: responsiveFontSize(1.8),
        color: "#000",
        fontFamily: "Poppins-Regular",
    },
    eventTime: {
        fontSize: responsiveFontSize(1.5),
        color: "#333",
        fontFamily: "Poppins-Regular",
    },

    // Inner White Box for Details
    detailBox: {
        marginTop: responsiveHeight(1),
        backgroundColor: "#fff",
        padding: responsiveWidth(2),
        borderRadius: responsiveWidth(2),
    },
    detailText: {
        fontSize: responsiveFontSize(1.5),
        color: "#444",
        fontFamily: "Poppins-Regular",
    },

    moreBtn: {
        fontSize: responsiveFontSize(1.4),
        color: "#007bff",
        marginTop: responsiveHeight(0.3),
        fontFamily: "Poppins-Regular",
    },
    calendarWrapper: {
        marginTop: responsiveHeight(-3),
        marginBottom: responsiveHeight(2),
        marginHorizontal: -responsiveWidth(4), // cancels out container padding
    },

});

export default EventsScreen;
