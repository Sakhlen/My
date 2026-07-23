import React from "react";
import {
    View,
    Text,
    Modal,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    Image,
} from "react-native";
import { Cross, RedTick } from "../assets/svgs/MenuSVGS"; // ✅ keep your red tick

const { width, height } = Dimensions.get("window");

const SwitchScreen = ({ visible, onClose }) => {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.sheet}>
                    {/* Grey Handle Bar */}
                    <View style={styles.handleBar} />

                    {/* Header Row */}
                    <View style={styles.headerRow}>
                        <Text style={styles.title}>Switch to a new account</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Cross size={22} color="#111" />
                        </TouchableOpacity>
                    </View>

                    {/* Example account list */}
                    <TouchableOpacity style={styles.accountRow}>
                        <Image
                            source={require("../assets/student.png")}
                            style={styles.avatar}
                        />
                        <Text style={styles.accountName}>Aishwarya Rai</Text>
                        {/* ✅ Use your red tick */}
                        <RedTick size={24} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.accountRow}>
                        <Image
                            source={require("../assets/student.png")}
                            style={styles.avatar}
                        />
                        <Text style={styles.accountName}>Shreya Rai</Text>
                        {/* ✅ Empty circle when not selected */}
                        <View style={styles.radioUnselected} />
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0,0,0,0.4)", // dim background
    },
    sheet: {
        backgroundColor: "#fff",
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        paddingHorizontal: width * 0.05,
        paddingBottom: height * 0.03,
        paddingTop: 10,
    },
    handleBar: {
        width: 40,
        height: 5,
        borderRadius: 3,
        backgroundColor: "#ccc",
        alignSelf: "center",
        marginBottom: 10,
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
    },
    title: {
        fontSize: width * 0.045,
        fontFamily: "Poppins-SemiBold",
        color: "#333",
    },
    accountRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 12,
    },
    accountName: {
        fontSize: width * 0.043,
        fontFamily: "Poppins-Regular",
        color: "#111",
        flex: 1,
    },
    radioUnselected: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: "red",
        backgroundColor: "transparent",
    },
});

export default SwitchScreen;
