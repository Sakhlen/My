import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
    Platform,
} from "react-native";
import Modal from "react-native-modal";

const FoodMenuSchool = () => {
    const [isModalVisible, setModalVisible] = useState(false);

    const openModal = () => setModalVisible(true);
    const closeModal = () => setModalVisible(false);

    return (
        <View style={styles.container}>
            {/* -------------------- CARD -------------------- */}
            <TouchableOpacity activeOpacity={1} onPress={openModal}>
                <View style={styles.card}>
                    <Image
                        source={require("../assets/food.jpg")}
                        style={styles.image}
                    />
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>Vegetable Salad</Text>
                        <Text style={styles.description}>
                            Light, crunchy, and colorful — a simple mix of cucumber, tomato,
                            and carrot that kids enjoy.
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>

            {/* -------------------- MODAL -------------------- */}
            <Modal
                isVisible={isModalVisible}
                onBackdropPress={closeModal}
                onBackButtonPress={closeModal}
                swipeDirection="down"
                onSwipeComplete={closeModal}
                animationIn="slideInUp"
                animationOut="slideOutDown"
                animationInTiming={400}
                animationOutTiming={400}
                useNativeDriver={true}
                useNativeDriverForBackdrop={true}
                backdropColor="transparent"
                backdropOpacity={0}
                style={styles.modal}
                propagateSwipe
            >
                <View style={styles.modalContent}>
                    {/* Grabber */}
                    <View style={styles.modalGrabber} />

                    {/* Scrollable content */}
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 20 }}
                    >
                        {/* Header */}
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Vegetable Salad Details</Text>
                            <TouchableOpacity
                                onPress={closeModal}
                                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                            >
                                <Text style={styles.closeText}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Divider */}
                        <View style={styles.divider} />

                        {/* First Info Card */}
                        <View style={styles.modalCard}>
                            <Text style={styles.cardTitle}>Description</Text>
                            <Text style={styles.cardText}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                                eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            </Text>
                        </View>

                        {/* Nutrition Info */}
                        <View style={styles.modalCard}>
                            <Text style={styles.cardTitle}>Nutrition</Text>
                            <Text style={styles.cardText}>
                                Calories: 150 kcal{"\n"}
                                Carbs: 12g{"\n"}
                                Protein: 3g{"\n"}
                                Fiber: 4g{"\n"}
                            </Text>
                        </View>

                        {/* Recommendation */}
                        <View style={styles.recommendation}>
                            <Text style={styles.recTitle}>✓ Recommendation</Text>
                            <Text style={styles.recText}>
                                Kids love fresh, crunchy vegetables. Ensure it is served with a
                                light dressing to maintain its nutritional value.
                            </Text>
                        </View>
                    </ScrollView>
                </View>
            </Modal>
        </View>
    );
};

const GREEN_BG = "#E8F8ED";
const GREEN_TXT = "#2F9B48";

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center" },
    card: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        width: "90%",
        marginTop: -20,
    },
    image: { width: 100, height: 100, borderRadius: 10 },
    textContainer: { flex: 1, marginLeft: 12, justifyContent: "center" },
    title: {
        fontSize: 16,
        fontFamily: "Poppins-SemiBold",
        color: "#000",
        marginBottom: 4,
    },
    description: {
        fontSize: 12,
        fontFamily: "Poppins-Regular",
        color: "#555",
    },
    modal: { justifyContent: "flex-end", margin: 0 },
    modalContent: {
        backgroundColor: "#fff",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        maxHeight: "80%",
    },
    modalGrabber: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: "#D8D8D8",
        alignSelf: "center",
        marginBottom: 10,
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },
    modalTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 18,
        color: "#333",
    },
    closeText: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 18,
        color: "#333",
    },
    divider: { height: 1, backgroundColor: "#E6EEF6", marginBottom: 12 },
    modalCard: {
        borderWidth: 1,
        borderColor: "#BAD5EA",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        backgroundColor: "#fff",
    },
    cardTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 16,
        color: "#333",
        marginBottom: 6,
    },
    cardText: {
        fontFamily: "Poppins-Regular",
        fontSize: 14,
        color: "#555",
    },
    recommendation: {
        backgroundColor: "#F9FAFB",
        padding: 16,
        borderRadius: 12,
    },
    recTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 16,
        marginBottom: 6,
        color: "#333",
    },
    recText: {
        fontFamily: "Poppins-Regular",
        fontSize: 14,
        color: "#555",
        lineHeight: 20,
    },
});

export default FoodMenuSchool;
