import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ScrollView,
    SafeAreaView,
    TouchableOpacity,
    Modal,
} from "react-native";
import Svg, { Circle } from "react-native-svg";
import BarChart from "../assets/svgs/BarChart";
import DropDown from "../assets/svgs/Dropdown";

const AttendanceScreen = () => {
    const barData = [
        { month: "Jan", present: 26, absent: 2, percent: 93 },
        { month: "Feb", present: 30, absent: 0, percent: 100 },
        { month: "Mar", present: 28, absent: 1, percent: 97 },
        { month: "Apr", present: 24, absent: 6, percent: 80 },
        { month: "May", present: 27, absent: 3, percent: 90 },
        { month: "Jun", present: 20, absent: 5, percent: 80 },
        { month: "Jul", present: 29, absent: 1, percent: 97 },
        { month: "Aug", present: 25, absent: 4, percent: 86 },
        { month: "Sep", present: 30, absent: 0, percent: 100 },
        { month: "Oct", present: 28, absent: 2, percent: 93 },
        { month: "Nov", present: 26, absent: 3, percent: 89 },
        { month: "Dec", present: 27, absent: 2, percent: 92 },
    ];

    const absentData = {
        Jan: [
            { date: "10 Jan 2025", reason: "Sick" },
            { date: "20 Jan 2025", reason: "Personal" },
        ],
        Mar: [{ date: "12 Mar 2025", reason: "Personal" }],
        Apr: [
            { date: "01 Apr 2025", reason: "Personal" },
            { date: "05 Apr 2025", reason: "Travel" },
            { date: "09 Apr 2025", reason: "Dental" },
            { date: "15 Apr 2025", reason: "Personal" },
            { date: "25 Apr 2025", reason: "Leave" },
            { date: "30 Apr 2025", reason: "Sick" },
        ],
        May: [
            { date: "05 May 2025", reason: "Sick" },
            { date: "11 May 2025", reason: "Family" },
            { date: "20 May 2025", reason: "Personal" },
        ],
        Jun: [
            { date: "06 Jun 2025", reason: "Dental" },
            { date: "15 Jun 2025", reason: "Leave" },
            { date: "20 Jun 2025", reason: "Family" },
            { date: "25 Jun 2025", reason: "Travel" },
            { date: "28 Jun 2025", reason: "Sick" },
        ],
    };

    // Dropdown Years
    const academicYears = ["2025-26", "2024-25", "2023-24", "2022-23"];
    const [selectedYear, setSelectedYear] = useState("2025-26");
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const [selectedMonth, setSelectedMonth] = useState(barData[0]);

    // Modal states
    const [showCommentModal, setShowCommentModal] = useState(false);
    const [selectedComment, setSelectedComment] = useState("");

    const radius = 54;
    const strokeWidth = 8;
    const circumference = 2 * Math.PI * radius;
    const progress = (selectedMonth.percent / 100) * circumference;

    const monthAbsents =
        selectedMonth.absent > 0 ? absentData[selectedMonth.month] || [] : [];

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Filter Row */}
                <View style={styles.filterRow}>
                    <TouchableOpacity
                        style={styles.filterButton}
                        activeOpacity={0.8}
                        onPress={() => setDropdownOpen(!dropdownOpen)}
                    >
                        <Text style={styles.filterText}>AY {selectedYear}</Text>
                        <DropDown size={18} color="#333" />
                    </TouchableOpacity>

                    {dropdownOpen && (
                        <View style={styles.dropdownMenu}>
                            {academicYears.map((year) => (
                                <TouchableOpacity
                                    key={year}
                                    style={[
                                        styles.dropdownItem,
                                        selectedYear === year && styles.selectedItem,
                                    ]}
                                    onPress={() => {
                                        setSelectedYear(year);
                                        setDropdownOpen(false);
                                    }}
                                >
                                    <Text
                                        style={[
                                            styles.dropdownText,
                                            selectedYear === year && styles.selectedText,
                                        ]}
                                    >
                                        AY {year}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </View>

                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.circleContainer}>
                        <Svg height="120" width="120">
                            <Circle
                                cx="60"
                                cy="60"
                                r={radius}
                                stroke="#eee"
                                strokeWidth={strokeWidth}
                                fill="none"
                            />
                            <Circle
                                cx="60"
                                cy="60"
                                r={radius}
                                stroke="#3C7EFF"
                                strokeWidth={strokeWidth}
                                fill="none"
                                strokeDasharray={circumference}
                                strokeDashoffset={circumference - progress}
                                strokeLinecap="round"
                                rotation="-90"
                                origin="60,60"
                            />
                        </Svg>
                        <View style={styles.circleTextContainer}>
                            <Text style={styles.attendancePercent}>
                                {selectedMonth.percent}%
                            </Text>
                            <Text style={styles.attendanceText}>Attendance</Text>
                        </View>
                    </View>

                    <View style={styles.summary}>
                        <View style={styles.summaryRow}>
                            <View style={styles.summaryItem}>
                                <Text style={styles.present}>Present</Text>
                                <Text style={styles.absent}>{selectedMonth.present} days</Text>
                            </View>

                            {/* Vertical Divider */}
                            <View style={styles.divider} />

                            <View style={styles.summaryItem}>
                                <Text style={styles.present}>Absent</Text>
                                <Text style={styles.absent}>{selectedMonth.absent} days</Text>
                            </View>
                        </View>

                        <Text style={styles.note}>
                            <Text style={{ fontFamily: "Poppins-SemiBold" }}>Note: </Text>
                            Please maintain minimum monthly attendance at 90%
                        </Text>

                    </View>

                </View>

                {/* Bar Chart */}
                <View style={styles.chartOuter}>
                    <FlatList
                        data={barData}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(item) => item.month}
                        contentContainerStyle={{ paddingHorizontal: 16 }}
                        renderItem={({ item }) => (
                            <BarChart
                                data={[item]}
                                width={80}
                                height={160}
                                onSelectMonth={setSelectedMonth}
                                selectedMonth={selectedMonth}
                            />
                        )}
                    />
                </View>

                {/* Month Summary Box */}
                <View style={styles.monthSummaryBox}>
                    <View style={styles.monthBox}>
                        <Text style={styles.monthText}>
                            {selectedMonth.month.toUpperCase()} 2025
                        </Text>
                    </View>

                    <View style={styles.presentBox}>
                        <Text style={styles.label}>Present</Text>
                        <Text style={styles.value}>{selectedMonth.present}</Text>
                    </View>

                    <View style={styles.absentBox}>
                        <Text style={styles.label}>Absent</Text>
                        <Text style={styles.value}>{selectedMonth.absent}</Text>
                    </View>
                </View>

                {/* Absent List */}
                <View style={styles.absentCard}>
                    <View style={styles.absentHeader}>
                        <Text style={styles.absentTitle}>Absent on</Text>
                        <Text style={styles.absentTitle}>Reason</Text>
                    </View>

                    {monthAbsents.length === 0 ? (
                        <Text style={styles.noAbsents}>No absence this month</Text>
                    ) : (
                        monthAbsents.map((item, index) => (
                            <View style={styles.absentItem} key={index}>
                                <Text style={styles.absentDate}>{item.date}</Text>
                                <TouchableOpacity
                                    onPress={() => {
                                        if (item.reason === "Sick") {
                                            setSelectedComment(
                                                "The child had extreme sickness and under medications"
                                            );
                                            setShowCommentModal(true);
                                        }
                                    }}
                                >
                                    <Text style={styles.absentReason}>{item.reason}</Text>
                                </TouchableOpacity>
                            </View>
                        ))
                    )}
                </View>

                {/* Comment Modal */}
                <Modal
                    visible={showCommentModal}
                    transparent
                    animationType="fade"
                    onRequestClose={() => setShowCommentModal(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalBox}>
                            <Text style={styles.modalTitle}>Comments</Text>
                            <Text style={styles.modalText}>{selectedComment}</Text>

                            <View style={styles.modalButtons}>
                                <TouchableOpacity onPress={() => setShowCommentModal(false)}>
                                    <Text style={styles.cancelButton}>Cancel</Text>
                                </TouchableOpacity>

                                <TouchableOpacity onPress={() => setShowCommentModal(false)}>
                                    <Text style={styles.okButton}>Okay</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },

    filterRow: { marginBottom: 12, paddingHorizontal: 16 },
    filterButton: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 9,
        alignSelf: "flex-start",
        backgroundColor: "#fff",
    },
    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    summaryItem: {
        flex: 1,
        alignItems: "center",
    },
    divider: {
        width: 1,
        backgroundColor: "#ccc",
        marginHorizontal: 12,
        height: "100%",
    },

    filterText: {
        fontSize: 11,
        marginRight: 4,
        color: "#333",
        fontFamily: "Poppins-Medium",
    },

    dropdownMenu: {
        marginTop: 6,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        backgroundColor: "#fff",
        overflow: "hidden",
        alignSelf: "flex-start",
    },
    dropdownItem: { paddingVertical: 8, paddingHorizontal: 12 },
    selectedItem: { backgroundColor: "#f0f0f0" },
    dropdownText: {
        fontSize: 13,
        fontFamily: "Poppins-Regular",
        color: "#333",
    },
    selectedText: { fontFamily: "Poppins-SemiBold", color: "#000" },

    header: { flexDirection: "row", marginBottom: 4 },
    circleContainer: {
        position: "relative",
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 16,
    },
    circleTextContainer: { position: "absolute", alignItems: "center" },
    attendancePercent: { fontSize: 20, fontFamily: "Poppins-Bold" },
    attendanceText: { fontSize: 12, color: "#555", fontFamily: "Poppins-Regular" },
    summary: { marginLeft: 16, justifyContent: "center", flex: 1, marginRight: 16 },
    present: { color: "black", fontFamily: "Poppins-SemiBold", marginBottom: 4 },
    absent: { color: "grey", fontFamily: "Poppins-Medium", marginBottom: 4 },
    note: {
        fontSize: 11,
        color: "#999",
        fontFamily: "Poppins-Regular",
        marginTop: 6,    // pushes it down
        marginLeft: 10,  // pushes it right
    },


    chartOuter: { marginVertical: 28 },

    monthSummaryBox: {
        flexDirection: "row",
        borderRadius: 10,
        overflow: "hidden",
        marginHorizontal: 16,
        marginBottom: 16,
        elevation: 3,
        height: 80,
    },
    monthBox: {
        backgroundColor: "#FCE9CC",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 14,
    },
    monthText: {
        fontFamily: "Poppins-Bold",
        fontSize: 22,
        color: "#333",
    },
    presentBox: {
        flex: 1,
        backgroundColor: "#3C7EFF",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 14,
    },
    absentBox: {
        flex: 1,
        backgroundColor: "#ef4444",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 14,
        borderTopRightRadius: 10,
        borderBottomRightRadius: 10,
    },
    label: { fontFamily: "Poppins-Regular", fontSize: 15, color: "#fff" },
    value: { fontFamily: "Poppins-Bold", fontSize: 21, color: "#fff" },

    absentCard: {
        backgroundColor: "#fff",
        borderRadius: 10,
        marginHorizontal: 16,
        marginTop: 12,
        marginBottom: 16,
        paddingHorizontal: 12,
        paddingVertical: 8,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
        borderWidth: 1,
        borderColor: "#DAE3E9",
    },
    absentHeader: {
        flexDirection: "row",
        paddingBottom: 4,
    },
    absentTitle: {
        width: 140, // fixed width for the "Absent on" column
        fontSize: 14,
        fontFamily: "Poppins-Bold",
        color: "#333",
    },
    absentItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 2,
    },
    absentDate: {
        width: 140, // same fixed width so alignment matches header
        color: "#555",
        fontFamily: "Poppins-Regular",
        fontSize: 13,
    },
    absentReason: {
        flex: 1,
        fontFamily: "Poppins-Medium",
        fontSize: 13,
        color: "#0047FF",
        textDecorationLine: "underline",
        textAlign: "left",
    },

    noAbsents: {
        textAlign: "center",
        color: "#999",
        padding: 8,
        fontFamily: "Poppins-Regular",
    },

    // --- Modal Styles ---
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.3)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalBox: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 20,
        width: "80%",
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 5,
    },
    modalTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 16,
        color: "#333",
        marginBottom: 8,
    },
    modalText: {
        fontFamily: "Poppins-Regular",
        fontSize: 14,
        color: "#555",
        marginBottom: 16,
    },
    modalButtons: { flexDirection: "row", justifyContent: "flex-end" },
    cancelButton: {
        fontFamily: "Poppins-Medium",
        color: "#999",
        marginRight: 20,
        fontSize: 14,
    },
    okButton: {
        fontFamily: "Poppins-SemiBold",
        color: "#e63946",
        fontSize: 14,
    },
});

export default AttendanceScreen;
