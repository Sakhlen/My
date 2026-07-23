import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
    StatusBar,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from "react-native-responsive-dimensions";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native"; // ✅ navigation hook
import FilterModal from "./FilterModal";
import BackButton from "../assets/svgs/Backbutton";
import { FilterIcon, QR } from "../assets/svgs/NotificationSVGS";

const VirtualIdDC = () => {
    const [filterVisible, setFilterVisible] = useState(false);
    const navigation = useNavigation(); // ✅ get navigation

    return (
        <SafeAreaView style={styles.safeContainer}>
            <StatusBar backgroundColor="#fff" barStyle="dark-content" />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                stickyHeaderIndices={[0]}
                showsVerticalScrollIndicator={false}
            >
                {/* Sticky Header + Profile */}
                <View style={styles.stickyContainer}>
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity
                            onPress={() => navigation.reset({
                                index: 0,
                                routes: [{ name: "NonAcademicMain" }],   // ✅ replaces stack with Main
                            })}
                            style={styles.backButton}
                        >
                            <BackButton size={responsiveFontSize(3)} color="#000" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Virtual Card</Text>
                    </View>

                    {/* Student Profile Card */}
                    <View style={styles.profileCard}>
                        <Image
                            source={require("../assets/student.png")}
                            style={styles.profileImg}
                        />
                        <View style={{ marginLeft: responsiveWidth(3) }}>
                            <Text style={styles.studentName}>Aishwarya Rai</Text>
                            <Text style={styles.studentDetails}>
                                Roll No: 11   |   Class: JR kg
                            </Text>
                        </View>
                    </View>
                </View>

                {/* QR Card */}
                <View style={styles.qrCard}>
                    <Text style={styles.scanText}>
                        Scan below code to mark {"\n"}attendance{" "}
                        <Text style={{ color: "red" }}>OUT</Text>
                    </Text>

                    {/* Timer */}
                    <Text style={styles.timer}>⏱ 04min 23s</Text>

                    {/* ✅ Replace Image with your component, control size via props */}
                    <QR size={responsiveWidth(40)} />
                </View>


                {/* History Section */}
                <View style={styles.historyHeader}>
                    <Text style={styles.historyTitle}>
                        Check-in and Check-out History
                    </Text>
                    <TouchableOpacity
                        style={styles.filterBtn}
                        onPress={() => setFilterVisible(true)}
                    >
                        <Text style={styles.filterText}>Filter</Text>
                        <FilterIcon
                            size={responsiveFontSize(2)}
                            color="#000"
                        />
                    </TouchableOpacity>
                </View>

                {/* History Table */}
                <View style={styles.historyTable}>
                    <View style={styles.tableRow}>
                        <Text style={styles.tableHead}>Date</Text>
                        <Text style={[styles.tableHead, { color: "green" }]}>IN</Text>
                        <Text style={[styles.tableHead, { color: "red" }]}>OUT</Text>
                    </View>

                    <View style={styles.tableRow}>
                        <Text style={styles.tableCell}>6-JUN</Text>
                        <Text style={styles.tableCell}>09:15 AM</Text>
                        <Text style={styles.tableCell}>-</Text>
                    </View>

                    <View style={styles.tableRow}>
                        <Text style={styles.tableCell}>7-JUN</Text>
                        <Text style={styles.tableCell}>07:15 AM</Text>
                        <Text style={styles.tableCell}>07:15 AM</Text>
                    </View>

                    <View style={styles.tableRow}>
                        <Text style={styles.tableCell}>8-JUN</Text>
                        <Text style={styles.tableCell}>07:15 AM</Text>
                        <Text style={styles.tableCell}>07:15 AM</Text>
                    </View>

                    <View style={styles.tableRow}>
                        <Text style={styles.tableCell}>9-JUN</Text>
                        <Text style={styles.tableCell}>07:15 AM</Text>
                        <Text style={styles.tableCell}>07:15 AM</Text>
                    </View>

                    <View style={styles.tableRow}>
                        <Text style={styles.tableCell}>10-JUN</Text>
                        <Text style={styles.tableCell}>07:15 AM</Text>
                        <Text style={styles.tableCell}>07:15 AM</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Filter Modal */}
            <FilterModal
                isVisible={filterVisible}
                onClose={() => setFilterVisible(false)}
                onReset={() => {
                    console.log("Reset clicked");
                }}
                onApply={() => {
                    console.log("Apply clicked");
                    setFilterVisible(false);
                }}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeContainer: {
        flex: 1,
        backgroundColor: "#fff",
    },
    stickyContainer: {
        backgroundColor: "#fff",
        paddingBottom: responsiveHeight(1),
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: responsiveHeight(8),
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: responsiveWidth(4),
        paddingTop: responsiveHeight(2), // ✅ replaces StatusBar margin
        paddingBottom: responsiveHeight(1),
    },
    backButton: {
        marginRight: responsiveWidth(2),
    },
    headerTitle: {
        fontSize: responsiveFontSize(2.2),
        fontFamily: "Poppins-SemiBold",
        color: "#000",
    },
    profileCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        marginTop: responsiveHeight(2),
        marginHorizontal: responsiveWidth(4),
        borderRadius: responsiveWidth(4),
        padding: responsiveHeight(2),
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    profileImg: {
        width: responsiveWidth(15),
        height: responsiveWidth(15),
        borderRadius: responsiveWidth(10),
    },
    studentName: {
        fontSize: responsiveFontSize(2),
        fontFamily: "Poppins-SemiBold",
        color: "#000",
    },
    studentDetails: {
        fontSize: responsiveFontSize(1.6),
        fontFamily: "Poppins-Regular",
        color: "#555",
    },
    qrCard: {
        marginTop: responsiveHeight(3),
        marginHorizontal: responsiveWidth(4),
        backgroundColor: "#fff",
        borderRadius: responsiveWidth(4),
        padding: responsiveHeight(2),
        alignItems: "center",
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    scanText: {
        fontSize: responsiveFontSize(2),
        fontFamily: "Poppins-Bold",
        textAlign: "center",
        marginBottom: responsiveHeight(1),
    },
    timer: {
        fontSize: responsiveFontSize(1.6),
        fontFamily: "Poppins-Regular",
        color: "red",
        marginBottom: responsiveHeight(1),
    },
    qrImage: {
        width: responsiveWidth(40),
        height: responsiveWidth(40),
        resizeMode: "contain",
    },
    historyHeader: {
        marginTop: responsiveHeight(3),
        marginHorizontal: responsiveWidth(6),
    },
    historyTitle: {
        fontSize: responsiveFontSize(2),
        fontFamily: "Poppins-SemiBold",
        color: "#000",
        marginBottom: responsiveHeight(1),
    },
    filterBtn: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: responsiveWidth(4),
        paddingVertical: responsiveHeight(0.8),
        paddingHorizontal: responsiveWidth(3),
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 2,
        alignSelf: "flex-start",
    },
    filterText: {
        fontSize: responsiveFontSize(1.7),
        fontFamily: "Poppins-Medium",
        marginRight: responsiveWidth(1),
        color: "#000",
    },
    historyTable: {
        marginTop: responsiveHeight(2),
        marginHorizontal: responsiveWidth(4),
    },
    tableRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: responsiveHeight(1),
        borderBottomWidth: 0.5,
        borderColor: "#ddd",
    },
    tableHead: {
        fontSize: responsiveFontSize(1.8),
        fontFamily: "Poppins-SemiBold",
        color: "#000",
        flex: 1,
        textAlign: "center",
    },
    tableCell: {
        fontSize: responsiveFontSize(1.7),
        fontFamily: "Poppins-Regular",
        color: "#333",
        flex: 1,
        textAlign: "center",
    },
});

export default VirtualIdDC;
