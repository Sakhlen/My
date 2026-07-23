import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
} from "react-native";
import DropDown from "../assets/svgs/Dropdown";
import { CrossSmall, Msg, Cal } from "../assets/svgs/MenuSVGS";
const LeaveRequestScreen = () => {
    const [startDate] = useState("08/17/2025");
    const [endDate] = useState("08/17/2025");
    const [leaveType] = useState("Sick Leave");
    const [reason] = useState("Sick leave");

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

            <Text style={styles.pageTitle}>Create a new request</Text>

            {/* Outer Card */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Apply Leave</Text>

                {/* Start Date */}
                <View style={styles.fieldWrapper}>
                    <Text style={styles.fieldLabel}>Start Date</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput style={styles.input} value={startDate} editable={false} />
                        <Cal size={18} color="#888" />
                    </View>
                </View>

                {/* End Date */}
                <View style={styles.fieldWrapper}>
                    <Text style={styles.fieldLabel}>End Date</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput style={styles.input} value={endDate} editable={false} />
                        <Cal size={18} color="#888" />
                    </View>
                </View>

                {/* Leave Type */}
                <View style={styles.fieldWrapper}>
                    <Text style={styles.fieldLabel}>Leave Type</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput style={styles.input} value={leaveType} editable={false} />
                        <DropDown size={18} color="#888" />
                    </View>
                </View>

                {/* Upload Document */}
                <View style={styles.fieldWrapper}>
                    <Text style={styles.fieldLabel}>Upload Document</Text>
                    <View style={styles.uploadCard}>
                        <TouchableOpacity style={styles.uploadBtn}>
                            <Text style={styles.uploadBtnText}>Choose file</Text>
                        </TouchableOpacity>
                        <Text style={styles.uploadHint}>File type: pdf, jpg, png</Text>

                        <View style={styles.fileRow}>
                            <Text style={styles.fileName}>Abhinav_medical.pdf</Text>
                            <TouchableOpacity>
                                <CrossSmall />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Reason */}
                <View style={styles.fieldWrapper}>
                    <Text style={styles.fieldLabel}>Reason</Text>
                    <View style={styles.textArea}>
                        <TextInput
                            style={styles.textAreaInput}
                            value={reason}
                            multiline
                        />
                        <TouchableOpacity style={styles.msgIconWrapper}>
                            <Msg />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Footer Buttons */}
                <View style={styles.footerRow}>
                    <TouchableOpacity>
                        <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.submitBtn}>
                        <Text style={styles.submitText}>Submit</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff", padding: 16 },
    pageTitle: {
        fontSize: 18,
        fontFamily: "Poppins-SemiBold",
        marginBottom: 10,
        marginTop: -22,
        color: "#222",
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: "#eee",
        marginTop: 4, // added margin to move card down
    }
    ,
    cardTitle: {
        fontSize: 15,
        fontFamily: "Poppins-SemiBold",
        marginBottom: 16,
        color: "#333",
    },
    fieldWrapper: {
        marginBottom: 32,
        position: "relative",
    },
    fieldLabel: {
        position: "absolute",
        top: -8,
        left: 12,
        backgroundColor: "#fff",
        paddingHorizontal: 4,
        fontSize: 11,
        fontFamily: "Poppins-Medium",
        color: "#777",
        zIndex: 1,
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        paddingHorizontal: 10,
        height: 42,
        justifyContent: "space-between",
    },
    input: {
        flex: 1,
        fontSize: 13,
        fontFamily: "Poppins-Regular",
        color: "#222",
    },
    uploadCard: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 10,
    },
    uploadBtn: {
        backgroundColor: "#eee",
        paddingVertical: 5,
        paddingHorizontal: 12,
        borderRadius: 6,
        alignSelf: "flex-start",
        marginBottom: 6,
    },
    uploadBtnText: {
        fontSize: 13,
        fontFamily: "Poppins-Regular",
        color: "#444",
    },
    uploadHint: {
        fontSize: 11,
        fontFamily: "Poppins-Regular",
        color: "#888",
        marginBottom: 6,
    },
    fileRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 4,
    },
    fileName: {
        fontSize: 13,
        fontFamily: "Poppins-Regular",
        color: "#222",
    },
    textArea: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 10,
        height: 90,
        position: "relative", // needed for absolute Msg icon
    },
    textAreaInput: {
        flex: 1,
        fontSize: 13,
        fontFamily: "Poppins-Regular",
        color: "#222",
        textAlignVertical: "top",
    },
    msgIconWrapper: {
        position: "absolute",
        bottom: 8,
        right: 8,
    },
    footerRow: {
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        marginTop: 10,
    },
    cancelText: {
        fontSize: 14,
        fontFamily: "Poppins-Regular",
        color: "#555",
        marginRight: 20,
    },
    submitBtn: {
        borderWidth: 1,
        borderColor: "#E53935",
        borderRadius: 25,
        paddingVertical: 6,
        paddingHorizontal: 20,
    },
    submitText: {
        fontSize: 14,
        fontFamily: "Poppins-Medium",
        color: "#E53935",
    },
});

export default LeaveRequestScreen;
