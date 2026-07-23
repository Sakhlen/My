import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    Modal,
    TouchableOpacity,
    TouchableWithoutFeedback,
} from "react-native";
import { Bookicon } from "../assets/svgs/MenuSVGS";

const BookHistory = () => {
    const [modalVisible, setModalVisible] = useState(false);

    return (
        <View style={styles.card}>
            {/* Book Image */}
            <Image
                source={require("../assets/bk3.png")}
                style={styles.bookImg}
                resizeMode="cover"
            />

            {/* Book Details */}
            <View style={styles.bookDetails}>
                <Text style={styles.bookTitle}>My First Book</Text>

                <View style={styles.row}>
                    <Text style={styles.bookLabel}>Issued On: </Text>
                    <Text style={styles.bookDate}>12-oct-2024</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.bookLabel}>Submission On: </Text>
                    <Text style={styles.bookDate}>30-Nov-2024</Text>
                </View>
            </View>

            {/* Submitted Badge with clickable icon */}
            <View style={styles.submittedContainer}>
                <TouchableOpacity onPress={() => setModalVisible(true)}>
                    <Bookicon style={styles.icon} />
                </TouchableOpacity>

                <View style={styles.submittedBox}>
                    <Text style={styles.submittedText}>Submitted</Text>
                </View>
            </View>

            {/* Modal */}
            <Modal
                visible={modalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setModalVisible(false)}
            >
                <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
                    <View style={styles.modalOverlay}>
                        <TouchableWithoutFeedback>
                            <View style={styles.modalContent}>
                                <Text style={styles.modalTitle}> Librarian Comment </Text>
                                <Text style={styles.modalMessage}>
                                    Page no. 2, 3 & 4 was damaged, Fine is charged for the same.
                                </Text>
                            </View>
                        </TouchableWithoutFeedback>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>
        </View>
    );
};

export default BookHistory;

const styles = StyleSheet.create({
    card: {
        position: "relative",
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 14,
        marginBottom: 14,
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 6 },
        elevation: 3,
    },
    bookImg: {
        width: 64,
        height: 86,
        borderRadius: 8,
        marginRight: 12,
        backgroundColor: "#f2f2f2",
    },
    bookDetails: {
        flex: 1,
        paddingRight: 70,
    },
    bookTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 16,
        color: "#0B1726",
        marginBottom: 6,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 2,
    },
    bookLabel: {
        fontFamily: "Poppins-Medium",
        color: "#0B1726",
        fontSize: 12,
    },
    bookDate: {
        fontFamily: "Poppins-Regular",
        color: "#667085",
        fontSize: 12,
    },

    submittedContainer: {
        position: "absolute",
        top: 10,
        right: 8,
        flexDirection: "row",
        alignItems: "center",
    },
    icon: {
        marginRight: 7,
        transform: [{ translateX: -8 }],
    },
    submittedBox: {
        backgroundColor: "lightgrey",
        paddingVertical: 3,
        paddingHorizontal: 10,
        borderRadius: 19,
        borderWidth: 0.5,
        borderColor: "lightgrey",
    },
    submittedText: {
        fontFamily: "Poppins-Medium",
        fontSize: 11.5,
        color: "black",
    },

    /* Modal styles */
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    modalContent: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 20,
        width: "90%",
        elevation: 5,
    },
    modalTitle: {
        fontSize: 16,
        fontFamily: "Poppins-SemiBold",
        color: "#0B1726",
        marginBottom: 8,
    },
    modalMessage: {
        fontSize: 14,
        fontFamily: "Poppins-Regular",
        color: "#444",
    },
});
