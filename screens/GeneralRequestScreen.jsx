import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import DropDown from "../assets/svgs/Dropdown";

const GeneralRequestScreen = () => {
    const [reason, setReason] = useState(
        "Hello School,\nWant to raise a request for Leaving Certificate."
    );

    return (
        <View style={styles.container}>
            {/* Page heading */}
            <Text style={styles.pageTitle}>Create a new requests</Text>

            {/* Card */}
            <View style={styles.card}>
                <Text style={styles.title}>All other Requests</Text>

                {/* Category */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Category</Text>
                    <View style={styles.rowBetween}>
                        <Text style={styles.staticValue}>Documents</Text>
                        <DropDown width={18} height={18} />
                    </View>
                </View>

                {/* Upload Document */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Upload Document</Text>
                    <View style={styles.rowBetween}>
                        <TouchableOpacity style={styles.chooseFileBtn}>
                            <Text style={styles.chooseFileText}>Choose file</Text>
                        </TouchableOpacity>
                        <Text style={styles.fileNote}>File type: pdf , jpg , png</Text>
                    </View>
                </View>

                {/* Reason */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Reason</Text>
                    <TextInput
                        style={[styles.textArea, { textAlignVertical: "top", minHeight: 100, paddingTop: 12 }]}
                        value={reason}
                        onChangeText={setReason}
                        // multiline
                        placeholder={"Hello School,\nWant to raise a request for Leaving Certificate."}
                        placeholderTextColor="black"
                    />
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

export default GeneralRequestScreen;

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
    title: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 16,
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
    chooseFileBtn: {
        backgroundColor: "#f2f2f2",
        borderRadius: 6,
        paddingVertical: 8,
        paddingHorizontal: 12,
    },
    chooseFileText: {
        fontFamily: "Poppins-Medium",
        color: "#555",
        fontSize: 13,
    },
    fileNote: {
        fontFamily: "Poppins-Regular",
        fontSize: 12,
        color: "#888",
    },
    textArea: {
        minHeight: 80,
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
