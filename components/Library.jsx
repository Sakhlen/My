import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    SafeAreaView,
    Platform,
    Dimensions,
} from "react-native";
import BackButton from "../assets/svgs/Backbutton";
import BookHistory from "../screens/BookHistory";
import RequestBook from "../screens/RequestBook";
import { useNavigation } from "@react-navigation/native";
import { Info } from "../assets/svgs/MenuSVGS";
import BottomNavBar from "../components/BottomNavBar";
import ChatScreen from "../screens/ChatScreen";
import NotificationScreen from "../screens/NotificationScreen";
import ProfileScreen from "../screens/ProfileScreen";

const { width } = Dimensions.get("window");
const guidelineBaseWidth = 375; // base iPhone 8 width
const scale = (size) => (width / guidelineBaseWidth) * size;

const Library = () => {
    const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState("issued");
    const [activeTabb, setActiveTabb] = useState("Home");

    const books = [
        {
            id: 1,
            title: "Fruits",
            issuedOn: "05-nov-2024",
            submissionOn: "10-nov-2024",
            daysLeft: 25,
            img: require("../assets/bk1.png"),
        },
        {
            id: 2,
            title: "Goodnight Bear",
            issuedOn: "15-dec-2024",
            submissionOn: "20-dec-2024",
            daysLeft: 35,
            img: require("../assets/bk2.png"),
        },
        {
            id: 3,
            title: "My First Book",
            issuedOn: "12-oct-2024",
            submissionOn: "30-nov-2024",
            daysLeft: 50,
            img: require("../assets/bk3.png"),
        },
    ];

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor="white" />

            {activeTabb === "Home" && (
                <View style={styles.container}>
                    {/* Header */}
                    <View style={styles.headerRow}>
                        <View style={styles.headerLeft}>
                            <TouchableOpacity
                                style={styles.backButton}
                                onPress={() => navigation.replace("Main")}
                            >
                                <BackButton />
                            </TouchableOpacity>
                            <Text style={styles.headerText}>Library</Text>
                        </View>

                        <TouchableOpacity onPress={() => { }}>
                            <Info width={24} height={24} />
                        </TouchableOpacity>
                    </View>

                    {/* Divider line */}
                    <View style={styles.divider} />

                    {/* Tabs */}
                    <View style={styles.tabsRow}>
                        {["issued", "history", "request"].map((tab, idx) => {
                            const isActive = activeTab === tab;
                            const tabText =
                                tab === "issued"
                                    ? "Issued Books"
                                    : tab === "history"
                                        ? "Book History"
                                        : "Request Book";
                            return (
                                <TouchableOpacity
                                    key={idx}
                                    style={isActive ? styles.activeTab : styles.inactiveTab}
                                    onPress={() => setActiveTab(tab)}
                                >
                                    <Text style={isActive ? styles.activeTabText : styles.inactiveTabText}>
                                        {tabText}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                    {/* Tab Content */}
                    {activeTab === "issued" && (
                        <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
                            {books.map((book) => (
                                <View key={book.id} style={styles.card}>
                                    <Image source={book.img} style={styles.bookImg} resizeMode="cover" />
                                    <View style={styles.bookDetails}>
                                        <Text style={styles.bookTitle}>{book.title}</Text>
                                        <View style={styles.row}>
                                            <Text style={styles.bookLabel}>Issued On: </Text>
                                            <Text style={styles.bookDate}>{book.issuedOn}</Text>
                                        </View>
                                        <View style={styles.row}>
                                            <Text style={styles.bookLabel}>Submission On: </Text>
                                            <Text style={styles.bookDate}>{book.submissionOn}</Text>
                                        </View>
                                    </View>
                                    <View style={styles.daysLeftBox}>
                                        <Text style={styles.daysLeftText}>{book.daysLeft} days left</Text>
                                    </View>
                                </View>
                            ))}
                        </ScrollView>
                    )}
                    {activeTab === "history" && <BookHistory />}
                    {activeTab === "request" && <RequestBook />}
                </View>
            )}

            {activeTabb === "Chat" && <ChatScreen />}
            {activeTabb === "Notifications" && <NotificationScreen />}
            {activeTabb === "Profile" && <ProfileScreen />}

            {activeTabb !== "Chat" && (
                <BottomNavBar activeTab={activeTabb} setActiveTab={setActiveTabb} />
            )}
        </SafeAreaView>
    );
};

export default Library;

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: "white" },
    container: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: Platform.OS === "android" ? 36 : 8,
        backgroundColor: "white",
    },

    /* Header */
    headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
    headerLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
    backButton: { marginRight: 8 },
    headerText: { fontSize: 18, fontFamily: "Poppins-SemiBold", color: "#0B1726" },

    /* Divider line */
    divider: { height: 1, backgroundColor: "#E6E9EE", marginBottom: 12 },

    /* Tabs */
    tabsRow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
    activeTab: { marginRight: 20, paddingBottom: 8, borderBottomWidth: 2, borderBottomColor: "#2F80ED" },
    activeTabText: { fontFamily: "Poppins-SemiBold", fontSize: 14, color: "#2F80ED" },
    inactiveTab: { marginRight: 20, paddingBottom: 8 },
    inactiveTabText: { fontFamily: "Poppins-Regular", fontSize: 14, color: "#9AA0A6" },

    /* Card */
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
    bookImg: { width: 64, height: 86, borderRadius: 8, marginRight: 12, backgroundColor: "#f2f2f2" },
    bookDetails: { flex: 1, paddingRight: 70 },
    bookTitle: { fontFamily: "Poppins-SemiBold", fontSize: 16, color: "#0B1726", marginBottom: 6 },
    row: { flexDirection: "row", alignItems: "center", marginBottom: 2 },
    bookLabel: { fontFamily: "Poppins-Medium", color: "#0B1726", fontSize: 12 },
    bookDate: { fontFamily: "Poppins-Regular", color: "#667085", fontSize: 12 },

    /* Days-left pill */
    daysLeftBox: {
        position: "absolute",
        top: 10,
        right: 6,
        backgroundColor: "#FFF1E5",
        paddingVertical: 3,
        paddingHorizontal: 10,
        borderRadius: 12,
        borderWidth: 0.5,
        borderColor: "#FFE1C9",
    },
    daysLeftText: { fontFamily: "Poppins-Medium", fontSize: 11.5, color: "#FF8C42" },

    /* Modal */
    modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", alignItems: "center", padding: 20 },
    modalContent: { backgroundColor: "#fff", borderRadius: 12, padding: 20, width: "90%", elevation: 5 },
    modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
    modalTitle: { fontSize: 16, fontFamily: "Poppins-SemiBold", color: "#0B1726" },
    modalMessage: { fontSize: 14, fontFamily: "Poppins-Regular", color: "#444", marginTop: 4 },
});
