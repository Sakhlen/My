import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { DownloadBtn } from "../assets/svgs/Download";

const fees = [
    { head: "Admission Fee", frequency: "Annual", amount: "500" },
    { head: "Caution Money", frequency: "Annual", amount: "500" },
    { head: "Misc. Fee", frequency: "Annual", amount: "500" },
    { head: "PTA", frequency: "Annual", amount: "500" },
    { head: "Tuition Fee", frequency: "Quarterly", amount: "10,000" },
    { head: "Development Fee", frequency: "Quarterly", amount: "5,000" },
    { head: "Activity Fee", frequency: "Quarterly", amount: "2,500" },
    { head: "Annual Fee", frequency: "Quarterly", amount: "2,500" },
];

const FeeStructureScreen = () => {
    const renderItem = ({ item }) => (
        <View style={styles.row}>
            <Text style={[styles.cell, styles.headCell]}>{item.head}</Text>
            <Text style={styles.cell}>{item.frequency}</Text>
            <Text style={[styles.cell, styles.amount]}>{item.amount}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Card */}
            <View style={styles.card}>
                {/* Table Header */}
                <View style={styles.row}>
                    <Text style={[styles.cell, styles.headerText, styles.headCell]}>Fee Head</Text>
                    <Text style={[styles.cell, styles.headerText]}>Frequency</Text>
                    <Text style={[styles.cell, styles.headerText, styles.amount]}>Amount (₹)</Text>
                </View>

                {/* Table Rows */}
                <FlatList
                    data={fees}
                    renderItem={renderItem}
                    keyExtractor={(item, index) => index.toString()}
                    showsVerticalScrollIndicator={false}
                    scrollEnabled={false}   // 👈 disables nested scrolling
                />
            </View>

            {/* Download Link */}
            <TouchableOpacity style={styles.downloadBtn}>
                <Text style={styles.downloadText}>Download Full Fee Structure</Text>
                <DownloadBtn size={18} color="#333" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        // backgroundColor: "#F5F5F5",
        flex: 1,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 17,
        padding: 16,
        borderWidth: 1,
        borderColor: "#E0E0E0", // light grey border for subtle separation
    },

    row: {
        flexDirection: "row",
        paddingVertical: 8,
    },
    cell: {
        flex: 1,
        fontSize: 11,
        color: "#333",
        fontFamily: "Poppins-Regular",
    },
    headCell: {
        flex: 1.5,
    },
    headerText: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 13,
        color: "#000",
    },
    amount: {
        textAlign: "right",
        fontFamily: "Poppins-SemiBold",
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
});

export default FeeStructureScreen;
