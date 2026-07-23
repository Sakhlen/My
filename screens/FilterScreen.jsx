import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, TextInput } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { CalendarIcon } from "../assets/svgs/CalendarIcon";

const { width, height } = Dimensions.get("window");

const FilterScreen = ({ onClose }) => {
    const [fromDate, setFromDate] = useState("09-10-2025");
    const [toDate, setToDate] = useState("09-11-2025");
    const [notificationState, setNotificationState] = useState("All");
    const [notificationType, setNotificationType] = useState("All");

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Filter by:</Text>

            {/* Date Range */}
            <View style={styles.section}>
                <View style={styles.rowBetween}>
                    <Text style={styles.sectionTitle}>Date Range</Text>
                    <TouchableOpacity onPress={() => { setFromDate(""); setToDate(""); }}>
                        <Text style={styles.resetText}>Reset</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.dateRow}>
                    <View style={styles.dateInput}>
                        <TextInput
                            style={styles.input}
                            value={fromDate}
                            onChangeText={setFromDate}
                        />
                        <CalendarIcon size={20} color="#888" />
                    </View>
                    <View style={styles.dateInput}>
                        <TextInput
                            style={styles.input}
                            value={toDate}
                            onChangeText={setToDate}
                        />
                        <CalendarIcon size={20} color="#888" />
                    </View>
                </View>
            </View>

            {/* Notification State */}
            <View style={styles.section}>
                <View style={styles.rowBetween}>
                    <Text style={styles.sectionTitle}>Notification State</Text>
                    <TouchableOpacity onPress={() => setNotificationState("All")}>
                        <Text style={styles.resetText}>Reset</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.optionRow}>
                    {["All", "Read", "Unread"].map((state) => (
                        <TouchableOpacity
                            key={state}
                            style={[
                                styles.optionButton,
                                notificationState === state && styles.activeOption,
                            ]}
                            onPress={() => setNotificationState(state)}
                        >
                            <Text
                                style={[
                                    styles.optionText,
                                    notificationState === state && styles.activeOptionText,
                                ]}
                            >
                                {state}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {/* Notification Type */}
            <View style={styles.section}>
                <View style={styles.rowBetween}>
                    <Text style={styles.sectionTitle}>Notification Type</Text>
                    <TouchableOpacity onPress={() => setNotificationType("All")}>
                        <Text style={styles.resetText}>Reset</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.optionRow}>
                    {["All", "Exams", "Class notifications", "Payments"].map((type) => (
                        <TouchableOpacity
                            key={type}
                            style={[
                                styles.optionButton,
                                notificationType === type && styles.activeOption,
                            ]}
                            onPress={() => setNotificationType(type)}
                        >
                            <Text
                                style={[
                                    styles.optionText,
                                    notificationType === type && styles.activeOptionText,
                                ]}
                            >
                                {type}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {/* Buttons */}
            <View style={styles.bottomRow}>
                <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                    <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.applyButton} onPress={onClose}>
                    <Text style={styles.applyText}>Apply</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        paddingHorizontal: width * 0.05,
        paddingTop: height * 0.02,
    },
    heading: {
        fontSize: width * 0.04,
        color: "#333",
        marginBottom: height * 0.015,
        fontFamily: "Poppins-Medium",
    },
    section: {
        marginBottom: height * 0.03,
    },
    rowBetween: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: height * 0.015,
    },
    sectionTitle: {
        fontSize: width * 0.045,
        fontFamily: "Poppins-SemiBold",
        color: "#333",
    },
    resetText: {
        fontSize: width * 0.04,
        color: "orange",
        fontFamily: "Poppins-Regular",
    },
    dateRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    dateInput: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        paddingHorizontal: 10,
        height: height * 0.06,
        width: "48%",
    },
    input: {
        flex: 1,
        fontSize: width * 0.03,
        fontFamily: "Poppins-Regular",
        color: "#333",
    },
    optionRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        justifyContent: "flex-start",
    },
    optionButton: {
        flexGrow: 1,
        minWidth: "30%",
        maxWidth: "48%",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 20,
        paddingVertical: height * 0.018,
        alignItems: "center",
        justifyContent: "center",
    },
    optionText: {
        color: "#333",
        fontSize: width * 0.03,
        fontFamily: "Poppins-Regular",
    },
    activeOption: {
        backgroundColor: "orange",
        borderColor: "orange",
    },
    activeOptionText: {
        color: "#fff",
        fontFamily: "Poppins-SemiBold",
    },
    bottomRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: height * 0.02,
        marginBottom: height * 0.05,
    },
    cancelButton: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: height * 0.018,
        marginRight: 10,
    },
    cancelText: {
        fontSize: width * 0.045,
        color: "#333",
        fontFamily: "Poppins-Medium",
    },
    applyButton: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "red",
        borderRadius: 25,
        paddingVertical: height * 0.018,
    },
    applyText: {
        fontSize: width * 0.045,
        color: "red",
        fontFamily: "Poppins-Bold",
    },
});

export default FilterScreen;
