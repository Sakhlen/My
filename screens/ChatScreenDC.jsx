import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
    Dimensions,
    StatusBar,
    Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

// Custom SVGs
import BackButton from "../assets/svgs/Backbutton";
import { Smiley, Adder, Camera, VoiceRecorder } from "../assets/svgs/ChatScreenSVGS";

// 📸 Import image-picker
import { launchCamera, launchImageLibrary } from "react-native-image-picker";

const { width } = Dimensions.get("window");

const ChatScreen = () => {
    const navigation = useNavigation();

    const [messages, setMessages] = useState([
        {
            id: "1",
            text: "Hi maam,\nI wanted to know how’s Aishwarya doing in the class as we were not able to attend PTM",
            time: "8:34pm",
            type: "sent",
        },
        {
            id: "2",
            text: "Hi Mrs Rai,\nplease if possible can you request for a meeting from your end?",
            time: "8:36pm",
            type: "received",
        },
        { id: "3", text: "Yes sure maam", time: "8:42pm", type: "sent" },
        {
            id: "4",
            text: "I have requested for the PTM\nplease check and confirm",
            time: "8:45pm",
            type: "received",
        },
        {
            id: "5",
            text: "Yes Mrs Rai,\nI have confirmed the meeting schedule",
            time: "8:50pm",
            type: "sent",
        },
    ]);

    // 📷 Open Camera
    const openCamera = () => {
        const options = {
            mediaType: "photo",
            cameraType: "back",
            saveToPhotos: true,
        };

        launchCamera(options, (response) => {
            if (response.didCancel) {
                console.log("User cancelled camera");
            } else if (response.errorCode) {
                console.log("Camera Error: ", response.errorMessage);
            } else {
                const asset = response.assets[0];
                setMessages((prev) => [
                    ...prev,
                    {
                        id: Date.now().toString(),
                        image: asset.uri,
                        time: new Date().toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                        }),
                        type: "sent",
                    },
                ]);
            }
        });
    };

    // 🖼️ Open Gallery
    const openGallery = () => {
        const options = {
            mediaType: "photo",
            selectionLimit: 1,
        };

        launchImageLibrary(options, (response) => {
            if (response.didCancel) {
                console.log("User cancelled gallery");
            } else if (response.errorCode) {
                console.log("Gallery Error: ", response.errorMessage);
            } else {
                const asset = response.assets[0];
                setMessages((prev) => [
                    ...prev,
                    {
                        id: Date.now().toString(),
                        image: asset.uri,
                        time: new Date().toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                        }),
                        type: "sent",
                    },
                ]);
            }
        });
    };

    const renderMessage = ({ item, index }) => (
        <>
            {index === 0 && <Text style={styles.todayLabel}>Today</Text>}
            <View
                style={[
                    styles.messageContainer,
                    item.type === "sent" ? styles.sentContainer : styles.receivedContainer,
                ]}
            >
                <View
                    style={[
                        styles.bubble,
                        item.type === "sent" ? styles.sentBubble : styles.receivedBubble,
                    ]}
                >
                    {item.text ? <Text style={styles.messageText}>{item.text}</Text> : null}
                    {item.image ? <Image source={{ uri: item.image }} style={styles.imageMessage} /> : null}
                    <Text style={styles.timeText}>{item.time}</Text>
                </View>
            </View>
        </>
    );

    return (
        <SafeAreaView style={styles.container} edges={["top", "left", "right", "bottom"]}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.replace("NonAcademicMain")}>
                    <BackButton size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Teacher Instruction</Text>
            </View>

            {/* Messages */}
            <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={renderMessage}
                contentContainerStyle={{ padding: 10, paddingBottom: 80 }}
            />

            <Text style={styles.footerNote}>Only 7 messages left</Text>

            {/* Input Section */}
            <View style={styles.inputWrapper}>
                <View style={styles.inputContainer}>
                    <TouchableOpacity>
                        <Smiley size={22} color="#000" />
                    </TouchableOpacity>

                    <TextInput
                        style={styles.input}
                        placeholder="Message here..."
                        placeholderTextColor="#999"
                    />

                    <TouchableOpacity onPress={openGallery}>
                        <Adder size={20} color="#000" style={{ marginHorizontal: 6 }} />
                    </TouchableOpacity>

                    <TouchableOpacity style={{ marginLeft: 8 }} onPress={openCamera}>
                        <Camera size={22} color="#000" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.micButton}>
                    <VoiceRecorder size={22} color="#fff" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default ChatScreen;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },
    header: { flexDirection: "row", alignItems: "center", paddingHorizontal: width * 0.04, paddingVertical: 12, borderBottomWidth: 1, borderColor: "#eee", backgroundColor: "#fff" },
    headerTitle: { fontSize: width * 0.045, fontWeight: "600", marginLeft: 10, color: "#000", fontFamily: "Poppins-SemiBold" },
    todayLabel: { alignSelf: "center", backgroundColor: "#eee", paddingVertical: 4, paddingHorizontal: 12, borderRadius: 10, fontSize: width * 0.03, color: "#555", marginVertical: 10, fontFamily: "Poppins-Regular" },
    messageContainer: { marginVertical: 7, flexDirection: "row", maxWidth: "100%" },
    bubble: { maxWidth: "75%", paddingVertical: 10, paddingHorizontal: 12, borderRadius: 15 },
    sentContainer: { justifyContent: "flex-end", alignSelf: "flex-end", marginHorizontal: 10 },
    receivedContainer: { justifyContent: "flex-start", alignSelf: "flex-start", marginHorizontal: 10 },
    sentBubble: { backgroundColor: "#FEE4CB", alignSelf: "flex-end", borderBottomRightRadius: 0 },
    receivedBubble: { backgroundColor: "#D6F0FF", alignSelf: "flex-start", borderBottomLeftRadius: 0 },
    messageText: { fontSize: width * 0.035, color: "#000", marginBottom: 5, fontFamily: "Poppins-Regular" },
    imageMessage: { width: 180, height: 200, borderRadius: 12, marginBottom: 5 },
    timeText: { fontSize: width * 0.027, color: "#555", alignSelf: "flex-end", fontFamily: "Poppins-Light" },
    footerNote: { textAlign: "center", fontSize: width * 0.03, color: "#999", marginBottom: 4, fontFamily: "Poppins-Regular" },
    inputWrapper: { flexDirection: "row", alignItems: "center", paddingHorizontal: width * 0.03, paddingBottom: width * 0.02, backgroundColor: "#fff" },
    inputContainer: { flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: "#f5f5f5", borderRadius: 30, paddingHorizontal: 10, paddingVertical: 6 },
    input: { flex: 1, fontSize: width * 0.035, paddingVertical: 6, paddingHorizontal: 8, color: "#000", fontFamily: "Poppins-Regular" },
    micButton: { marginLeft: width * 0.015, backgroundColor: "#FF6F00", padding: width * 0.035, borderRadius: 50 },
});
