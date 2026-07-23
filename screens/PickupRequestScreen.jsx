// PickupRequestScreen.js
import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
} from "react-native";
import DropDown from "../assets/svgs/Dropdown";
import { Clock, Cal, Msg } from "../assets/svgs/MenuSVGS";
import Svg, { Path } from "react-native-svg";

/* ---------- Simple straight tick SVG ---------- */
const SimpleTick = ({ size = 14, color = "#fff" }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M20 6L9 17L4 12"
            stroke={color}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

const PickupRequestScreen = () => {
    const [selectedCard, setSelectedCard] = useState(0);

    const cards = [
        { name: "Krishna Rai", relation: "Brother", phone: "+91 91932 85445" },
        { name: "Krishna Rai", relation: "Brother", phone: "+91 923546895" },
    ];

    // form states
    const [name] = useState("Krishna Rai");
    const [relation] = useState("Father");
    const [mobile] = useState("+91 91932 85445");
    const [pickupDate] = useState("08/17/2025");
    const [pickupTime] = useState("3:15 PM");
    const [recurring, setRecurring] = useState(false);
    const [saveInfo, setSaveInfo] = useState(true);
    const [selectedFile, setSelectedFile] = useState("Krishna_passport_photo.jpg");
    const [selectedAadhar, setSelectedAadhar] = useState("Krishna_Aadhar_photo.jpg");
    const [startDate, setStartDate] = useState("08/17/2025");
    const [endDate, setEndDate] = useState("08/24/2025");

    const onChooseFile = () => setSelectedFile("Krishna_passport_photo.jpg");
    const onRemoveFile = () => setSelectedFile(null);
    const onChooseAadhar = () => setSelectedAadhar("Krishna_Aadhar_photo.jpg");
    const onRemoveAadhar = () => setSelectedAadhar(null);

    return (
        <View style={styles.container}>
            <Text style={styles.pageTitle}>Create a new request</Text>

            {/* Top swipeable cards */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.cardRow}
            >
                {cards.map((c, i) => {
                    const isSelected = selectedCard === i;
                    return (
                        <TouchableOpacity
                            key={i}
                            activeOpacity={0.8}
                            style={[
                                styles.personCard,
                                isSelected ? styles.personCardSelected : styles.personCardUnselected,
                                i !== cards.length - 1 && { marginRight: 12 },
                            ]}
                            onPress={() => setSelectedCard(i)}
                        >
                            <View style={styles.cardContentRow}>
                                {/* Circle with tick */}
                                <View
                                    style={[
                                        styles.tickCircle,
                                        isSelected ? styles.tickCircleSelected : styles.tickCircleUnselected,
                                    ]}
                                >
                                    <SimpleTick
                                        size={16}
                                        color={isSelected ? "#3C7EFF" : "#999"}
                                    />
                                </View>

                                {/* Details */}
                                <View style={styles.personDetails}>
                                    <Text style={styles.personName}>{c.name}</Text>
                                    <Text style={styles.personRelation}>{c.relation}</Text>
                                    <Text style={styles.personPhone}>{c.phone}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>

            {/* Request form card */}
            <View style={styles.card}>
                <Text style={styles.title}>Pickup By</Text>

                {/* Name of person */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Name of person</Text>
                    <View style={styles.rowBetween}>
                        <Text style={styles.staticValue}>{name}</Text>
                        <DropDown width={18} height={18} />
                    </View>
                </View>

                {/* Relation */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Relation</Text>
                    <View style={styles.rowBetween}>
                        <Text style={styles.staticValue}>{relation}</Text>
                        <DropDown width={18} height={18} />
                    </View>
                </View>

                {/* Mobile Number */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Mobile Number</Text>
                    <Text style={styles.staticValue}>{mobile}</Text>
                </View>

                {/* Pickup Date / Start & End Date */}
                {!recurring ? (
                    <View style={styles.inputContainer}>
                        <Text style={styles.floatingLabel}>Pickup Date</Text>
                        <View style={styles.rowBetween}>
                            <Text style={styles.staticValue}>{pickupDate}</Text>
                            <Cal width={18} height={18} />
                        </View>
                    </View>
                ) : (
                    <>
                        {/* Start Date */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.floatingLabel}>Start Date</Text>
                            <View style={styles.rowBetween}>
                                <Text style={styles.staticValue}>{startDate}</Text>
                                <Cal width={18} height={18} />
                            </View>
                        </View>

                        {/* End Date */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.floatingLabel}>End Date</Text>
                            <View style={styles.rowBetween}>
                                <Text style={styles.staticValue}>{endDate}</Text>
                                <Cal width={18} height={18} />
                            </View>
                        </View>
                    </>
                )}

                {/* Recurring request checkbox */}
                <TouchableOpacity
                    style={styles.checkboxRow}
                    onPress={() => setRecurring(!recurring)}
                    activeOpacity={0.7}
                >
                    <View style={[styles.checkboxBase, recurring ? styles.checkboxChecked : styles.checkboxUnchecked]}>
                        {recurring && <SimpleTick size={14} />}
                    </View>
                    <Text style={styles.checkboxLabel}>Recurring request</Text>
                </TouchableOpacity>

                {/* Pickup Time */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Pickup Time</Text>
                    <View style={styles.rowBetween}>
                        <Text style={styles.staticValue}>{pickupTime}</Text>
                        <Clock width={18} height={18} />
                    </View>
                </View>

                {/* Upload a Photo */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Upload a Photo</Text>
                    <View style={styles.fileRow}>
                        <TouchableOpacity style={styles.chooseFileBtn} onPress={onChooseFile} activeOpacity={0.8}>
                            <Text style={styles.chooseFileText}>Choose file</Text>
                        </TouchableOpacity>
                        <Text style={styles.fileTypesText}>File type: jpg , png , webp</Text>
                    </View>
                    {selectedFile ? (
                        <View style={styles.fileChip}>
                            <Text style={styles.fileChipText} numberOfLines={1} ellipsizeMode="middle">
                                {selectedFile}
                            </Text>
                            <TouchableOpacity onPress={onRemoveFile} style={styles.fileChipCloseBtn}>
                                <Text style={styles.fileChipClose}>×</Text>
                            </TouchableOpacity>
                        </View>
                    ) : null}
                </View>

                {/* Upload Aadhar */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Upload Aadhar</Text>
                    <View style={styles.fileRow}>
                        <TouchableOpacity style={styles.chooseFileBtn} onPress={onChooseAadhar} activeOpacity={0.8}>
                            <Text style={styles.chooseFileText}>Choose file</Text>
                        </TouchableOpacity>
                        <Text style={styles.fileTypesText}>File type: jpg , png , webp</Text>
                    </View>
                    {selectedAadhar ? (
                        <View style={styles.fileChip}>
                            <Text style={styles.fileChipText} numberOfLines={1} ellipsizeMode="middle">
                                {selectedAadhar}
                            </Text>
                            <TouchableOpacity onPress={onRemoveAadhar} style={styles.fileChipCloseBtn}>
                                <Text style={styles.fileChipClose}>×</Text>
                            </TouchableOpacity>
                        </View>
                    ) : null}
                </View>

                {/* Reason */}
                <View style={styles.inputContainer}>
                    <Text style={styles.floatingLabel}>Reason</Text>
                    <TextInput
                        style={styles.textArea}
                        multiline
                        numberOfLines={3}
                        placeholder="Personal Reason"
                        placeholderTextColor="#999"
                    />
                    <TouchableOpacity style={styles.msgIconWrapper}>
                        <Msg />
                    </TouchableOpacity>
                </View>

                {/* Save info checkbox */}
                <TouchableOpacity
                    style={styles.checkboxRow}
                    onPress={() => setSaveInfo(!saveInfo)}
                    activeOpacity={0.7}
                >
                    <View style={[styles.checkboxBase, saveInfo ? styles.checkboxChecked : styles.checkboxUnchecked]}>
                        {saveInfo && <SimpleTick size={14} />}
                    </View>
                    <Text style={styles.checkboxLabel}>Save this information for future use</Text>
                </TouchableOpacity>

                {/* Buttons */}
                <View style={styles.buttonRow}>
                    <TouchableOpacity style={styles.cancelBtn} activeOpacity={0.7}>
                        <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.submitBtn} activeOpacity={0.8}>
                        <Text style={styles.submitText}>Submit</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default PickupRequestScreen;

/* -------------------- Styles -------------------- */
const TEAL = "#1A9C98";
const MUTED = "#888";

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: "#fff" },

    pageTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 18,
        marginTop: -25,
        marginBottom: 12,
        color: "#000",
    },

    /* Person cards */
    cardRow: { flexDirection: "row", marginBottom: 16 },
    personCard: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 16,
        paddingVertical: 18,
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    personCardUnselected: {
        backgroundColor: "#F2F2F2", // grey background for unselected
        borderColor: "transparent",
    },
    personCardSelected: {
        backgroundColor: "#DBF8FF", // light blue for selected
        borderColor: "#3C7EFF",
    },

    cardContentRow: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    tickCircle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },

    tickCircleSelected: {
        backgroundColor: "#EAF2FF",
        borderWidth: 2,
        borderColor: "#3C7EFF",
    },
    tickCircleUnselected: {
        backgroundColor: "#E0E0E0",
        borderWidth: 2,
        borderColor: "#999",
    },

    personDetails: {
        flex: 1,
    },
    personName: {
        fontFamily: "Poppins",
        fontSize: 15,
        fontWeight: "600",
        color: "#000",
    },
    personRelation: {
        fontFamily: "Poppins",
        fontSize: 13,
        color: "#555",
        marginTop: 2,
    },
    personPhone: {
        fontFamily: "Poppins",
        fontSize: 12,
        color: "#777",
        marginTop: 1,
    },

    /* Form Card */
    card: {
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#eee",
        padding: 16,
        backgroundColor: "#fff",
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 3,
    },
    title: { fontFamily: "Poppins-SemiBold", fontSize: 16, marginBottom: 16, color: "#000" },

    inputContainer: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 10,
        marginBottom: 32,
        position: "relative",
    },
    floatingLabel: {
        fontFamily: "Poppins-Medium",
        position: "absolute",
        top: -10,
        left: 12,
        backgroundColor: "#fff",
        paddingHorizontal: 4,
        fontSize: 12,
        color: "#555",
    },
    staticValue: { fontFamily: "Poppins-Regular", fontSize: 14, color: "#333" },
    rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },

    textArea: {
        fontFamily: "Poppins-Regular",
        minHeight: 60,
        textAlignVertical: "top",
        fontSize: 14,
        color: "#333",
        padding: 6,
    },

    fileRow: { flexDirection: "row", alignItems: "center" },
    chooseFileBtn: {
        backgroundColor: "#f2f2f2",
        borderRadius: 6,
        paddingVertical: 8,
        paddingHorizontal: 12,
        marginRight: 8,
    },
    chooseFileText: { fontFamily: "Poppins-Medium", fontSize: 13, color: "#333" },
    fileTypesText: { fontFamily: "Poppins-Regular", fontSize: 12, color: MUTED },
    fileChip: {
        alignSelf: "flex-start",
        marginTop: 8,
        backgroundColor: "#f2f2f2",
        borderRadius: 8,
        paddingVertical: 6,
        paddingHorizontal: 10,
        flexDirection: "row",
        alignItems: "center",
    },
    fileChipText: { fontFamily: "Poppins-Regular", fontSize: 13, color: "#333", maxWidth: 220, flexShrink: 1 },
    fileChipCloseBtn: { marginLeft: 8, paddingHorizontal: 6 },
    fileChipClose: { fontFamily: "Poppins-Bold", fontSize: 16, color: MUTED, lineHeight: 16 },

    checkboxRow: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
    checkboxBase: {
        width: 18,
        height: 18,
        borderRadius: 6,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 8,
    },
    checkboxUnchecked: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#aaa" },
    checkboxChecked: { backgroundColor: TEAL, borderWidth: 1, borderColor: TEAL },
    checkboxLabel: { fontFamily: "Poppins-Regular", fontSize: 14, color: "#333" },

    buttonRow: { flexDirection: "row", justifyContent: "flex-end", marginTop: 10 },
    cancelBtn: { paddingVertical: 10, paddingHorizontal: 16, marginRight: 10 },
    cancelText: { fontFamily: "Poppins-Medium", fontSize: 14, color: "#555" },
    submitBtn: { paddingVertical: 10, paddingHorizontal: 24, borderRadius: 25, borderWidth: 1, borderColor: "red" },
    submitText: { fontFamily: "Poppins-SemiBold", color: "red", fontSize: 14 },
    msgIconWrapper: { position: "absolute", bottom: 8, right: 8 },
});
