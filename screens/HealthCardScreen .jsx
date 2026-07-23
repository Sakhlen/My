// components/Results.js
import React, { useState } from "react";
import { View, Text, StyleSheet, Platform, TouchableOpacity } from "react-native";
import MaterialIcon from "react-native-vector-icons/MaterialCommunityIcons";
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from "react-native-responsive-dimensions";
import { DD, Health, Eye } from "../assets/svgs/DD"
import Modal from "react-native-modal";
import { Cross, ShareBtn, Download } from "../assets/svgs/MenuSVGS";
import { DownloadBtn } from "../assets/svgs/Download";

export default function ResultsScreen() {
    // ADDED: modal control
    const [visibleModal, setVisibleModal] = useState(null); // "health" | "eye" | null
    const openHealth = () => setVisibleModal("health");
    const openEye = () => setVisibleModal("eye");
    const closeModal = () => setVisibleModal(null);

    return (
        <View style={styles.screen}>

            {/* DROPDOWN BUTTON */}
            <TouchableOpacity style={styles.dropdown}>
                <Text style={styles.dropdownText}>All</Text>
                <DD size={20} color="#333" />
            </TouchableOpacity>

            {/* HEALTH REPORT CARD */}
            <View style={styles.card}>
                <View style={styles.headerRow}>
                    {/* LEFT */}
                    <View style={styles.leftBlock}>
                        <Health
                            size={responsiveFontSize(3)}
                            color="#FF7F50"
                        />
                        <Text style={styles.title}>Health report</Text>
                        <Text style={styles.subTitle}>Age 4 Year 9 Months 2 Days</Text>
                    </View>

                    {/* RIGHT */}
                    <View style={styles.rightBlock}>
                        <Text style={styles.dateLabel}>Latest Measurement</Text>
                        <Text style={styles.dateValue}>28 November 2025</Text>
                        <View style={styles.statusPill}>
                            <Text style={styles.statusText}>Good</Text>
                        </View>
                    </View>
                </View>

                {/* BLUE DIVIDER */}
                <View style={styles.blueDivider} />

                {/* INNER WRAPPER WITH SHADOW */}
                <View style={styles.innerWrapper}>
                    <View style={styles.innerCard}>
                        <View style={styles.row}>
                            <Text style={styles.label}>WT <Text style={styles.bold}>6.7kg</Text></Text>
                            <Text style={styles.label}>HT <Text style={styles.bold}>72cm</Text></Text>
                            <Text style={styles.label}>BMI <Text style={styles.bold}>11.7</Text></Text>
                        </View>
                    </View>
                </View>

                {/* tappable overlay — preserves your UI but makes the whole card clickable */}
                <TouchableOpacity style={StyleSheet.absoluteFill} activeOpacity={1} onPress={openHealth} />
            </View>

            {/* EYE REPORT CARD */}
            <View style={styles.card}>
                <View style={styles.headerRow}>
                    {/* LEFT */}
                    <View style={styles.leftBlock}>
                        <Eye
                            size={responsiveFontSize(3)}
                            color="#FF7F50"
                        />
                        <Text style={styles.title}>Eye report</Text>
                        <Text style={styles.subTitle}>Age 4 Year 9 Months 2 Days</Text>
                    </View>

                    {/* RIGHT */}
                    <View style={styles.rightBlock}>
                        <Text style={styles.dateLabel}>Latest Measurement</Text>
                        <Text style={styles.dateValue}>29 November 2025</Text>
                        <View style={styles.statusPill}>
                            <Text style={styles.statusText}>Good</Text>
                        </View>
                    </View>
                </View>

                {/* BLUE DIVIDER */}
                <View style={styles.blueDivider} />

                {/* INNER WRAPPER WITH SHADOW */}
                <View style={styles.innerWrapper}>
                    <View style={styles.innerCard}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Left <Text style={styles.bold}>6.7kg</Text></Text>
                            <Text style={styles.label}>Right <Text style={styles.bold}>72cm</Text></Text>
                        </View>
                    </View>
                </View>

                {/* tappable overlay */}
                <TouchableOpacity style={StyleSheet.absoluteFill} activeOpacity={1} onPress={openEye} />
            </View>

            {/* HEALTH REPORT CARD */}
            <View style={styles.card}>
                <View style={styles.headerRow}>
                    {/* LEFT */}
                    <View style={styles.leftBlock}>
                        <Health
                            size={responsiveFontSize(3)}
                            color="#FF7F50"
                        />
                        <Text style={styles.title}>Health report</Text>
                        <Text style={styles.subTitle}>Age 4 Year 9 Months 2 Days</Text>
                    </View>

                    {/* RIGHT */}
                    <View style={styles.rightBlock}>
                        <Text style={styles.dateLabel}>Latest Measurement</Text>
                        <Text style={styles.dateValue}>28 November 2025</Text>
                        <View style={styles.statusPill}>
                            <Text style={styles.statusText}>Good</Text>
                        </View>
                    </View>
                </View>

                {/* BLUE DIVIDER */}
                <View style={styles.blueDivider} />

                {/* INNER WRAPPER WITH SHADOW */}
                <View style={styles.innerWrapper}>
                    <View style={styles.innerCard}>
                        <View style={styles.row}>
                            <Text style={styles.label}>WT <Text style={styles.bold}>6.7kg</Text></Text>
                            <Text style={styles.label}>HT <Text style={styles.bold}>72cm</Text></Text>
                            <Text style={styles.label}>BMI <Text style={styles.bold}>11.7</Text></Text>
                        </View>
                    </View>
                </View>

                {/* tappable overlay */}
                <TouchableOpacity style={StyleSheet.absoluteFill} activeOpacity={1} onPress={openHealth} />
            </View>

            {/* EYE REPORT CARD */}
            <View style={styles.card}>
                <View style={styles.headerRow}>
                    {/* LEFT */}
                    <View style={styles.leftBlock}>
                        <Eye
                            size={responsiveFontSize(3)}
                            color="#FF7F50"
                        />
                        <Text style={styles.title}>Eye report</Text>
                        <Text style={styles.subTitle}>Age 4 Year 9 Months 2 Days</Text>
                    </View>

                    {/* RIGHT */}
                    <View style={styles.rightBlock}>
                        <Text style={styles.dateLabel}>Latest Measurement</Text>
                        <Text style={styles.dateValue}>29 November 2025</Text>
                        <View style={styles.statusPill}>
                            <Text style={styles.statusText}>Good</Text>
                        </View>
                    </View>
                </View>

                {/* BLUE DIVIDER
                <View style={styles.blueDivider} /> */}

                {/* INNER WRAPPER WITH SHADOW
                <View style={styles.innerWrapper}>
                    <View style={styles.innerCard}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Left <Text style={styles.bold}>6.7kg</Text></Text>
                            <Text style={styles.label}>Right <Text style={styles.bold}>72cm</Text></Text>
                        </View>
                    </View>
                </View> */}

                {/* tappable overlay */}
                <TouchableOpacity style={StyleSheet.absoluteFill} activeOpacity={1} onPress={openEye} />
            </View>

            {/* HEALTH REPORT CARD */}
            <View style={styles.card}>
                <View style={styles.headerRow}>
                    {/* LEFT */}
                    <View style={styles.leftBlock}>
                        <Health
                            size={responsiveFontSize(3)}
                            color="#FF7F50"
                        />
                        <Text style={styles.title}>Health report</Text>
                        <Text style={styles.subTitle}>Age 4 Year 9 Months 2 Days</Text>
                    </View>

                    {/* RIGHT */}
                    <View style={styles.rightBlock}>
                        <Text style={styles.dateLabel}>Latest Measurement</Text>
                        <Text style={styles.dateValue}>28 November 2025</Text>
                        <View style={styles.statusPill}>
                            <Text style={styles.statusText}>Good</Text>
                        </View>
                    </View>
                </View>

                {/* BLUE DIVIDER */}
                <View style={styles.blueDivider} />

                {/* INNER WRAPPER WITH SHADOW */}
                <View style={styles.innerWrapper}>
                    <View style={styles.innerCard}>
                        <View style={styles.row}>
                            <Text style={styles.label}>WT <Text style={styles.bold}>6.7kg</Text></Text>
                            <Text style={styles.label}>HT <Text style={styles.bold}>72cm</Text></Text>
                            <Text style={styles.label}>BMI <Text style={styles.bold}>11.7</Text></Text>
                        </View>
                    </View>
                </View>

                {/* tappable overlay */}
                <TouchableOpacity style={StyleSheet.absoluteFill} activeOpacity={1} onPress={openHealth} />
            </View>

            {/* EYE REPORT CARD */}
            <View style={styles.card}>
                <View style={styles.headerRow}>
                    {/* LEFT */}
                    <View style={styles.leftBlock}>
                        <Eye
                            size={responsiveFontSize(3)}
                            color="#FF7F50"
                        />
                        <Text style={styles.title}>Eye report</Text>
                        <Text style={styles.subTitle}>Age 4 Year 9 Months 2 Days</Text>
                    </View>

                    {/* RIGHT */}
                    <View style={styles.rightBlock}>
                        <Text style={styles.dateLabel}>Latest Measurement</Text>
                        <Text style={styles.dateValue}>29 November 2025</Text>
                        <View style={styles.statusPill}>
                            <Text style={styles.statusText}>Good</Text>
                        </View>
                    </View>
                </View>

                {/* BLUE DIVIDER
                <View style={styles.blueDivider} /> */}

                {/* INNER WRAPPER WITH SHADOW
                <View style={styles.innerWrapper}>
                    <View style={styles.innerCard}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Left <Text style={styles.bold}>6.7kg</Text></Text>
                            <Text style={styles.label}>Right <Text style={styles.bold}>72cm</Text></Text>
                        </View>
                    </View>
                </View> */}

                {/* tappable overlay */}
                <TouchableOpacity style={StyleSheet.absoluteFill} activeOpacity={1} onPress={openEye} />
            </View>

            {/* ---------------- HEALTH MODAL ---------------- */}
            <Modal
                isVisible={visibleModal === "health"}
                onBackdropPress={closeModal}
                onBackButtonPress={closeModal}
                onSwipeComplete={closeModal}
                swipeDirection="down"
                animationIn="slideInUp"
                animationOut="slideOutDown"
                animationInTiming={400}   // ✅ slower slide up
                animationOutTiming={400}  // ✅ slower slide down
                backdropColor="transparent"   // ✅ make backdrop fully transparent
                backdropOpacity={0}           // ✅ remove any dimming
                style={styles.modal}
                propagateSwipe
            >
                <View style={styles.modalContent}>
                    <View style={styles.modalGrabber} />
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Measurement Details</Text>
                        <TouchableOpacity onPress={closeModal} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                            <Cross size={22} color="#333" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.divider} />

                    {/* FIRST CARD IN MODAL - includes icon and date and blue border */}
                    <View style={[styles.modalCard, styles.modalCardWithIcon]}>
                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
                            <View style={{ flexDirection: "row", alignItems: "center" }}>
                                <Health size={responsiveFontSize(2.6)} color="#FF7F50" />
                                <View style={{ marginLeft: 10 }}>
                                    <Text style={styles.reportTitle}>Health report</Text>
                                    <Text style={styles.reportSub}>Age 4 Year 9 Months 2 Days</Text>
                                </View>
                            </View>

                            <View style={{ alignItems: "flex-end" }}>
                                <Text style={styles.modalSub}>Latest Measurement</Text>
                                <Text style={styles.modalDate}>28 November 2025</Text>
                                <View style={styles.statusPillSmall}>
                                    <Text style={styles.statusText}>Good</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* DETAILS: Height + BMI grouped in one card */}
                    <View style={styles.detailsCard}>
                        <Text style={styles.detailsHeading}>Height based on age</Text>
                        <Text style={styles.detailsText}>Height below the minimum limit for a child of the same age</Text>

                        <Text style={styles.detailsHeading}>Body Mass Index (BMI)</Text>
                        <Text style={styles.detailsText}>2 - Undernutrition (wasted)</Text>
                    </View>

                    {/* Weight card (separate) */}
                    <View style={[styles.detailsCard, { marginBottom: responsiveHeight(2) }]}>
                        <Text style={styles.detailsHeading}>Weight based on Age</Text>
                        <Text style={styles.detailsText}>Weight exceeds the maximum limit for a child of the same age</Text>
                    </View>

                    {/* Recommendation card */}
                    <View style={styles.recommendation}>
                        <Text style={styles.recTitle}>✓ Recommendation</Text>
                        <Text style={styles.recText}>
                            Ensure that you continue to provide age-appropriate nutrition and visit the Posyandu
                            regularly to monitor your baby’s/toddler’s health. If any health concerns arise,
                            promptly take your baby/toddler to the Puskesmas for a doctor’s examination.
                        </Text>
                    </View>
                </View>
            </Modal>

            {/* ---------------- EYE MODAL ---------------- */}
            <Modal
                isVisible={visibleModal === "eye"}
                onBackdropPress={closeModal}
                onBackButtonPress={closeModal}
                onSwipeComplete={closeModal}
                swipeDirection="down"
                animationIn="slideInUp"
                animationOut="slideOutDown"
                animationInTiming={400}   // ✅ slower slide up
                animationOutTiming={400}  // ✅ slower slide down
                backdropColor="transparent"   // ✅ make backdrop fully transparent
                backdropOpacity={0}           // ✅ remove any dimming
                style={styles.modal}
                propagateSwipe
            >
                <View style={styles.modalContent}>
                    <View style={styles.modalGrabber} />
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Eye report</Text>
                        <TouchableOpacity onPress={closeModal} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                            <Cross name="close" size={22} color="#333" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.divider} />

                    {/* FIRST CARD IN MODAL */}
                    <View style={[styles.modalCard, styles.modalCardWithIcon]}>
                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
                            <View style={{ flexDirection: "row", alignItems: "center" }}>
                                <Eye size={responsiveFontSize(2.6)} color="#FF7F50" />
                                <View style={{ marginLeft: 10 }}>
                                    <Text style={styles.reportTitle}>Eye report</Text>
                                    <Text style={styles.reportSub}>Age 4 Year 9 Months 2 Days</Text>
                                </View>
                            </View>

                            <View style={{ alignItems: "flex-end" }}>
                                <Text style={styles.modalSub}>Latest Measurement</Text>
                                <Text style={styles.modalDate}>29 November 2025</Text>
                                <View style={styles.statusPillSmall}>
                                    <Text style={styles.statusText}>Good</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Eye Details card (table-like) */}
                    <View style={styles.detailsCard}>
                        <Text style={styles.eyeBigNormal}>✓ Normal</Text>

                        <View style={styles.eyeHeaderRow}>
                            <Text style={[styles.eyeHeaderCell, { flex: 2 }]}></Text>
                            <Text style={styles.eyeHeaderCell}>RIGHT</Text>
                            <Text style={styles.eyeHeaderCell}>LEFT</Text>
                        </View>

                        {[
                            ["Sperical power SPH", "0.00", "0.00"],
                            ["Cylindrical power CYL", "0.00", "0.00"],
                            ["Axis 0–180", "0.00", "-0.00"],
                            ["Addl Power", "+0.00", "0.00"],
                            ["Pupil Distance PD", "33.5", "0.00"],
                        ].map(([label, right, left], i) => (
                            <View key={i} style={styles.eyeRow}>
                                <Text style={[styles.eyeLabel, { flex: 2 }]}>{label}</Text>
                                <Text style={styles.eyeRight}>{right}</Text>
                                <Text style={styles.eyeLeft}>{left}</Text>
                            </View>
                        ))}
                    </View>

                    <Text style={styles.noteText}>
                        Just wanted to let you know that the kids’ health is great, happy, active, and thriving!
                    </Text>

                    {/* Buttons aligned to right (Share / Download) */}
                    <View style={styles.buttonRow}>
                        <View style={{ flex: 1 }} />
                        <TouchableOpacity style={[styles.actionButton, { marginRight: 8 }]}>
                            <ShareBtn size={18} color="grey" />
                            <Text style={styles.buttonText}>Share</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton}>
                            <DownloadBtn size={18} color="#333" />
                            <Text style={styles.buttonText}>Download the report</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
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

    /* DROPDOWN */
    dropdown: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        borderWidth: 1,
        borderColor: "#DDD",
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 6,
        marginBottom: responsiveHeight(2),
    },
    dropdownText: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.7),
        color: "#333",
        marginRight: 4,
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

    /* BLUE DIVIDER */
    blueDivider: {
        height: 1,
        backgroundColor: "#BAD5EA",
        marginTop: responsiveHeight(1.4),
        marginBottom: responsiveHeight(1.2),
    },

    /* INNER WRAPPER WITH SHADOW */
    innerWrapper: {
        borderRadius: responsiveWidth(3),
        backgroundColor: "transparent",
        ...Platform.select({
            ios: {
                shadowColor: "#F5A623",
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.15,
                shadowRadius: 10,
            },
            android: {
                elevation: 6,
                shadowColor: "#F5A623",
            },
        }),
    },
    innerCard: {
        backgroundColor: "#fff",
        borderRadius: responsiveWidth(3),
        paddingHorizontal: responsiveWidth(4),
        paddingVertical: responsiveHeight(1.8),
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    label: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.65),
        color: "#333",
    },
    bold: {
        fontFamily: "Poppins-SemiBold",
        color: "#333",
    },

    /* MODAL */
    modal: {
        justifyContent: "flex-end",
        margin: 0,
    },
    modalContent: {
        backgroundColor: "#fff",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: responsiveWidth(5),
        maxHeight: "88%",
    },
    modalGrabber: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: "#D8D8D8",
        alignSelf: "center",
        marginBottom: responsiveHeight(1),
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: responsiveHeight(1),
    },
    modalTitle: {
        fontSize: responsiveFontSize(2),
        fontFamily: "Poppins-SemiBold",
        color: "#333",
    },
    divider: {
        height: 1,
        backgroundColor: "#E6EEF6",
        marginBottom: responsiveHeight(1.2),
    },

    modalCard: {
        borderWidth: 1,
        borderColor: "#BAD5EA",
        borderRadius: 12,
        padding: responsiveWidth(3.5),
        marginBottom: responsiveHeight(1.8),
        backgroundColor: "#fff",
    },
    modalCardWithIcon: {
        // ensures it visually matches the top card in your screenshot (border blue)
        borderColor: "#BAD5EA",
    },
    reportTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(1.9),
        color: "#333",
    },
    reportSub: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.5),
        color: "#8A8A8A",
        marginTop: 2,
    },
    modalSub: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.2),
        color: "#8A8A8A",
    },
    modalDate: {
        fontFamily: "Poppins-Medium",
        fontSize: responsiveFontSize(1.2),
        color: "#333",
        marginTop: 2,
        marginBottom: 6,
    },
    statusPillSmall: {
        backgroundColor: GREEN_BG,
        paddingHorizontal: responsiveWidth(3.2),
        paddingVertical: responsiveHeight(0.5),
        borderRadius: 50,
        alignSelf: "flex-end",
    },

    /* Details cards in modal */
    detailsCard: {
        borderWidth: 1,
        borderColor: "#BAD5EA",
        borderRadius: 12,
        padding: responsiveWidth(3.6),
        marginBottom: responsiveHeight(1.4),
        backgroundColor: "#fff",
    },
    detailsHeading: {
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(1.7),
        marginTop: responsiveHeight(0.8),
        color: "#333",
    },
    detailsText: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.5),
        color: "#555",
        marginTop: responsiveHeight(0.3),
    },

    /* Recommendation */
    recommendation: {
        backgroundColor: "#F9FAFB",
        padding: responsiveWidth(3.6),
        borderRadius: 12,
    },
    recTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(1.7),
        marginBottom: responsiveHeight(0.5),
        color: "#333",
    },
    recText: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.5),
        color: "#555",
        lineHeight: 20,
    },

    /* Eye Report Table */
    eyeBigNormal: {
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(2.1),
        color: "#333",
        marginBottom: responsiveHeight(0.8),
    },
    eyeHeaderRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: responsiveHeight(0.8),
    },
    eyeHeaderCell: {
        flex: 1,
        textAlign: "center",
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(1.4),
        color: "#8A8A8A",
    },
    eyeRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: responsiveHeight(0.6),
        alignItems: "center",
    },
    eyeLabel: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.5),
        color: "#333",
    },
    eyeRight: {
        flex: 1,
        textAlign: "center",
        fontFamily: "Poppins-Medium",
        fontSize: responsiveFontSize(1.5),
        color: "#333",
    },
    eyeLeft: {
        flex: 1,
        textAlign: "center",
        fontFamily: "Poppins-Medium",
        fontSize: responsiveFontSize(1.5),
        color: "#333",
    },

    /* Footer Note */
    noteText: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.5),
        color: "#555",
        marginVertical: responsiveHeight(1.4),
        textAlign: "left",
    },

    /* Buttons */
    buttonRow: {
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        marginTop: responsiveHeight(0.6),
    },
    actionButton: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#E6E6E6",
        borderRadius: 28,
        paddingHorizontal: responsiveWidth(4),
        paddingVertical: responsiveHeight(0.9),
        backgroundColor: "#fff",
    },
    buttonText: {
        marginLeft: 8,
        fontFamily: "Poppins-Medium",
        fontSize: responsiveFontSize(1.5),
        color: "#333",
    },
});
