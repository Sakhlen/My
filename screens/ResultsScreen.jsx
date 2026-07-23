// screens/ResultsScreen.js
import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import MaterialIcon from "react-native-vector-icons/MaterialCommunityIcons";
import DropDownRC from "../assets/svgs/DropdownRC";
import { Download } from "../assets/svgs/MenuSVGS";
import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from "react-native-responsive-dimensions";

// Import SVG component
import PencilsSVG from "../assets/svgs/PencilsSVG";

export default function ResultsScreen() {
    const [exam] = useState("First Semester Examination");

    const subjects = [
        { name: "English", grade: "A+" },
        { name: "Reading", grade: "A+" },
        { name: "Dictation", grade: "A+" },
        { name: "Maths", grade: "A+" },
        { name: "EVS", grade: "A+" },
        { name: "Recitation / Singing", grade: "B" },
        { name: "Drawing / Colouring", grade: "A" },
        { name: "Story Telling", grade: "A" },
    ];

    const gradeScale = [
        { grade: "A+", range: "90+" },
        { grade: "A", range: "80–89" },
        { grade: "B", range: "70–79" },
        { grade: "C", range: "60–69" },
        { grade: "D", range: "45–59" },
        { grade: "E", range: "35–44" },
    ];

    // aspect ratio of SVG (height / width)
    const aspectRatio = 262 / 254;

    return (
        <View style={styles.screen}>
            <LinearGradient
                colors={["#EE6F23", "#E42320"]}
                start={{ x: 0.2, y: 0 }}
                end={{ x: 0.8, y: 1 }}
                style={styles.card}
            >

                {/* Top controls: pill + download */}
                <View style={styles.topRow}>
                    <View style={styles.pill}>
                        <Text style={styles.pillText}>{exam}</Text>
                        <DropDownRC
                            size={responsiveFontSize(2.2)}
                        />
                    </View>
                    <TouchableOpacity activeOpacity={0.7}>
                        <Download
                            size={responsiveFontSize(2.2)}
                            color="#fff"
                        />
                    </TouchableOpacity>
                </View>

                {/* Table header */}
                <View style={styles.tableHeader}>
                    <Text style={[styles.headerCell, styles.headerSubject]}>
                        Subject
                    </Text>
                    <Text style={[styles.headerCell, styles.headerGrade]}>
                        Grades
                    </Text>
                </View>

                {/* Table rows */}
                {subjects.map((row) => (
                    <View key={row.name} style={styles.tableRow}>
                        <Text style={[styles.cell, styles.subjectCell]} numberOfLines={1}>
                            {row.name}
                        </Text>
                        <Text style={[styles.cell, styles.gradeCell]}>{row.grade}</Text>
                    </View>
                ))}

                {/* Divider */}
                <View style={styles.divider} />

                {/* Grade scale */}
                <View style={styles.scaleWrap}>
                    {/* Row 1: Grade titles */}
                    <View style={styles.scaleRow}>
                        <Text style={[styles.scaleHead, { width: responsiveWidth(15), textAlign: "center" }]}>
                            Grade
                        </Text>
                        {gradeScale.map((g) => (
                            <Text
                                key={g.grade}
                                style={[styles.scaleHead, { flex: 1, textAlign: "center" }]}
                            >
                                {g.grade}
                            </Text>
                        ))}
                    </View>

                    {/* Row 2: % values */}
                    <View style={styles.scaleRow}>
                        <Text style={[styles.scaleHead, { width: responsiveWidth(15), textAlign: "center" }]}>
                            %
                        </Text>
                        {gradeScale.map((g) => (
                            <Text
                                key={g.range}
                                style={[styles.scaleValue, { flex: 1, textAlign: "center" }]}
                            >
                                {g.range}
                            </Text>
                        ))}
                    </View>
                </View>

                {/* Pencil + Crayon SVG */}
                <View style={styles.svgWrap}>
                    <PencilsSVG
                        width={responsiveWidth(76)}
                        height={responsiveWidth(76) * aspectRatio}
                    />
                </View>
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        paddingHorizontal: responsiveWidth(5),
        paddingTop: responsiveHeight(1),
        paddingBottom: responsiveHeight(2),
    },
    card: {
        borderRadius: responsiveWidth(5),
        padding: responsiveHeight(2),
        overflow: "hidden",
        position: "relative",

        // 💡 Shadow (for both iOS + Android)
        shadowColor: "#000000",
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5, // Android shadow depth
    },

    topRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: responsiveHeight(1),
    },
    pill: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: responsiveWidth(3),
        height: responsiveHeight(4),
        borderRadius: responsiveHeight(2),
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.6)",
        backgroundColor: "rgba(255,255,255,0.12)",
    },
    pillText: {
        color: "#fff",
        fontSize: responsiveFontSize(1.6),
        fontFamily: "Poppins-Medium",
        marginRight: responsiveWidth(1),
    },

    /* ===== Table Layout ===== */
    tableHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: responsiveHeight(2),
        marginBottom: responsiveHeight(1),
    },
    headerCell: {
        color: "#fff",
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(1.6),
    },
    headerSubject: { flex: 3, textAlign: "left" },
    // headerGrade: { flex: 1, textAlign: "left" },
    headerGrade: {
        flex: 1,
        textAlign: "left",
        marginLeft: responsiveWidth(-69), // 👈 shift header left
    },

    gradeCell: {
        flex: 1,
        textAlign: "left",
        fontFamily: "Poppins-SemiBold",
        marginLeft: responsiveWidth(-69), // 👈 shift values left
    },

    tableRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: responsiveHeight(0.5),
    },
    cell: {
        color: "#fff",
        fontSize: responsiveFontSize(1.7),
        fontFamily: "Poppins-Regular",
    },
    subjectCell: {
        flex: 3,
        paddingRight: responsiveWidth(2),
    },
    // gradeCell: {
    //     flex: 1,
    //     textAlign: "left",
    //     fontFamily: "Poppins-SemiBold",
    // },

    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: "rgba(255,255,255,0.8)",
        marginVertical: responsiveHeight(1.5),
    },

    /* ==== Grade Scale ==== */
    scaleWrap: {
        marginTop: responsiveHeight(1),
        marginBottom: responsiveHeight(1),
    },
    scaleRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: responsiveHeight(0.5),
    },
    scaleHead: {
        color: "#fff",
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(1.5),
    },
    scaleValue: {
        color: "#fff",
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.6),
    },

    svgWrap: {
        position: "absolute",
        right: responsiveWidth(-10), // 👈 move it a bit right (was -4)
        bottom: responsiveHeight(11), // you can tweak this if needed
        opacity: 0.95,
    },

});
