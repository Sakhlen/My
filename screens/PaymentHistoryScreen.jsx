import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Modal,
    Platform,
} from "react-native";
import { DownloadBtn } from "../assets/svgs/Download";
import { FilterIcon } from "../assets/svgs/NotificationSVGS";
import DateTimePicker from "@react-native-community/datetimepicker";
import Svg, { Path } from "react-native-svg";

const Dropup = () => (
    <Svg width="12" height="8" viewBox="0 0 12 8" fill="none">
        <Path
            d="M5.28433 0.788109L0.284326 5.78811C0.191088 5.88135 0.117127 5.99204 0.0666666 6.11386C0.0162063 6.23568 -0.00976563 6.36625 -0.00976562 6.49811C-0.00976563 6.76441 0.0960224 7.0198 0.284326 7.20811C0.377565 7.30135 0.488255 7.37531 0.610077 7.42577C0.731899 7.47623 0.862467 7.5022 0.994326 7.5022C1.26063 7.5022 1.51602 7.39641 1.70433 7.20811L5.99433 2.90811L10.2843 7.20811C10.3773 7.30184 10.4879 7.37623 10.6097 7.427C10.7316 7.47777 10.8623 7.50391 10.9943 7.50391C11.1263 7.50391 11.257 7.47777 11.3789 7.427C11.5008 7.37623 11.6114 7.30184 11.7043 7.20811C11.7981 7.11514 11.8724 7.00454 11.9232 6.88268C11.974 6.76083 12.0001 6.63012 12.0001 6.49811C12.0001 6.3661 11.974 6.23539 11.9232 6.11353C11.8724 5.99167 11.7981 5.88107 11.7043 5.78811L6.70433 0.788109C6.61136 0.69438 6.50076 0.619985 6.3789 0.569216C6.25704 0.518447 6.12634 0.49231 5.99433 0.49231C5.86231 0.49231 5.73161 0.518447 5.60975 0.569216C5.48789 0.619985 5.37729 0.69438 5.28433 0.788109Z"
            fill="#767676"
        />
    </Svg>
);

const Dropdown = () => (
    <Svg width="12" height="8" viewBox="0 0 12 8" fill="none">
        <Path
            d="M5.99433 7.21189L10.9943 2.21189C11.0876 2.11865 11.1615 2.00796 11.212 1.88614C11.2625 1.76432 11.2885 1.63375 11.2885 1.50189C11.2885 1.23559 11.1827 0.980196 10.9943 0.791889C10.9011 0.69865 10.7904 0.624689 10.6686 0.57423C10.5468 0.52377 10.4162 0.497734 10.2843 0.497734C10.018 0.497734 9.76263 0.603525 9.57433 0.791889L5.28433 5.09189L0.994326 0.791889C0.901088 0.69865 0.790397 0.624689 0.668576 0.57423C0.546754 0.52377 0.416185 0.497734 0.284326 0.497734C0.152466 0.497734 0.0218984 0.52377 -0.0999256 0.57423C-0.221748 0.624689 -0.332438 0.69865 -0.425676 0.791889C-0.519422 0.884857 -0.593713 0.995457 -0.644529 1.11732C-0.695344 1.23918 -0.721431 1.36988 -0.721431 1.50189C-0.721431 1.6339 -0.695344 1.76461 -0.644529 1.88647C-0.593713 2.00833 -0.519422 2.11893 -0.425676 2.21189L5.28433 7.21189Z"
            fill="#767676"
        />
    </Svg>
);

const feesData = [
    {
        installment: "Quarter II Installment",
        date: "15-AUG-2025",
        amount: "20,000",
        status: "Paid",
        method: "UPI",
        breakdown: [
            { head: "Tuition Fee", amount: "10,000" },
            { head: "Development Fee", amount: "5,000" },
            { head: "Activity Fee", amount: "2,500" },
            { head: "Annual Fee", amount: "2,500" },
        ],
        total: "20,000",
    },
    {
        installment: "Quarter I Installment",
        date: "15-MAY-2025",
        amount: "22,000",
        status: "Paid",
        method: "Card",
        breakdown: [
            { head: "Admission Fee", amount: "500" },
            { head: "Caution Money", amount: "500" },
            { head: "Misc. Fee", amount: "500" },
            { head: "PTA", amount: "500" },
            { head: "Tuition Fee", amount: "10,000" },
            { head: "Development Fee", amount: "5,000" },
            { head: "Activity Fee", amount: "2,500" },
            { head: "Annual Fee", amount: "2,500" },
        ],
        total: "22,000",
    },
];

const PaymentHistoryScreen = () => {
    const [expandedIndex, setExpandedIndex] = useState(null);
    const [showFilter, setShowFilter] = useState(false);
    const [fromDate, setFromDate] = useState(null);
    const [toDate, setToDate] = useState(null);
    const [pickerType, setPickerType] = useState(null); // "from" or "to"

    const toggleCard = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    const parseDate = (dateStr) => {
        const [day, month, year] = dateStr.split("-");
        const months = {
            JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
            JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11,
        };
        return new Date(year, months[month.toUpperCase()], day);
    };

    const filteredData = feesData.filter((item) => {
        const itemDate = parseDate(item.date);
        if (fromDate && itemDate < fromDate) return false;
        if (toDate && itemDate > toDate) return false;
        return true;
    });

    return (
        <View style={{ flex: 1, backgroundColor: "#fff" }}>
            {/* Filter Button */}
            <View style={styles.filterWrapper}>
                <TouchableOpacity
                    style={styles.filterBtn}
                    onPress={() => setShowFilter(true)}
                >
                    <Text style={styles.filterText}>Filter</Text>
                    <FilterIcon size={18} color="#000" />
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {filteredData.map((item, index) => (
                    <View key={index} style={styles.card}>
                        <TouchableOpacity onPress={() => toggleCard(index)} style={styles.topRow}>
                            <Text style={styles.installment}>
                                {item.installment} : <Text style={styles.date}>{item.date}</Text>
                            </Text>
                            {expandedIndex === index ? <Dropup /> : <Dropdown />}
                        </TouchableOpacity>

                        <View style={styles.row}>
                            <Text style={styles.amount}>₹ {item.amount}</Text>
                            <View style={styles.statusTag}>
                                <Text style={styles.statusText}>{item.status}</Text>
                            </View>
                        </View>

                        <Text style={styles.paymentMethod}>
                            Payment method : <Text style={styles.method}>{item.method}</Text>
                        </Text>

                        {expandedIndex === index && (
                            <>
                                <View style={styles.divider} />
                                <View style={styles.innerCard}>
                                    {item.breakdown.map((fee, i) => (
                                        <View key={i} style={styles.feeRow}>
                                            <Text style={styles.feeHead}>{fee.head}</Text>
                                            <Text style={styles.feeAmount}>{fee.amount}</Text>
                                        </View>
                                    ))}
                                    <View style={styles.feeRow}>
                                        <Text style={styles.totalText}>Total Fee</Text>
                                        <Text style={styles.totalAmount}>₹ {item.total}</Text>
                                    </View>
                                </View>

                                <TouchableOpacity style={styles.downloadBtn}>
                                    <Text style={styles.downloadText}>Download Receipt</Text>
                                    <DownloadBtn color="#000" size={20} />
                                </TouchableOpacity>
                            </>
                        )}
                    </View>
                ))}
            </ScrollView>

            {/* Filter Modal */}
            {/* Filter Modal */}
            <Modal
                visible={showFilter}
                transparent
                animationType="slide"
                onRequestClose={() => setShowFilter(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Filter by Date</Text>

                        <TouchableOpacity
                            style={styles.dateBtn}
                            onPress={() => setPickerType("from")}
                        >
                            <Text style={styles.dateLabel}>
                                From: {fromDate ? fromDate.toDateString() : "Select date"}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.dateBtn}
                            onPress={() => setPickerType("to")}
                        >
                            <Text style={styles.dateLabel}>
                                To: {toDate ? toDate.toDateString() : "Select date"}
                            </Text>
                        </TouchableOpacity>

                        {/* DateTimePicker is always mounted */}
                        {pickerType && (
                            <DateTimePicker
                                value={
                                    pickerType === "from"
                                        ? fromDate || new Date()
                                        : toDate || new Date()
                                }
                                mode="date"
                                display="default"
                                onChange={(e, selectedDate) => {
                                    if (pickerType === "from") setFromDate(selectedDate);
                                    else setToDate(selectedDate);
                                    setPickerType(null); // hide picker
                                }}
                            />
                        )}

                        {/* Buttons Row */}
                        <View style={styles.buttonsRow}>
                            <TouchableOpacity
                                style={[styles.applyBtn, { flex: 1, marginRight: 8 }]}
                                onPress={() => setShowFilter(false)}
                            >
                                <Text style={styles.applyText}>Apply Filter</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.applyBtn, { flex: 1 }]}
                                onPress={() => setShowFilter(false)}
                            >
                                <Text style={styles.applyText}>Close</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

        </View>
    );
};

const styles = StyleSheet.create({
    filterWrapper: {
        alignItems: "flex-start",
        padding: 16,
    },
    filterBtn: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#E0E0E0",
        borderRadius: 20,
        paddingHorizontal: 14,
        paddingVertical: 6,
    },
    buttonsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
    },

    filterText: {
        fontFamily: "Poppins-Regular",
        fontSize: 13,
        color: "#000",
        marginRight: 6,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.3)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        width: "85%",
        backgroundColor: "#fff",
        borderRadius: 15,
        padding: 20,
    },
    modalTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 16,
        color: "#000",
        marginBottom: 10,
        textAlign: "center",
    },
    dateBtn: {
        borderWidth: 1,
        borderColor: "#E0E0E0",
        borderRadius: 10,
        padding: 12,
        marginVertical: 8,
    },
    dateLabel: {
        fontFamily: "Poppins-Regular",
        color: "#000",
    },
    applyBtn: {
        backgroundColor: "#EE6F23",
        paddingVertical: 10,
        borderRadius: 10,
        marginTop: 10,
    },
    applyText: {
        textAlign: "center",
        color: "#fff",
        fontFamily: "Poppins-SemiBold",
    },
    container: { flex: 1, padding: 16 },
    card: {
        backgroundColor: "#fff",
        borderRadius: 17,
        padding: 16,
        marginBottom: 20,
        elevation: 2,
    },
    topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    installment: { fontSize: 12, color: "#666" },
    date: { fontWeight: "600", color: "#000" },
    row: { flexDirection: "row", alignItems: "center", marginTop: 4 },
    amount: { fontSize: 18, fontWeight: "600", color: "#000", marginRight: 8 },
    statusTag: {
        backgroundColor: "#D7FFD4",
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 2,
    },
    statusText: { fontSize: 12, color: "#088300" },
    paymentMethod: { fontSize: 13, color: "#666", marginTop: 8 },
    method: { fontWeight: "600", color: "#000" },
    divider: { height: 1, backgroundColor: "#CDE1F3", marginVertical: 12 },
    innerCard: { backgroundColor: "#fff", borderRadius: 12, padding: 14 },
    feeRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 4 },
    totalText: { fontWeight: "600", fontSize: 14 },
    totalAmount: { fontWeight: "600", fontSize: 14 },
    downloadBtn: { flexDirection: "row", justifyContent: "flex-end", marginTop: 12 },
    downloadText: { fontSize: 13, fontWeight: "700", color: "#000", marginRight: 6 },
});

export default PaymentHistoryScreen;
