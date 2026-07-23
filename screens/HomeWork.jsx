// HomeworkTimeline.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from "react-native-responsive-dimensions";

const DOT_SIZE = 12;

const subjects = [
    {
        title: "Mathematics",
        date: "Mar 12",
        dueDate: "Mar 14",
        instructions:
            "Solve the fraction sums from page 42 to 44 in your textbook. Don’t forget to draw and color pizza slices for practice!",
        attachment: "maths_module_1.pdf",
    },
    {
        title: "English",
        dueDate: "Mar 14",
        instructions: "Write all alphabets 10 times",
        attachment: "English_module_1.pdf",
    },
];

export default function HomeworkTimeline() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.heading}>Pending Homework</Text>

            {subjects.map((subj, i) => {
                const isLast = i === subjects.length - 1;
                return (
                    <View key={subj.title} style={styles.row}>
                        {/* Date */}
                        <View style={styles.dateColumn}>
                            {!!subj.date && <Text style={styles.dateText}>{subj.date}</Text>}
                        </View>

                        {/* Timeline */}
                        <View style={styles.timelineColumn}>
                            <View style={styles.dot} />
                            {!isLast && (
                                <View
                                    style={[
                                        styles.line,
                                        {
                                            bottom: -responsiveHeight(44), // adjusted to connect dots
                                        },
                                    ]}
                                />
                            )}
                        </View>

                        {/* Card */}
                        <View style={styles.cardColumn}>
                            <View style={styles.outerPinkCard}>
                                <Text style={styles.subjectTitle}>{subj.title}</Text>

                                <View style={styles.innerWhiteCard}>
                                    <View style={styles.dueRow}>
                                        <Text style={styles.dueDateText}>
                                            Due Date: {subj.dueDate}
                                        </Text>
                                    </View>

                                    <Text style={styles.smallTitle}>Instructions:</Text>
                                    <Text style={styles.bodyText}>{subj.instructions}</Text>

                                    <Text style={styles.smallTitle}>Attachments:</Text>
                                    <Text style={styles.attachment}>{subj.attachment}</Text>

                                    <TouchableOpacity style={styles.uploadBtn}>
                                        <Text style={styles.uploadBtnText}>Upload Homework</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </View>
                );
            })}

            {/* Homework Remarks Section */}
            <Text style={styles.heading}>Homework remarks</Text>
            <View style={styles.row}>
                {/* Date */}
                <View style={styles.dateColumn}>
                    <Text style={styles.dateText}>Mar 12</Text>
                </View>

                {/* Empty timeline column (no dot here) */}
                <View style={styles.timelineColumn} />

                {/* Card */}
                <View style={styles.cardColumn}>
                    <View style={styles.outerBlueCard}>
                        <View style={styles.innerWhiteCard}>
                            <Text style={styles.subjectTitle}>English</Text>
                            <Text style={styles.smallTitle}>Instructions:</Text>
                            <Text style={styles.bodyText}>Write all alphabets 10 times...</Text>
                        </View>

                        <Text style={styles.blackRemark}>Please make him practice P</Text>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingVertical: responsiveHeight(2),
        paddingHorizontal: responsiveWidth(5),
        backgroundColor: "#fff",
    },

    heading: {
        fontSize: responsiveFontSize(2.2),
        fontFamily: "Poppins-SemiBold",
        color: "#111",
        marginBottom: responsiveHeight(2),
    },

    row: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: responsiveHeight(3),
    },

    dateColumn: { width: 54, paddingTop: 2 },
    dateText: {
        fontSize: responsiveFontSize(1.9),
        fontFamily: "Poppins-SemiBold",
        color: "#111",
    },

    timelineColumn: {
        width: 26,
        alignItems: "center",
        position: "relative",
    },
    dot: {
        width: DOT_SIZE,
        height: DOT_SIZE,
        borderRadius: DOT_SIZE / 2,
        backgroundColor: "#f26522",
        zIndex: 2,
    },
    line: {
        position: "absolute",
        top: DOT_SIZE / 2, // start from center of dot
        width: 2,
        backgroundColor: "#f26522",
        zIndex: 1,
    },

    cardColumn: { flex: 1, marginLeft: responsiveWidth(2) },

    outerPinkCard: {
        backgroundColor: "#FFE3E6",
        borderRadius: 14,
        padding: responsiveWidth(3),
    },

    outerBlueCard: {
        backgroundColor: "#DBF8FF",
        borderRadius: 14,
        padding: responsiveWidth(3),
    },

    subjectTitle: {
        fontSize: responsiveFontSize(2),
        fontFamily: "Poppins-SemiBold",
        color: "black",
        marginBottom: responsiveHeight(1),
    },

    innerWhiteCard: {
        backgroundColor: "#fff",
        borderRadius: 10,
        paddingVertical: responsiveHeight(1.2),
        paddingHorizontal: responsiveWidth(3.5),
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
    },

    dueRow: { flexDirection: "row", justifyContent: "flex-end" },
    dueDateText: {
        fontSize: responsiveFontSize(1.6),
        color: "red",
        fontFamily: "Poppins-SemiBold",
    },

    smallTitle: {
        marginTop: responsiveHeight(1),
        marginBottom: responsiveHeight(0.4),
        fontSize: responsiveFontSize(1.8),
        color: "#222",
        fontFamily: "Poppins-SemiBold",
    },
    bodyText: {
        fontSize: responsiveFontSize(1.6),
        color: "#444",
        fontFamily: "Poppins-Regular",
        marginBottom: responsiveHeight(1),
    },
    attachment: {
        fontSize: responsiveFontSize(1.6),
        color: "#0066CC",
        textDecorationLine: "underline",
        fontFamily: "Poppins-Regular",
        marginBottom: responsiveHeight(1.4),
    },

    uploadBtn: {
        alignSelf: "flex-end",
        borderWidth: 1,
        borderColor: "#0B72E7",
        borderRadius: 22,
        paddingVertical: responsiveHeight(0.9),
        paddingHorizontal: responsiveWidth(4.5),
    },
    uploadBtnText: {
        fontSize: responsiveFontSize(1.6),
        color: "#0B72E7",
        fontFamily: "Poppins-SemiBold",
    },

    blackRemark: {
        marginTop: responsiveHeight(1),
        fontSize: responsiveFontSize(1.8),
        color: "#000",
        fontFamily: "Poppins-Regular",
    },
});
