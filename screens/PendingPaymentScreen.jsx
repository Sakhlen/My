import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
} from "react-native";
import Svg, { Rect, Path } from "react-native-svg";
import { LateFee } from "../assets/svgs/Download";

const Checkbox = ({ checked }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24">
        <Rect
            x="1"
            y="1"
            width="22"
            height="22"
            rx="4"
            ry="4"
            stroke={checked ? "#E53935" : "#aaa"}
            strokeWidth="2"
            fill={checked ? "#E53935" : "white"}
        />
        {checked && (
            <Path
                d="M6 12l4 4 8-8"
                stroke="white"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        )}
    </Svg>
);

const PendingPaymentScreen = () => {
    const [selected, setSelected] = useState([true, false]);

    const data = [
        {
            id: 1,
            quarter: "Quarter III",
            dueDate: "15 - OCT - 2025",
            status: "Due",
            bgColor: "#FDECEC",
            textColor: "#E53935",
            amount: 20200,
            details: [
                { label: "Tuition Fee", value: 10000 },
                { label: "Development Fee", value: 5000 },
                { label: "Activity Fee", value: 2500 },
                { label: "Annual Fee", value: 2500 },
                { label: "Late Payment Fee", value: 200 },
            ],
        },
        {
            id: 2,
            quarter: "Quarter IV",
            dueDate: "15 - JAN - 2026",
            status: "Pending",
            bgColor: "#FEF4E6",
            textColor: "#F57C00",
            amount: 20000,
            details: [
                { label: "Tuition Fee", value: 10000 },
                { label: "Development Fee", value: 5000 },
                { label: "Activity Fee", value: 2500 },
                { label: "Annual Fee", value: 2500 },
                { label: "Late Payment Fee", value: 200 },
            ],
        },
    ];

    const toggleSelect = (index) => {
        const updated = [...selected];
        updated[index] = !updated[index];
        setSelected(updated);
    };

    const toggleSelectAll = () => {
        const allSelected = selected.every(Boolean);
        setSelected(selected.map(() => !allSelected));
    };

    const totalToPay = data
        .filter((_, i) => selected[i])
        .reduce((sum, item) => sum + item.amount, 0);

    return (
        <View style={styles.container}>
            {/* Top Select + Pay */}
            <View style={styles.topRow}>
                <TouchableOpacity
                    style={styles.checkboxRow}
                    onPress={toggleSelectAll}
                >
                    <Checkbox checked={selected.every(Boolean)} />
                    <Text style={styles.selectText}>Select all</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.payBtn}>
                    <Text style={styles.payBtnText}>
                        Pay ₹{totalToPay.toLocaleString()}
                    </Text>
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {data.map((item, index) => (
                    <View key={item.id} style={styles.card}>
                        {/* Header Row */}
                        <View style={styles.cardHeader}>
                            <TouchableOpacity
                                style={{ marginRight: 8 }}
                                onPress={() => toggleSelect(index)}
                            >
                                <Checkbox checked={selected[index]} />
                            </TouchableOpacity>

                            <View style={{ flex: 1 }}>
                                <Text style={styles.quarterText}>
                                    {item.quarter} Installment Due by : {item.dueDate}
                                </Text>

                                <View style={styles.amountRow}>
                                    <Text style={styles.amount}>
                                        ₹ {item.amount.toLocaleString()}
                                    </Text>
                                    <View
                                        style={[
                                            styles.statusPill,
                                            { backgroundColor: item.bgColor },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.statusText,
                                                { color: item.textColor },
                                            ]}
                                        >
                                            {item.status}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>

                        {/* Divider */}
                        <View style={styles.divider} />

                        {/* Inner Card for details */}
                        <View style={styles.innerCard}>
                            {item.details.map((d, i) => (
                                <View key={i} style={styles.detailRow}>
                                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                                        <Text style={styles.detailLabel}>{d.label}</Text>
                                        {d.label.includes("Late Payment Fee") && (
                                            <View style={{ marginLeft: 6 }}>
                                                <LateFee />
                                            </View>
                                        )}
                                    </View>
                                    <Text style={styles.detailValue}>
                                        ₹ {d.value.toLocaleString()}
                                    </Text>
                                </View>
                            ))}
                            <View style={styles.detailRow}>
                                <Text style={styles.totalLabel}>Total Fee</Text>
                                <Text style={styles.totalValue}>
                                    ₹ {item.amount.toLocaleString()}
                                </Text>
                            </View>
                        </View>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff", padding: 15 },

    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 15,
        alignItems: "center",
    },
    checkboxRow: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 12,
    },
    selectText: {
        fontSize: 15,
        color: "#333",
        marginLeft: 10,
        fontFamily: "Poppins-Medium",
    },

    payBtn: {
        backgroundColor: "#fff",
        borderWidth: 1.5,
        borderColor: "#E53935",
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 25,
    },
    payBtnText: {
        color: "#E53935",
        fontSize: 15,
        fontFamily: "Poppins-SemiBold",
    },

    card: {
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: 11,
        padding: 14,
        marginBottom: 15,
        backgroundColor: "#fff",
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
    },
    quarterText: {
        fontSize: 11,
        color: "#666",
        marginBottom: 8,
        fontFamily: "Poppins-Medium",
    },
    amountRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start",
    },
    amount: {
        fontSize: 16,
        color: "#111",
        marginRight: 8,
        fontFamily: "Poppins-Bold",
    },
    statusPill: {
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 2,
    },
    statusText: {
        fontSize: 12,
        fontFamily: "Poppins-SemiBold",
    },

    divider: {
        borderBottomWidth: 1,
        borderBottomColor: "#CDE1F3",
        marginVertical: 12,
    },

    innerCard: {
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 12,

        // iOS shadow
        shadowColor: "#FFB74D",
        shadowOpacity: 0.65,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },

        // Android shadow
        elevation: 10,
    },

    detailRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 4,
    },
    detailLabel: {
        fontSize: 14,
        color: "#444",
        fontFamily: "Poppins-Regular",
    },
    detailValue: {
        fontSize: 14,
        color: "#111",
        fontFamily: "Poppins-Medium",
    },
    totalLabel: {
        fontSize: 15,
        color: "#111",
        fontFamily: "Poppins-SemiBold",
    },
    totalValue: {
        fontSize: 15,
        color: "#111",
        fontFamily: "Poppins-Bold",
    },
});

export default PendingPaymentScreen;
