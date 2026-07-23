import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
    StatusBar,
    Modal,
    TouchableWithoutFeedback,
    FlatList,
    Dimensions,
} from "react-native";
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from "react-native-responsive-dimensions";
import BackButton from "../assets/svgs/Backbutton";
import { CalendarIcon } from "../assets/svgs/CalendarIcon";
import PostCard from "../components/PostCard";
import { useNavigation } from "@react-navigation/native";
import BottomNavBar from "../components/BottomNavBar";
import { Smiley, Forward, Medal, Heart, Tree, Cracker } from "../assets/svgs/MenuSVGS";
import { Info } from "../assets/svgs/MenuSVGS";

// Screens
import ChatScreen from "../screens/ChatScreen";
import NotificationScreen from "../screens/NotificationScreen";
import ProfileScreen from "../screens/ProfileScreen";

// Local images
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import img5 from "../assets/img5.png";
import img6 from "../assets/img6.png";
import img7 from "../assets/img7.png";
import img8 from "../assets/img8.png";
import img9 from "../assets/img9.png";
import img10 from "../assets/img10.png";
import img11 from "../assets/img11.png";
import img12 from "../assets/img12.png";
import img13 from "../assets/img13.png";
import img14 from "../assets/img14.png";
import img15 from "../assets/img15.png";

const { width } = Dimensions.get("window");

export default function DayCareFeeds() {
    const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState("Home"); // Default tab

    // Modal state
    const [previewImages, setPreviewImages] = useState([]);
    const [startIndex, setStartIndex] = useState(0);
    const [modalVisible, setModalVisible] = useState(false);

    // At the top, inside the component, add new state:
    const [infoModalVisible, setInfoModalVisible] = useState(false);
    const openInfoModal = () => setInfoModalVisible(true);
    const closeInfoModal = () => setInfoModalVisible(false);


    const openPreview = (imagesArray, index = 0) => {
        setPreviewImages(imagesArray);
        setStartIndex(index);
        setModalVisible(true);
    };
    const closePreview = () => setModalVisible(false);

    const stories = [
        { id: 1, src: img1 },
        { id: 2, src: img2 },
        { id: 3, src: img3 },
        { id: 4, src: img4 },
    ];

    const posts = [
        { id: 1, time: "Today 11:37 AM", text: "International Yoga day 2025 celebration in the school.", images: [img1, img5], icons: [Smiley, Forward] },
        { id: 2, time: "13-Jan-2025 12:00 PM", text: "Sports day 2025 celebration in the school", images: [img6, img7], icons: [Medal, Forward] },
        { id: 3, time: "02-Jan-2025 11:00 AM", text: "New Year 2025 celebration in the school.", images: [img8, img9], icons: [Heart, Forward] },
        { id: 4, time: "23-Dec-2024 11:00 AM", text: "Christmas Party 2024", images: [img10, img11], icons: [Tree, Forward] },
        { id: 5, time: "17-Nov-2024 11:00 AM", text: "Diwali Celebration 2024", images: [img12, img15], icons: [Cracker, Forward] },
        { id: 6, time: "17-Nov-2024 11:00 AM", text: "Drawing Competitions 2024", images: [img14, img13], icons: [Tree, Forward] },
    ];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />

            {/* Header */}
            <View style={styles.headerRow}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.replace("Main")}
                    >
                        <BackButton />
                    </TouchableOpacity>
                    <Text style={styles.headerText}>Feeds</Text>
                </View>

                <TouchableOpacity onPress={openInfoModal}>
                    <Info width={24} height={24} />
                </TouchableOpacity>

            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: responsiveHeight(12) }}
            >
                {/* Stories */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Stories</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
                        {stories.map((story, index) => (
                            <TouchableOpacity
                                key={story.id}
                                style={[styles.storyCard, index === 0 && styles.firstStory]}
                                onPress={() => openPreview([story.src])} // single story image
                            >
                                <Image source={story.src} style={[styles.storyImage, index === 0 && styles.firstStoryImage]} />
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Posts */}
                <View style={styles.section}>
                    <View style={styles.postHeader}>
                        <Text style={styles.sectionTitle}>Posts</Text>
                        <TouchableOpacity style={styles.dateFilter}>
                            <Text style={styles.dateText}>09-10-2025</Text>
                            <CalendarIcon size={18} color="grey" />
                        </TouchableOpacity>
                    </View>

                    {posts.map((post) => (
                        <PostCard
                            key={post.id}
                            time={post.time}
                            text={post.text}
                            images={post.images}
                            icons={post.icons}
                            onImagePress={(imgIndex) => openPreview(post.images, imgIndex)} // post images preview
                        />
                    ))}
                </View>
            </ScrollView>

            {/* Other Screens */}
            {activeTab === "Chat" && <ChatScreen />}
            {activeTab === "Notifications" && <NotificationScreen />}
            {activeTab === "Profile" && <ProfileScreen />}

            {/* Bottom Navbar (hidden on Chat) */}
            {activeTab !== "Chat" && (
                <BottomNavBar activeTab={activeTab} setActiveTab={setActiveTab} />
            )}

            {/* Image Preview Modal */}
            <Modal visible={modalVisible} transparent animationType="fade">
                <TouchableWithoutFeedback onPress={closePreview}>
                    <View style={styles.modalBackground}>
                        <FlatList
                            horizontal
                            pagingEnabled
                            initialScrollIndex={startIndex}
                            data={previewImages}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item }) => (
                                <Image source={item} style={styles.previewImage} />
                            )}
                            showsHorizontalScrollIndicator={false}
                            getItemLayout={(data, index) => ({
                                length: width * 0.9 + width * 0.1,
                                offset: index * (width * 0.9 + width * 0.1),
                                index,
                            })}
                        />
                    </View>
                </TouchableWithoutFeedback>
            </Modal>

            <Modal visible={infoModalVisible} transparent animationType="fade">
                <TouchableWithoutFeedback onPress={closeInfoModal}>
                    <View style={styles.infoModalBackground}>
                        <View style={styles.infoModalContent}>
                            <Text style={styles.infoModalHeader}>Note</Text>
                            <Text style={styles.infoModalText}>
                                Data is available for a month only. You can download it if you want.
                            </Text>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        paddingHorizontal: responsiveWidth(4),
        paddingTop: responsiveHeight(6),
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 30,
    },
    headerTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(2.3),
        marginLeft: 10,
        color: "#000",
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(2),
        color: "#000",
    },
    storyCard: {
        marginRight: 12,
        borderRadius: 10,
        overflow: "hidden",
    },
    firstStory: {
        marginLeft: 5,
    },
    storyImage: {
        width: responsiveWidth(25),
        height: responsiveHeight(20),
        borderRadius: 10,
    },
    firstStoryImage: {
        width: responsiveWidth(33),
        height: responsiveHeight(22),
    },
    postHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    dateFilter: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    dateText: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.6),
        marginRight: 5,
        color: "grey",
    },
    modalBackground: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.9)",
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: responsiveHeight(22), // moves image down
    },
    previewImage: {
        width: width * 0.9,
        height: "70%",
        resizeMode: "contain",
        borderRadius: 10,
        marginHorizontal: width * 0.05,
    },
    /* Header */
    headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
    headerLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
    backButton: { marginRight: 8 },
    headerText: { fontSize: 18, fontFamily: "Poppins-SemiBold", color: "#0B1726" },

    infoModalBackground: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "center",
        alignItems: "center",
    },
    infoModalContent: {
        width: "85%",
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 20,
    },
    infoModalHeader: {
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(2.2),
        color: "#000",
        marginBottom: 12,
    },
    infoModalText: {
        fontFamily: "Poppins-Medium",
        fontSize: responsiveFontSize(1.8),
        color: "#000",
    },

});
