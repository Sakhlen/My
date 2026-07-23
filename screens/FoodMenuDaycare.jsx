import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    TouchableOpacity,
} from "react-native";
import Modal from "react-native-modal";

const FoodMenuDayCare = () => {
    const meals = [
        { id: 1, title: "Vegetable Salad", type: "Breakfast" },
        { id: 2, title: "Vegetable Salad", type: "Lunch" },
        { id: 3, title: "Vegetable Salad", type: "Snacks" },
    ];

    const [selectedMeal, setSelectedMeal] = useState(null);

    const openModal = (meal) => setSelectedMeal(meal);
    const closeModal = () => setSelectedMeal(null);

    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {meals.map((meal) => (
                    <TouchableOpacity
                        key={meal.id}
                        activeOpacity={1}
                        onPress={() => openModal(meal)}
                    >
                        <View style={styles.card}>
                            {/* Image */}
                            <Image source={require("../assets/food.jpg")} style={styles.image} />

                            {/* Text Section */}
                            <View style={styles.textContainer}>
                                <Text style={styles.title}>{meal.title}</Text>
                                <Text style={styles.description}>
                                    Light, crunchy, and colorful — a simple mix of cucumber, tomato,
                                    and carrot that kids enjoy.
                                </Text>
                            </View>

                            {/* Tag */}
                            <View style={styles.tag}>
                                <Text style={styles.tagText}>{meal.type}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* -------------------- MODAL -------------------- */}
            <Modal
                isVisible={!!selectedMeal}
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

                    {/* Modal Header */}
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>
                            {selectedMeal?.title} - {selectedMeal?.type}
                        </Text>
                        <TouchableOpacity
                            onPress={closeModal}
                            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        >
                            <Text style={styles.closeText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Divider */}
                    <View style={styles.divider} />

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {/* Description */}
                        <View style={styles.modalCard}>
                            <Text style={styles.cardTitle}>Description</Text>
                            <Text style={styles.cardText}>
                                Light, crunchy, and colorful — a simple mix of cucumber, tomato,
                                and carrot that kids enjoy.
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

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    card: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 17,
        padding: 12,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
        position: "relative",
        alignItems: "center",
    },
    image: { width: 90, height: 90, borderRadius: 12 },
    textContainer: { flex: 1, marginLeft: 12, paddingRight: 40 },
    title: { fontSize: 16, fontFamily: "Poppins-SemiBold", color: "#000", marginBottom: 4 },
    description: { fontSize: 13, fontFamily: "Poppins-Regular", color: "#555", lineHeight: 18 },
    tag: { position: "absolute", top: 10, right: 3, backgroundColor: "#FFE8CC", paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
    tagText: { fontSize: 10, fontFamily: "Poppins-Medium", color: "#7A4B14" },

    modal: { justifyContent: "flex-end", margin: 0 },
    modalContent: { backgroundColor: "#fff", borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: "80%" },
    modalGrabber: { width: 40, height: 4, borderRadius: 2, backgroundColor: "#D8D8D8", alignSelf: "center", marginBottom: 10 },
    modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
    modalTitle: { fontFamily: "Poppins-SemiBold", fontSize: 18, color: "#333" },
    closeText: { fontFamily: "Poppins-SemiBold", fontSize: 18, color: "#333" },
    divider: { height: 1, backgroundColor: "#E6EEF6", marginBottom: 12 },

    modalCard: { borderWidth: 1, borderColor: "#BAD5EA", borderRadius: 12, padding: 16, marginBottom: 12, backgroundColor: "#fff" },
    cardTitle: { fontFamily: "Poppins-SemiBold", fontSize: 16, color: "#333", marginBottom: 6 },
    cardText: { fontFamily: "Poppins-Regular", fontSize: 14, color: "#555" },

    recommendation: { backgroundColor: "#F9FAFB", padding: 16, borderRadius: 12 },
    recTitle: { fontFamily: "Poppins-SemiBold", fontSize: 16, marginBottom: 6, color: "#333" },
    recText: { fontFamily: "Poppins-Regular", fontSize: 14, color: "#555", lineHeight: 20 },
});

export default FoodMenuDayCare;
