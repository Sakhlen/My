// components/Results.js
import React from "react";
import { View, Text, StyleSheet, Platform, TouchableOpacity } from "react-native";
import MaterialIcon from "react-native-vector-icons/MaterialCommunityIcons";
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from "react-native-responsive-dimensions";
import Book from "../assets/svgs/Book"
import { DownloadBtn } from "../assets/svgs/Download";

export default function ResultsScreen() {
    return (
        <View style={styles.screen}>
            {/* OUTER CARD */}
            <View style={styles.card}>

                {/* HEADER */}
                <View style={styles.headerRow}>
                    {/* LEFT */}
                    <View style={styles.leftBlock}>
                        <Book
                            size={responsiveFontSize(3.6)}
                            color="#FF7F50"
                        />
                        <Text style={styles.bookName}>Book Name (Subject Name)</Text>
                    </View>

                    {/* RIGHT */}
                    <View style={styles.rightBlock}>
                        <Text style={styles.dateLabel}>Assessment Date</Text>
                        <Text style={styles.dateValue}>28 November 2025</Text>

                        <View style={styles.scorePill}>
                            <Text style={styles.scoreText}>4.5</Text>
                        </View>
                    </View>
                </View>

                {/* BLUE DIVIDER */}
                <View style={styles.blueDivider} />

                {/* INNER WRAPPER WITH SHADOW */}
                <View style={styles.innerWrapper}>
                    <View style={styles.innerCard}>
                        {/* ROW 1 */}
                        <View style={styles.row}>
                            <View style={styles.col}>
                                <Text style={styles.label} numberOfLines={1} ellipsizeMode="tail">Reading</Text>
                                <Text style={styles.value}>4.5</Text>
                            </View>
                            <View style={styles.col}>
                                <Text style={styles.label} numberOfLines={1} ellipsizeMode="tail">Pronunciation</Text>
                                <Text style={styles.value}>4.5</Text>
                            </View>
                            <View style={styles.col}>
                                <Text style={styles.label} numberOfLines={1} ellipsizeMode="tail">Pauses</Text>
                                <Text style={styles.value}>4.5</Text>
                            </View>
                            <View style={styles.col}>
                                <Text style={styles.label} numberOfLines={1} ellipsizeMode="tail">Expression</Text>
                                <Text style={styles.value}>4.5</Text>
                            </View>
                        </View>

                        {/* ROW 2 */}
                        <View style={styles.row}>
                            <View style={styles.col}>
                                <Text style={styles.label}>Understand</Text>
                                <Text style={styles.value}>4.5</Text>
                            </View>
                            <View style={[styles.col, { flex: 2, alignItems: "flex-start" }]}>
                                <Text style={styles.label}>Comments</Text>
                                <Text style={styles.comment}>
                                    Please focus more on punctuation and pauses...
                                    <Text style={styles.more}> more</Text>
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
                {/* Download Link */}
                <TouchableOpacity style={styles.downloadBtn}>
                    <Text style={styles.downloadText}>Download</Text>
                    <DownloadBtn size={18} color="#333" />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const GREEN_BG = "#E8F8ED";
const GREEN_TXT = "#2F9B48";

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#fff",
        paddingHorizontal: responsiveWidth(5),
        paddingTop: responsiveHeight(3),
    },

    /* OUTER CARD */
    card: {
        backgroundColor: "#fff",
        borderRadius: responsiveWidth(4),
        borderWidth: 1.2,
        borderColor: "#BAD5EA",
        paddingHorizontal: responsiveWidth(4),
        paddingTop: responsiveHeight(2),
        paddingBottom: responsiveHeight(2.2),
    },

    /* HEADER */
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },
    leftBlock: { flexShrink: 1 },
    bookName: {
        marginTop: responsiveHeight(1),
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(2),
        color: "#333",
    },
    rightBlock: { alignItems: "flex-end" },
    dateLabel: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.5),
        color: "#8A8A8A",
    },
    dateValue: {
        fontFamily: "Poppins-Medium",
        fontSize: responsiveFontSize(1.7),
        color: "#333",
        marginTop: responsiveHeight(0.2),
        marginBottom: responsiveHeight(0.6),
    },
    downloadBtn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-end",
        marginTop: 16,
    },
    downloadText: {
        fontSize: 13,
        color: "black",
        marginRight: 6,
        fontFamily: "Poppins-SemiBold",
    },
    scorePill: {
        backgroundColor: GREEN_BG,
        paddingHorizontal: responsiveWidth(3.6),
        paddingVertical: responsiveHeight(0.6),
        borderRadius: responsiveWidth(5),
        alignSelf: "flex-end",
    },
    scoreText: {
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(1.9),
        color: GREEN_TXT,
    },

    /* BLUE DIVIDER */
    blueDivider: {
        height: 1.2,
        backgroundColor: "#BAD5EA",
        marginTop: responsiveHeight(1.6),
        marginBottom: responsiveHeight(1.4),
    },

    /* INNER WRAPPER WITH SHADOW */
    innerWrapper: {
        borderRadius: responsiveWidth(3.5),
        backgroundColor: "transparent", // shadow only
        ...Platform.select({
            ios: {
                shadowColor: "#F5A623", // orange glow like screenshot
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.15,
                shadowRadius: 12,
            },
            android: {
                elevation: 8,
                shadowColor: "#F5A623",
            },
        }),
    },

    innerCard: {
        backgroundColor: "#fff",
        borderRadius: responsiveWidth(3.5),
        paddingHorizontal: responsiveWidth(4),
        paddingVertical: responsiveHeight(1.8),
    },

    row: {
        flexDirection: "row",
        marginBottom: responsiveHeight(1.2),
    },
    col: {
        flex: 1,
        alignItems: "center",
    },
    label: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.35),
        color: "#8A8A8A",
        marginBottom: responsiveHeight(0.5),
    },
    value: {
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(1.85),
        color: "#333",
    },
    comment: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.6),
        color: "#333",
    },
    more: {
        color: "#4A90E2",
        fontFamily: "Poppins-Medium",
    },
});
