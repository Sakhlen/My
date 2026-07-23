import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Modal,
    TouchableWithoutFeedback,
} from "react-native";
import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from "react-native-responsive-dimensions";

const resources = [
    {
        type: "Movie",
        title: "Hygiene/Germs",
        description: "Animated movie on Hygiene and Germs",
        linkText: "View",
    },
    {
        type: "Colourbook",
        title: "English Alphabet",
        description: "Colour book for learning English alphabets playfully",
        linkText: "View",
    },
];

const AdditionalResource = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedResource, setSelectedResource] = useState(null);

    const handleOpenModal = (res) => {
        setSelectedResource(res);
        setModalVisible(true);
    };

    return (
        <View style={{ flex: 1, backgroundColor: "#fff" }}>
            <ScrollView contentContainerStyle={styles.container}>
                {resources.map((res, index) => (
                    <View key={index} style={styles.outerCard}>
                        <Text style={styles.titleText}>
                            {res.type}:{" "}
                            <Text style={styles.titleHighlight}>{res.title}</Text>
                        </Text>

                        <View style={styles.innerWhiteCard}>
                            <Text style={styles.description}>{res.description}</Text>
                            <TouchableOpacity onPress={() => handleOpenModal(res)}>
                                <Text style={styles.linkText}>
                                    Click here to{" "}
                                    <Text style={styles.blueText}>{res.linkText}</Text>
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </ScrollView>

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
                            <View style={styles.modalCard}>
                                <Text style={styles.modalTitle}>
                                    {selectedResource?.title || "Details"}
                                </Text>
                                <Text style={styles.modalText}>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                                    Pellentesque euismod, nisi vel consectetur interdum, nisl
                                    nisi consectetur nisi, euismod aliquam nisl nunc euismod
                                    nisi.
                                </Text>
                            </View>
                        </TouchableWithoutFeedback>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: responsiveWidth(5),
        backgroundColor: "#fff",
    },
    linkText: {
        fontSize: 13,
        color: "#000",
        fontFamily: "Poppins-Regular",
    },
    blueText: {
        color: "blue",
        fontWeight: "500",
    },
    outerCard: {
        backgroundColor: "#DBF8FF",
        borderRadius: 12,
        padding: responsiveWidth(3),
        marginBottom: responsiveHeight(2),
    },
    titleText: {
        fontSize: responsiveFontSize(2),
        fontFamily: "Poppins-SemiBold",
        color: "#333",
        marginBottom: responsiveHeight(1),
    },
    titleHighlight: {
        fontFamily: "Poppins-Regular",
        color: "#6E6E6E",
    },
    innerWhiteCard: {
        backgroundColor: "#fff",
        borderRadius: 10,
        paddingVertical: responsiveHeight(1.5),
        paddingHorizontal: responsiveWidth(3),
    },
    description: {
        fontSize: responsiveFontSize(1.8),
        fontFamily: "Poppins-Regular",
        color: "#666",
        marginBottom: responsiveHeight(1),
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalCard: {
        width: "85%",
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: responsiveWidth(5),
        elevation: 5,
    },
    modalTitle: {
        fontSize: responsiveFontSize(2.2),
        fontFamily: "Poppins-SemiBold",
        marginBottom: responsiveHeight(1.5),
        color: "#333",
    },
    modalText: {
        fontSize: responsiveFontSize(1.9),
        fontFamily: "Poppins-Regular", // ✅ using Poppins here
        color: "#555",
    },
});

export default AdditionalResource;
