import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Modal,
    Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // ✅ safer
import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from "react-native-responsive-dimensions";
import { useNavigation } from "@react-navigation/native";

import FilterScreen from "./FilterScreen";
import { FilterIcon } from "../assets/svgs/NotificationSVGS";
import BackButton from "../assets/svgs/Backbutton";

const NotificationsDC = () => {
    const [showFilter, setShowFilter] = useState(false);
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
            <StatusBar backgroundColor="#fff" barStyle="dark-content" />

            {/* Header */}
            <View style={styles.headerWrapper}>
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() =>
                            navigation.reset({
                                index: 0,
                                routes: [{ name: "NonAcademicMain" }],
                            })
                        }
                        style={styles.backRow}
                    >
                        <BackButton size={responsiveWidth(6)} color="#000" />
                        <Text style={styles.headerTitle}>Notification</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.headerLine} />
            </View>

            {/* Scrollable Content */}
            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ paddingBottom: responsiveHeight(12) }}
            >
                {/* Today Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Today</Text>
                    <TouchableOpacity
                        style={styles.filterBtn}
                        onPress={() => setShowFilter(true)}
                    >
                        <Text style={styles.filterText}>Filter</Text>
                        <FilterIcon size={responsiveWidth(5)} color="#000" />
                    </TouchableOpacity>
                </View>

                <View style={{ marginBottom: responsiveHeight(1.5) }} />

                {/* 🔴 Unread Notification */}
                <View style={[styles.card, styles.unreadCard]}>
                    <View style={styles.labelRow}>
                        <View style={styles.redDot} />
                        <View style={styles.labelYellow}>
                            <Text style={styles.labelTextBlack}>
                                Class notification
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.cardTitle}>Christmas Celebration</Text>
                    <Text style={styles.cardDesc}>
                        Please make children in warm red theme dress for the
                        event.
                    </Text>
                    <Text style={styles.timeText}>10:37 AM</Text>
                </View>

                {/* ✅ Read Notification */}
                <View style={[styles.card, styles.readCard]}>
                    <View style={styles.labelRow}>
                        <View style={styles.labelYellow}>
                            <Text style={styles.labelTextBlack}>
                                Class notification
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.cardTitle}>Sports Meet</Text>
                    <Text style={styles.cardDesc}>
                        Annual sports meet practice will start from tomorrow
                        evening.
                    </Text>
                    <Text style={styles.timeText}>09:10 AM</Text>
                </View>

                {/* Yesterday Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Yesterday</Text>
                </View>

                <View style={{ marginBottom: responsiveHeight(1.5) }} />

                {/* 🔴 Unread Fee Payment Notification */}
                <View style={[styles.card, styles.unreadCard]}>
                    <View style={styles.labelRow}>
                        <View style={styles.redDot} />
                        <View style={styles.labelYellow}>
                            <Text style={styles.labelTextBlack}>
                                Fee payment
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.cardTitle}>Fee payment</Text>
                    <Text style={styles.cardDesc}>
                        Make sure to pay the fee by the due date December 14,
                        2015, to avoid a penalty of ₹200.
                    </Text>
                    <Text style={styles.linkText}>Pay now</Text>
                    <Text style={styles.timeText}>10:37 AM</Text>
                </View>

                {/* 12 December, 2025 Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>12 December, 2025</Text>
                </View>

                <View style={{ marginBottom: responsiveHeight(1.5) }} />

                {/* 🔴 Unread Notifications */}
                <View style={[styles.card, styles.unreadCard]}>
                    <View style={styles.labelRow}>
                        <View style={styles.redDot} />
                        <View style={styles.labelYellow}>
                            <Text style={styles.labelTextBlack}>
                                Class notification
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.cardTitle}>Christmas Celebration</Text>
                    <Text style={styles.cardDesc}>
                        Please make children wear red theme dress for the event.
                    </Text>
                    <Text style={styles.timeText}>11:15 AM</Text>
                </View>

                <View style={[styles.card, styles.unreadCard]}>
                    <View style={styles.labelRow}>
                        <View style={styles.redDot} />
                        <View style={styles.labelYellow}>
                            <Text style={styles.labelTextBlack}>
                                Class notification
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.cardTitle}>Holiday Announcement</Text>
                    <Text style={styles.cardDesc}>
                        School will remain closed tomorrow due to local festival.
                    </Text>
                    <Text style={styles.timeText}>11:15 AM</Text>
                </View>
            </ScrollView>

            {/* Filter Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={showFilter}
                onRequestClose={() => setShowFilter(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <FilterScreen onClose={() => setShowFilter(false)} />
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: "#fff" },

    headerWrapper: {
        backgroundColor: "#fff",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: responsiveWidth(4),
        paddingVertical: responsiveHeight(1.5),
    },
    backRow: { flexDirection: "row", alignItems: "center" },
    headerTitle: {
        fontSize: responsiveFontSize(2.3),
        fontFamily: "Poppins-SemiBold",
        color: "#000",
        marginLeft: responsiveWidth(3),
    },
    headerLine: { height: 1, backgroundColor: "#E0E0E0", width: "100%" },

    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: responsiveWidth(4),
        marginTop: responsiveHeight(2),
    },
    sectionTitle: {
        fontSize: responsiveFontSize(2),
        fontFamily: "Poppins-Medium",
        color: "#444",
    },
    filterBtn: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#E0E0E0",
        borderRadius: responsiveWidth(5),
        paddingHorizontal: responsiveWidth(3),
        paddingVertical: responsiveHeight(0.6),
        backgroundColor: "transparent",
    },
    filterText: {
        fontSize: responsiveFontSize(1.8),
        marginRight: responsiveWidth(1),
        color: "#000",
        fontFamily: "Poppins-Regular",
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: responsiveWidth(3),
        padding: responsiveWidth(4),
        marginHorizontal: responsiveWidth(4),
        marginBottom: responsiveHeight(2),
    },
    unreadCard: {
        elevation: 6,
        shadowColor: "#FF9800",
        shadowOpacity: 0.65,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 3 },
    },
    readCard: {
        borderWidth: 1,
        borderColor: "#E6E6E6",
        elevation: 0,
        shadowOpacity: 0,
    },
    labelRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: responsiveHeight(1),
    },
    redDot: {
        width: responsiveWidth(2),
        height: responsiveWidth(2),
        borderRadius: responsiveWidth(1.25),
        backgroundColor: "red",
        marginRight: responsiveWidth(2),
    },
    labelYellow: {
        backgroundColor: "#FFE4BC",
        paddingHorizontal: responsiveWidth(3),
        paddingVertical: responsiveHeight(0.6),
        borderRadius: responsiveWidth(4),
    },
    labelTextBlack: {
        fontSize: responsiveFontSize(1.6),
        color: "#000",
        fontFamily: "Poppins-Regular",
    },
    cardTitle: {
        fontSize: responsiveFontSize(2),
        fontFamily: "Poppins-SemiBold",
        color: "#000",
        marginBottom: responsiveHeight(0.5),
    },
    cardDesc: {
        fontSize: responsiveFontSize(1.8),
        fontFamily: "Poppins-Regular",
        color: "#555",
        marginBottom: responsiveHeight(1),
    },
    linkText: {
        fontSize: responsiveFontSize(1.8),
        fontFamily: "Poppins-Medium",
        color: "#2979FF",
        marginBottom: responsiveHeight(1),
        textDecorationLine: "underline",
    },
    timeText: {
        fontSize: responsiveFontSize(1.6),
        fontFamily: "Poppins-Regular",
        color: "#999",
        alignSelf: "flex-end",
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.3)",
        justifyContent: "flex-end",
    },
    modalContent: {
        backgroundColor: "#fff",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        maxHeight: "90%",
    },
});

export default NotificationsDC;
