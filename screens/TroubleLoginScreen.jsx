// TroubleLogin.js
import React, { useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import BackButton from "../assets/svgs/Backbutton"
import { useNavigation } from "@react-navigation/native";
import DropDown from "../assets/svgs/Dropdown"
import TelePhone from "../assets/svgs/Telephone"

export default function TroubleLogin() {
    const [category] = useState("App Issue");
    const [issue, setIssue] = useState(
        "I am unable to login to the app. It says userid/ password incorrect."
    );
    const [fileName] = useState("App__loginscreenshot.jpeg");

    // Inside your component:
    const navigation = useNavigation();


    return (
        <SafeAreaView style={styles.safe}>
            {/* ✅ White status bar */}
            <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

            <ScrollView contentContainerStyle={styles.scroll}>
                {/* back */}
                <View style={styles.header}>
                    <TouchableOpacity
                        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                        onPress={() => navigation.navigate("Login")}
                    >
                        <BackButton size={wp("5%")} color="#111" />
                    </TouchableOpacity>

                </View>

                {/* card */}
                <View style={styles.card}>
                    <Text style={styles.title}>Having Trouble login?</Text>

                    {/* Category */}
                    <View style={styles.fieldWrap}>
                        <View style={styles.legendHolder}>
                            <Text style={styles.legend}>Category</Text>
                        </View>

                        <View style={[styles.inputBox, styles.rowBetween]}>
                            <Text style={styles.valueText}>{category}</Text>
                            <DropDown size={wp("4.5%")} color="#A7A7A7" />
                        </View>
                    </View>

                    {/* Upload File */}
                    <View style={styles.fieldWrap}>
                        <View style={styles.legendHolder}>
                            <Text style={styles.legend}>Upload File</Text>
                        </View>

                        <View style={styles.inputBox}>
                            <View style={styles.uploadTopRow}>
                                <TouchableOpacity style={styles.chooseBtn}>
                                    <Text style={styles.chooseText}>Choose file</Text>
                                </TouchableOpacity>
                                <Text style={styles.fileTypes}>File type: pdf , jpg , png</Text>
                            </View>

                            <View style={styles.fileChipRow}>
                                <Text style={styles.fileChipText}>{fileName}</Text>
                                <Text style={styles.fileChipClose}>×</Text>
                            </View>
                        </View>
                    </View>

                    {/* Describe the Issue */}
                    <View style={styles.fieldWrap}>
                        <View style={styles.legendHolder}>
                            <Text style={styles.legend}>Describe the Issue</Text>
                        </View>

                        <TextInput
                            value={issue}
                            onChangeText={setIssue}
                            multiline
                            style={[styles.inputBox, styles.textArea, styles.valueText]}
                            textAlignVertical="top"
                        />
                    </View>

                    {/* actions */}
                    <View style={styles.actionsRow}>
                        <TouchableOpacity>
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.submitBtn}>
                            <Text style={styles.submitText}>Submit</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* OR divider */}
                <View style={styles.orRow}>
                    <View style={styles.divider} />
                    <Text style={styles.orText}>OR</Text>
                    <View style={styles.divider} />
                </View>

                {/* Contact School */}
                <TouchableOpacity style={styles.contactBtn}>
                    <TelePhone size={wp("4.5%")} color="#535353" />
                    <Text style={styles.contactText}> Contact School</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const BORDER = "#E7E7E7";

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: "#FFFFFF" },
    scroll: { paddingHorizontal: wp("4%"), paddingBottom: hp("5%") },
    header: {
        paddingTop: hp("3%"),
        paddingBottom: hp("1.5%"),
        marginBottom: hp("2.5%"),
    },

    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: wp("3%"),
        borderWidth: 1,
        borderColor: "#F1F1F1",
        padding: wp("4%"),
    },
    title: {
        fontSize: wp("4%"),
        fontWeight: "600",
        color: "#111",
        marginBottom: hp("3%"),
        fontFamily: "Poppins-SemiBold", // ✅ Poppins
    },
    rowBetween: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    /* --- Field with legend (label on border) --- */
    fieldWrap: { marginBottom: hp("2.5%"), position: "relative" },
    legendHolder: {
        position: "absolute",
        top: -hp("1.2%"),
        left: wp("3%"),
        backgroundColor: "#FFFFFF",
        paddingHorizontal: wp("1.5%"),
        zIndex: 2,
    },
    legend: {
        fontSize: wp("3%"),
        color: "#656565",
        fontFamily: "Poppins-Regular", // ✅ Poppins
    },

    inputBox: {
        borderWidth: 1,
        borderColor: BORDER,
        borderRadius: wp("2.5%"),
        paddingHorizontal: wp("3%"),
        paddingVertical: hp("1.3%"),
        minHeight: hp("5.5%"),
        justifyContent: "center",
    },

    valueText: {
        fontSize: wp("3.5%"),
        color: "#111",
        fontFamily: "Poppins-Regular", // ✅ Poppins
    },

    /* Upload content */
    uploadTopRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: hp("1%"),
    },
    chooseBtn: {
        backgroundColor: "#EFEFEF",
        paddingVertical: hp("0.7%"),
        paddingHorizontal: wp("3%"),
        borderRadius: wp("2%"),
    },
    chooseText: {
        fontSize: wp("3.2%"),
        color: "#111",
        fontFamily: "Poppins-Medium", // ✅ Poppins
    },
    fileTypes: {
        fontSize: wp("2.8%"),
        color: "#8F8F8F",
        fontFamily: "Poppins-Regular", // ✅ Poppins
    },

    fileChipRow: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: BORDER,
        borderRadius: wp("2%"),
        paddingVertical: hp("0.7%"),
        paddingHorizontal: wp("2.5%"),
        justifyContent: "space-between",
    },
    fileChipText: {
        fontSize: wp("3.2%"),
        color: "#3E3E3E",
        flex: 1,
        marginRight: wp("2%"),
        fontFamily: "Poppins-Regular", // ✅ Poppins
    },
    fileChipClose: {
        fontSize: wp("4%"),
        color: "#9E9E9E",
        fontFamily: "Poppins-Regular", // ✅ Poppins
    },

    /* Textarea */
    textArea: {
        minHeight: hp("12%"),
        paddingTop: hp("1%"),
        paddingBottom: hp("1%"),
    },

    /* Actions */
    actionsRow: {
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        marginTop: hp("1%"),
    },
    cancelText: {
        fontSize: wp("3.5%"),
        color: "#6D6D6D",
        marginRight: wp("5%"),
        fontFamily: "Poppins-Regular", // ✅ Poppins
    },
    submitBtn: {
        borderWidth: 1,
        borderColor: "#E53935",
        paddingVertical: hp("0.9%"),
        paddingHorizontal: wp("5%"),
        borderRadius: wp("2%"),
    },
    submitText: {
        color: "#E53935",
        fontSize: wp("3.5%"),
        fontWeight: "600",
        fontFamily: "Poppins-SemiBold", // ✅ Poppins
    },

    /* OR + contact */
    orRow: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: hp("3%"),
    },
    divider: { flex: 1, height: 1, backgroundColor: "#EFEFEF" },
    orText: {
        marginHorizontal: wp("2.5%"),
        color: "#9B9B9B",
        fontSize: wp("3%"),
        fontFamily: "Poppins-Regular", // ✅ Poppins
    },

    contactBtn: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: hp("1.8%"),
        borderWidth: 1,
        borderColor: BORDER,
        borderRadius: wp("3%"),
    },
    contactText: {
        fontSize: wp("3.5%"),
        color: "#535353",
        fontFamily: "Poppins-Medium", // ✅ Poppins
    },
});
