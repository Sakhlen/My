// components/Results.js
import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
} from "react-native";
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from "react-native-responsive-dimensions";
import Modal from "react-native-modal";
import { Behaviour } from "../assets/svgs/DD";
import { Cross } from "../assets/svgs/MenuSVGS";

export default function ResultsScreen() {
    const [selectedAssessment, setSelectedAssessment] = useState(null);

    const assessments = [
        { id: 1, date: "29 November 2025" },
        { id: 2, date: "29 September 2025" },
        { id: 3, date: "29 December 2025" },
    ];

    const openModal = (item) => setSelectedAssessment(item);
    const closeModal = () => setSelectedAssessment(null);

    return (
        <View style={styles.screen}>
            {assessments.map((item, index) => (
                <TouchableOpacity
                    key={index}
                    style={styles.card}
                    activeOpacity={0.9}
                    onPress={() => openModal(item)}
                >
                    <View style={styles.headerRow}>
                        {/* LEFT */}
                        <View style={styles.leftBlock}>
                            <Behaviour
                                size={responsiveFontSize(3)}
                                color="#FF7F50"
                            />
                            <Text style={styles.title}>Behavioral Assessment</Text>
                            <Text style={styles.subTitle}>
                                Age 4 Year 9 Months 2 Days
                            </Text>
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
                </TouchableOpacity>
            ))}

            {/* MODAL */}
            <Modal
                isVisible={!!selectedAssessment}
                onBackdropPress={closeModal}
                onBackButtonPress={closeModal}
                onSwipeComplete={closeModal}
                swipeDirection="down"
                animationIn="slideInUp"
                animationOut="slideOutDown"
                animationInTiming={400}
                animationOutTiming={400}
                backdropColor="transparent"
                backdropOpacity={0}
                style={styles.modal}
                propagateSwipe
            >
                <View style={styles.modalContent}>
                    {/* GRABBER */}
                    <View style={styles.modalGrabber} />

                    {/* HEADER */}
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Behavioral Assessment</Text>
                        <TouchableOpacity
                            onPress={closeModal}
                            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        >
                            <Cross size={22} color="#333" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.divider} />

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <Text style={styles.modalDate}>
                            {selectedAssessment?.date}
                        </Text>
                        <Text style={styles.loremText}>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            Integer sed lorem nec nisi accumsan ultrices. Morbi
                            facilisis, eros et dignissim consequat, justo lorem
                            suscipit orci, ac convallis massa ipsum at leo. Sed
                            elementum justo id metus iaculis, vel sodales odio
                            accumsan. Aliquam erat volutpat. Aenean in nunc in purus
                            tincidunt bibendum. Cras euismod lorem vel tincidunt
                            feugiat. Donec mollis orci eget sapien imperdiet, id
                            commodo magna cursus. Praesent pharetra nisl ut magna
                            facilisis, et tincidunt leo tristique. Mauris gravida,
                            massa ut volutpat tempus, metus sapien tristique nulla,
                            ut facilisis risus urna a libero.
                        </Text>
                    </ScrollView>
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
        maxHeight: "85%",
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
    modalDate: {
        fontFamily: "Poppins-Medium",
        fontSize: responsiveFontSize(1.6),
        color: "#555",
        marginBottom: responsiveHeight(1.5),
    },
    loremText: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.6),
        color: "#333",
        lineHeight: 22,
    },
});
