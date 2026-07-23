import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
} from "react-native";
import Modal from "react-native-modal";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from "react-native-responsive-dimensions";

const FilterModal = ({ isVisible, onClose, onApply, onReset }) => {
    const [fromDate, setFromDate] = useState("09-10-2025");
    const [toDate, setToDate] = useState("09-11-2025");

    return (
        <Modal
            isVisible={isVisible}
            style={styles.modal}
            backdropOpacity={0.3}
            onBackdropPress={onClose}
            animationIn="slideInUp"      // slide up
            animationOut="slideOutDown"  // slide down
            animationInTiming={400}
            animationOutTiming={400}
        >
            <View style={styles.container}>
                {/* Drag Handle */}
                <View style={styles.dragHandle} />

                {/* Header */}
                <View style={styles.headerRow}>
                    <Text style={styles.filterTitle}>Filter by:</Text>
                    <TouchableOpacity onPress={onReset}>
                        <Text style={styles.resetText}>Reset</Text>
                    </TouchableOpacity>
                </View>

                {/* Section Title */}
                <Text style={styles.sectionTitle}>Date Range</Text>

                {/* Date Fields */}
                <View style={styles.dateRow}>
                    {/* From */}
                    <View style={styles.dateBox}>
                        <Text style={styles.dateLabel}>From</Text>
                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.dateInput}
                                value={fromDate}
                                onChangeText={setFromDate}
                            />
                            <Icon name="calendar" size={20} color="#777" />
                        </View>
                    </View>

                    {/* To */}
                    <View style={styles.dateBox}>
                        <Text style={styles.dateLabel}>To</Text>
                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.dateInput}
                                value={toDate}
                                onChangeText={setToDate}
                            />
                            <Icon name="calendar" size={20} color="#777" />
                        </View>
                    </View>
                </View>

                {/* Quick Filter Buttons */}
                <View style={styles.quickRow}>
                    <TouchableOpacity style={styles.quickBtn}>
                        <Text style={styles.quickText}>Today</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.quickBtn}>
                        <Text style={styles.quickText}>This Week</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.quickBtn}>
                        <Text style={styles.quickText}>This Month</Text>
                    </TouchableOpacity>
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Bottom Actions */}
                <View style={styles.actionRow}>
                    <TouchableOpacity onPress={onClose}>
                        <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.applyBtn} onPress={onApply}>
                        <Text style={styles.applyText}>Apply</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modal: {
        justifyContent: "flex-end",
        margin: 0,
    },
    container: {
        backgroundColor: "#fff",
        borderTopLeftRadius: responsiveWidth(6),
        borderTopRightRadius: responsiveWidth(6),
        padding: responsiveWidth(5),
    },
    dragHandle: {
        width: 40,
        height: 4,
        backgroundColor: "#ccc",
        borderRadius: 2,
        alignSelf: "center",
        marginBottom: responsiveHeight(2),
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: responsiveHeight(1.5),
    },
    filterTitle: {
        fontSize: responsiveFontSize(1.8),
        fontFamily: "Poppins-Regular",
        color: "#444",
    },
    resetText: {
        fontSize: responsiveFontSize(1.7),
        fontFamily: "Poppins-SemiBold",
        color: "#CA7900",
    },
    sectionTitle: {
        fontSize: responsiveFontSize(2),
        fontFamily: "Poppins-SemiBold",
        marginBottom: responsiveHeight(1),
        color: "#111",
    },
    dateRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: responsiveHeight(2),
    },
    dateBox: {
        flex: 1,
        marginRight: responsiveWidth(2),
    },
    dateLabel: {
        fontSize: responsiveFontSize(1.6),
        fontFamily: "Poppins-Regular",
        color: "#666",
        marginBottom: responsiveHeight(0.5),
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#eee",
        borderRadius: 30,
        paddingHorizontal: responsiveWidth(3),
        backgroundColor: "#f9f9f9",
    },
    dateInput: {
        flex: 1,
        fontSize: responsiveFontSize(1.8),
        fontFamily: "Poppins-Medium",
        color: "#000",
        paddingVertical: responsiveHeight(1),
    },
    quickRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: responsiveHeight(2),
    },
    quickBtn: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#eee",
        borderRadius: 30,
        paddingVertical: responsiveHeight(1.2),
        marginHorizontal: responsiveWidth(1),
        backgroundColor: "#f9f9f9",
        alignItems: "center",
    },
    quickText: {
        fontSize: responsiveFontSize(1.7),
        fontFamily: "Poppins-Medium",
        color: "#222",
    },
    divider: {
        height: 1,
        backgroundColor: "#eee",
        marginVertical: responsiveHeight(1.5),
    },
    actionRow: {
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
    },
    cancelText: {
        fontSize: responsiveFontSize(1.8),
        fontFamily: "Poppins-Regular",
        color: "#444",
        marginRight: responsiveWidth(5),
    },
    applyBtn: {
        borderWidth: 1,
        borderColor: "#E63946",
        borderRadius: 30,
        paddingVertical: responsiveHeight(1.2),
        paddingHorizontal: responsiveWidth(8),
    },
    applyText: {
        fontSize: responsiveFontSize(1.8),
        fontFamily: "Poppins-SemiBold",
        color: "#E63946",
    },
});


export default FilterModal;
