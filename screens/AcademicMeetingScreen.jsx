import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import DropDown from "../assets/svgs/Dropdown";
import { Clock, Cal, Msg } from "../assets/svgs/MenuSVGS";

const AcademicMeetingScreen = () => {
    const [agenda, setAgenda] = useState("Personal Reason");

    return (
        <View style={styles.container}>
            {/* Page heading */}
            <Text style={styles.pageTitle}>Create a new requests</Text>

            {/* Card */}
            <View style={styles.card}>
                <Text style={styles.title}>Schedule a Meeting with School Faculty</Text>

                {/* Name of Person */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Name of Person</Text>
                    <View style={styles.rowBetween}>
                        <Text style={styles.staticValue}>Akash Rai</Text>
                        <DropDown width={18} height={18} />
                    </View>
                </View>

                {/* Relation */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Relation</Text>
                    <View style={styles.rowBetween}>
                        <Text style={styles.staticValue}>Father</Text>
                        <DropDown width={18} height={18} />
                    </View>
                </View>

                {/* Mobile Number */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Mobile Number</Text>
                    <Text style={styles.staticValue}>+91 91932 85445</Text>
                </View>

                {/* Meeting Date */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Meeting Date</Text>
                    <View style={styles.rowBetween}>
                        <Text style={styles.staticValue}>08/17/2025</Text>
                        <Cal width={18} height={18} />
                    </View>
                </View>

                {/* Meeting Time */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Meeting Time</Text>
                    <View style={styles.rowBetween}>
                        <Text style={styles.staticValue}>3:15 PM</Text>
                        <Clock width={18} height={18} />
                    </View>
                </View>

                {/* Meeting With */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Meeting with</Text>
                    <View style={styles.rowBetween}>
                        <Text style={styles.staticValue}>Class Teacher</Text>
                        <DropDown width={18} height={18} />
                    </View>
                </View>

                {/* Meeting Agenda */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Meeting Agenda</Text>
                    <TextInput
                        style={styles.textArea}
                        multiline
                        numberOfLines={3}
                        value={agenda}
                        onChangeText={setAgenda}
                    />
                    <TouchableOpacity style={styles.msgIconWrapper}>
                        <Msg />
                    </TouchableOpacity>
                </View>

                {/* Buttons */}
                <View style={styles.buttonRow}>
                    <TouchableOpacity style={styles.cancelBtn}>
                        <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.submitBtn}>
                        <Text style={styles.submitText}>Submit</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default AcademicMeetingScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#fff",
    },
    pageTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 18,
        marginTop: -25,
        marginBottom: 12,
        color: "#000",
    },
    card: {
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#eee",
        padding: 16,
        backgroundColor: "#fff",
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    msgIconWrapper: {
        position: "absolute",
        bottom: 8,
        right: 8,
    },
    title: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 14,
        marginBottom: 16,
        color: "#000",
    },
    inputContainer: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 10,
        marginBottom: 34,
        position: "relative",
    },
    floatingLabel: {
        position: "absolute",
        top: -10,
        left: 12,
        backgroundColor: "#fff",
        paddingHorizontal: 4,
        fontSize: 12,
        fontFamily: "Poppins-Medium",
        color: "#555",
    },
    staticValue: {
        fontFamily: "Poppins-Regular",
        fontSize: 14,
        color: "#333",
    },
    rowBetween: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    textArea: {
        minHeight: 60,
        textAlignVertical: "top",
        fontSize: 14,
        fontFamily: "Poppins-Regular",
        color: "#333",
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        marginTop: 20,
    },
    cancelBtn: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        marginRight: 10,
    },
    cancelText: {
        fontFamily: "Poppins-Medium",
        fontSize: 14,
        color: "#555",
    },
    submitBtn: {
        paddingVertical: 10,
        paddingHorizontal: 24,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: "red",
    },
    submitText: {
        fontFamily: "Poppins-SemiBold",
        color: "red",
        fontSize: 14,
    },
});