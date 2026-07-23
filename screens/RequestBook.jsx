import React, { useState, useRef } from "react";
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TextInput,
    FlatList,
    Image,
    TouchableOpacity,
    Modal,
    Animated,
    TouchableWithoutFeedback,
} from "react-native";
import { Cross } from "../assets/svgs/MenuSVGS";
import Svg, { Path, Circle } from "react-native-svg";

const TickIcon = ({ width = 16, height = 16 }) => (
    <Svg width={width} height={height} viewBox="0 0 16 17" fill="none">
        <Path
            d="M8 0.515625C3.58175 0.515625 0 4.09737 0 8.51562C0 12.9341 3.58175 16.5156 8 16.5156C12.4185 16.5156 16 12.9341 16 8.51562C16 4.09737 12.4185 0.515625 8 0.515625ZM8 15.5314C4.14025 15.5314 1 12.3754 1 8.51559C1 4.65584 4.14025 1.51559 8 1.51559C11.8597 1.51559 15 4.65586 15 8.51559C15 12.3753 11.8597 15.5314 8 15.5314ZM11.1927 5.58838L6.49898 10.3116L4.38523 8.19788C4.18998 8.00262 3.87348 8.00262 3.67798 8.19788C3.48273 8.39313 3.48273 8.70963 3.67798 8.90487L6.15273 11.3799C6.34798 11.5749 6.66448 11.5749 6.85998 11.3799C6.88248 11.3574 6.90175 11.3329 6.91925 11.3074L11.9003 6.29561C12.0953 6.10036 12.0953 5.78386 11.9003 5.58838C11.7048 5.39313 11.3883 5.39313 11.1927 5.58838Z"
            fill="#088300"
        />
    </Svg>
);


const books = [
    {
        id: "1",
        title: "My First Book",
        author: "vasco degama",
        image: require("../assets/bk1.png"),
    },
    {
        id: "2",
        title: "My Second Book",
        author: "john smith",
        image: require("../assets/bk2.png"),
    },
    {
        id: "3",
        title: "Fruits",
        author: "food expert",
        image: require("../assets/bk3.png"),
    },
    {
        id: "4",
        title: "Goodnight Bear",
        author: "emma brown",
        image: require("../assets/bk1.png"),
    },
];

const Search = ({ color = "black", size = 21 }) => (
    <Svg width="39" height="49" viewBox="0 0 49 49" fill="none" xmlns="http://www.w3.org/2000/svg">
        <Circle cx="24" cy="24" r="24" fill="white" fill-opacity="0.8" />
        <Path d="M33.67 35.0258L26.11 27.4658C25.51 27.9458 24.82 28.3258 24.04 28.6058C23.26 28.8858 22.43 29.0258 21.55 29.0258C19.37 29.0258 17.525 28.2708 16.015 26.7608C14.505 25.2508 13.75 23.4058 13.75 21.2258C13.75 19.0458 14.505 17.2008 16.015 15.6908C17.525 14.1808 19.37 13.4258 21.55 13.4258C23.73 13.4258 25.575 14.1808 27.085 15.6908C28.595 17.2008 29.35 19.0458 29.35 21.2258C29.35 22.1058 29.21 22.9358 28.93 23.7158C28.65 24.4958 28.27 25.1858 27.79 25.7858L35.35 33.3458L33.67 35.0258ZM21.55 26.6258C23.05 26.6258 24.325 26.1008 25.375 25.0508C26.425 24.0008 26.95 22.7258 26.95 21.2258C26.95 19.7258 26.425 18.4508 25.375 17.4008C24.325 16.3508 23.05 15.8258 21.55 15.8258C20.05 15.8258 18.775 16.3508 17.725 17.4008C16.675 18.4508 16.15 19.7258 16.15 21.2258C16.15 22.7258 16.675 24.0008 17.725 25.0508C18.775 26.1008 20.05 26.6258 21.55 26.6258Z" fill="#8E8E8E" />
    </Svg>

);


const RequestBook = () => {
    const [selectedBook, setSelectedBook] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const slideAnim = useRef(new Animated.Value(0)).current;

    const openModal = (book) => {
        setSelectedBook(book);
        setSubmitted(false);
        setModalVisible(true);

        Animated.timing(slideAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
        }).start();
    };

    const closeModal = () => {
        Animated.timing(slideAnim, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start(() => setModalVisible(false));
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => openModal(item)}>
            <Image source={item.image} style={styles.bookImage} />
            <Text style={styles.bookTitle}>{item.title}</Text>
        </TouchableOpacity>
    );

    const translateY = slideAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [500, 0], // stays at bottom instead of sliding to top
        extrapolate: "clamp",
    });


    return (
        <SafeAreaView style={styles.container}>
            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <TextInput
                    placeholder="Search for book"
                    placeholderTextColor="#A0A0A0"
                    style={styles.searchInput}
                />
                <Search width={20} height={20} color="#A0A0A0" />
            </View>

            {/* Book Grid */}
            <FlatList
                data={books}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: "space-between" }}
                contentContainerStyle={styles.list}
            />

            {/* Bottom Modal */}
            <Modal transparent visible={modalVisible} animationType="none" onRequestClose={closeModal}>
                <TouchableWithoutFeedback onPress={closeModal}>
                    <View style={styles.modalOverlay} />
                </TouchableWithoutFeedback>

                <Animated.View
                    style={[styles.modalContent, { transform: [{ translateY }] }]}
                >
                    {/* Handle Bar */}
                    <View style={styles.handleBar} />

                    {/* Header */}
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Request book</Text>
                        <TouchableOpacity onPress={closeModal} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                            <Cross width={22} height={22} />
                        </TouchableOpacity>
                    </View>

                    {/* Book Info */}
                    {selectedBook && (
                        <View style={styles.bookDetail}>
                            <Image
                                source={selectedBook.image}
                                style={styles.modalBookImage}
                            />
                            <View style={{ flex: 1, marginLeft: 12 }}>
                                <Text style={styles.bookName}>
                                    {selectedBook.title}
                                </Text>
                                <Text style={styles.bookAuthor}>
                                    Author name: {selectedBook.author}
                                </Text>
                            </View>
                        </View>
                    )}

                    {/* Buttons Row */}
                    <View style={styles.buttonRow}>
                        {/* Cancel as plain text on left */}
                        <TouchableOpacity style={styles.cancelBtn} onPress={closeModal}>
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>

                        {/* Submit as pill on right */}
                        <TouchableOpacity
                            style={[
                                styles.submitBtn,
                                submitted && styles.submitBtnSubmitted,
                            ]}
                            onPress={() => setSubmitted(true)}
                            disabled={submitted}
                        >
                            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
                                {submitted && <TickIcon width={16} height={16} />}
                                <Text
                                    style={[
                                        styles.submitText,
                                        submitted && styles.submitTextSubmitted,
                                        { marginLeft: submitted ? 6 : 0, marginTop: submitted ? 2 : 0 } // moves text down slightly
                                    ]}
                                    numberOfLines={1}
                                    ellipsizeMode="tail"
                                >
                                    {submitted ? "Request Submitted" : "Submit Request"}
                                </Text>

                            </View>
                        </TouchableOpacity>


                    </View>
                </Animated.View>
            </Modal>
        </SafeAreaView>
    );
};

export default RequestBook;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        paddingHorizontal: 16,
    },
    searchContainer: {
        marginTop: 10,
        marginBottom: 20,
        backgroundColor: "#fff",
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 12,
        height: 45,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        fontFamily: "Poppins-Regular",
        color: "#0B1726",
        marginRight: 8,
    },
    list: {
        paddingBottom: 20,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 10,
        alignItems: "center",
        marginBottom: 20,
        width: "48%",
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 6,
        elevation: 3,
    },
    bookImage: {
        width: 100,
        height: 120,
        resizeMode: "contain",
        marginBottom: 8,
    },
    bookTitle: {
        fontSize: 13,
        fontFamily: "Poppins-Medium",
        color: "#0B1726",
        textAlign: "center",
    },

    /* Modal */
    modalOverlay: {
        flex: 1,
        // backgroundColor: "rgba(0,0,0,0.3)",
        justifyContent: "flex-end", // ensures it stays bottom
    },

    modalContent: {
        backgroundColor: "#fff",
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        padding: 20,
        elevation: 6,
    },
    handleBar: {
        width: 50,
        height: 5,
        borderRadius: 3,
        backgroundColor: "#ccc",
        alignSelf: "center",
        marginBottom: 12,
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
    },
    modalTitle: {
        fontSize: 16,
        fontFamily: "Poppins-SemiBold",
        color: "#0B1726",
    },

    bookDetail: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 18,
        backgroundColor: "#fff",
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#eee",
    },
    modalBookImage: {
        width: 60,
        height: 80,
        resizeMode: "contain",
        borderRadius: 8,
    },
    bookName: {
        fontSize: 15,
        fontFamily: "Poppins-Medium",
        color: "#0B1726",
    },
    bookAuthor: {
        fontSize: 13,
        fontFamily: "Poppins-Regular",
        color: "#555",
    },

    buttonRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    cancelBtn: {
        flex: 1,
        alignItems: "flex-start",
        paddingVertical: 12,
        paddingHorizontal: 8,
    },
    cancelText: {
        fontSize: 14,
        fontFamily: "Poppins-Medium",
        color: "#8a8a8a",
    },

    submitBtn: {
        paddingVertical: 12,
        paddingHorizontal: 20, // make flexible instead of width
        borderRadius: 24,
        borderWidth: 1.6,
        borderColor: "red",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row", // optional, ensures children align horizontally
    },

    submitText: {
        fontSize: 14,
        fontFamily: "Poppins-Medium",
        color: "red",
    },

    /* Submitted State */
    submitBtnSubmitted: {
        borderColor: "green",
    },
    submitTextSubmitted: {
        color: "green",
    },
});
