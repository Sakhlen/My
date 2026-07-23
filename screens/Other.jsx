// components/Results.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import MaterialIcon from "react-native-vector-icons/MaterialCommunityIcons";
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from "react-native-responsive-dimensions";
import { Behaviour } from "../assets/svgs/DD";

export default function Other() {
    const assessments = [
        { date: "29 November 2025" },
        { date: "29 September 2025" },
        { date: "29 December 2025" },
    ];

    return (
        <View style={styles.screen}>
            {assessments.map((item, index) => (
                <View key={index} style={styles.card}>
                    {/* HEADER */}
                    <View style={styles.headerRow}>
                        {/* LEFT */}
                        <View style={styles.leftBlock}>
                            <Behaviour
                                size={responsiveFontSize(3)}
                                color="#FF7F50"
                            />
                            <Text style={styles.title}>Behavioral Assessment</Text>
                            <Text style={styles.subTitle}>Age 4 Year 9 Months 2 Days</Text>
                        </View>

                        {/* RIGHT */}
                        <View style={styles.rightBlock}>
                            <Text style={styles.dateLabel}>Latest Measurement</Text>
                            <Text style={styles.dateValue}>{item.date}</Text>
                            <View style={styles.statusPill}>
                                <Text style={styles.statusText}>Good</Text>
                            </View>
                        </View>
                    </View>
                </View>
            ))}
        </View>
    );
}

const GREEN_BG = "#E8F8ED";
const GREEN_TXT = "#2F9B48";

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#fff",
        paddingHorizontal: responsiveWidth(4),
        paddingTop: responsiveHeight(2),
    },

    /* OUTER CARD */
    card: {
        backgroundColor: "#fff",
        borderRadius: responsiveWidth(3.5),
        borderWidth: 1.2,
        borderColor: "#BAD5EA",
        paddingHorizontal: responsiveWidth(4),
        paddingTop: responsiveHeight(2),
        paddingBottom: responsiveHeight(2.2),
        marginBottom: responsiveHeight(2),
    },

    /* HEADER */
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },
    leftBlock: { flexShrink: 1 },
    title: {
        marginTop: responsiveHeight(0.8),
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(2),
        color: "#333",
    },
    subTitle: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.5),
        color: "#8A8A8A",
        marginTop: responsiveHeight(0.3),
    },
    rightBlock: { alignItems: "flex-end" },
    dateLabel: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.5),
        color: "#8A8A8A",
    },
    dateValue: {
        fontFamily: "Poppins-Medium",
        fontSize: responsiveFontSize(1.6),
        color: "#333",
        marginTop: responsiveHeight(0.2),
        marginBottom: responsiveHeight(0.6),
    },
    statusPill: {
        backgroundColor: GREEN_BG,
        paddingHorizontal: responsiveWidth(3.6),
        paddingVertical: responsiveHeight(0.6),
        borderRadius: responsiveWidth(5),
        alignSelf: "flex-end",
    },
    statusText: {
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(1.7),
        color: GREEN_TXT,
    },
});
