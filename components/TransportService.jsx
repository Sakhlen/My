import React, { useRef, useState } from "react";
import {
    View,
    Text,
    Image,
    StatusBar,
    TouchableOpacity,
    Animated,
    PanResponder,
    Dimensions,
    StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import BackButton from "../assets/svgs/Backbutton";
import { BellIcon, MuteIcon, RouteIcon } from "../assets/svgs/MenuSVGS";
import BottomNavBar from "./BottomNavBar";

// Screens
import ChatScreen from "../screens/ChatScreen";
import NotificationScreen from "../screens/NotificationScreen";
import ProfileScreen from "../screens/ProfileScreen";

// Scaling utility
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;
const scale = (size) => (SCREEN_WIDTH / BASE_WIDTH) * size;
const verticalScale = (size) => (SCREEN_HEIGHT / BASE_HEIGHT) * size;
const moderateScale = (size, factor = 0.5) => size + (scale(size) - size) * factor;

const TransportService = () => {
    const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState("Home");

    const panY = useRef(new Animated.Value(SCREEN_HEIGHT * 0.74)).current;

    const resetPosition = Animated.spring(panY, {
        toValue: SCREEN_HEIGHT * 0.74,
        useNativeDriver: true,
    });

    const openPosition = Animated.spring(panY, {
        toValue: SCREEN_HEIGHT * 0.35,
        useNativeDriver: true,
    });

    const panResponder = useRef(
        PanResponder.create({
            onMoveShouldSetPanResponder: (_, gestureState) =>
                Math.abs(gestureState.dy) > 5,
            onPanResponderMove: (_, gestureState) => {
                const newPos = SCREEN_HEIGHT * 0.88 + gestureState.dy;
                panY.setValue(newPos);
            },
            onPanResponderRelease: (_, gestureState) => {
                if (gestureState.dy < -50) {
                    openPosition.start();
                } else {
                    resetPosition.start();
                }
            },
        })
    ).current;

    const translateY = panY.interpolate({
        inputRange: [0, SCREEN_HEIGHT],
        outputRange: [0, SCREEN_HEIGHT],
        extrapolate: "clamp",
    });

    const timeline = [
        { time: "03:30 PM", stop: "Dhi Vidhyadaam Primary school", status: "done" },
        { time: "03:40 PM", stop: "Anand Nagar", status: "done" },
        { time: "03:50 PM", stop: "Ideal Colony", status: "done" },
        { time: "04:00 PM", stop: "Nal Stop", status: "done" },
        { time: "04:10 PM", stop: "Garware College", status: "mute" },
        { time: "04:20 PM", stop: "Deccan Gymkhana", status: "mute" },
        { time: "04:30 PM", stop: "Chhatrapati Sambhaji Udyan", status: "bell" },
        { time: "04:40 PM", stop: "PMC", status: "mute" },
    ];

    return (
        <View style={{ flex: 1 }}>
            <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

            {/* Home / Transport Content */}
            {activeTab === "Home" && (
                <>
                    <Image
                        source={require("../assets/mapp.png")}
                        style={StyleSheet.absoluteFillObject}
                        resizeMode="cover"
                    />

                    {/* Back button */}
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.navigate("Main")}
                    >
                        <BackButton />
                    </TouchableOpacity>

                    {/* Driver Info Card */}
                    <View style={styles.driverCard}>
                        <Image
                            source={require("../assets/driver.png")}
                            style={styles.driverImage}
                        />
                        <View style={{ flex: 1 }}>
                            <Text style={styles.busNumber}>Bus Number : MH 12 FV 8594</Text>
                            <Text style={styles.driverName}>Krishna Hay</Text>
                            <Text style={styles.driverPhone}>+91 98765 43210</Text>
                        </View>

                        <View style={styles.routeBox}>
                            <RouteIcon width={scale(28)} height={scale(28)} fill="white" />
                        </View>
                    </View>

                    {/* Bottom Sheet */}
                    <Animated.View
                        style={[styles.bottomSheet, { transform: [{ translateY }] }]}
                        {...panResponder.panHandlers}
                    >
                        <View style={styles.handle} />
                        <View style={styles.timelineHeader}>
                            <Text style={styles.headerTime}>ETA</Text>
                            <Text style={styles.headerDest}>Destination</Text>
                        </View>
                        <View style={styles.timelineWrapper}>
                            <View style={styles.fullVerticalLine} />
                            {timeline.map((item, index) => (
                                <View key={index} style={styles.timelineItem}>
                                    <Text style={styles.time}>{item.time}</Text>
                                    <View style={styles.lineContainer}>
                                        <View
                                            style={[
                                                styles.circle,
                                                {
                                                    backgroundColor:
                                                        item.status === "done" ? "#EE6F23" : "white",
                                                    borderWidth: 2,
                                                    borderColor: "#EE6F23",
                                                },
                                            ]}
                                        />
                                    </View>
                                    <Text style={styles.stop}>{item.stop}</Text>
                                    <View style={styles.iconContainer}>
                                        {item.status === "bell" && <BellIcon />}
                                        {item.status === "mute" && <MuteIcon />}
                                    </View>
                                </View>
                            ))}
                        </View>
                    </Animated.View>
                </>
            )}

            {/* Other Screens */}
            {activeTab === "Chat" && <ChatScreen />}
            {activeTab === "Notifications" && <NotificationScreen />}
            {activeTab === "Profile" && <ProfileScreen />}

            {/* Bottom Navbar */}
            {activeTab !== "Chat" && (
                <BottomNavBar activeTab={activeTab} setActiveTab={setActiveTab} />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    backButton: {
        position: "absolute",
        top: verticalScale(50),
        left: scale(20),
        backgroundColor: "white",
        padding: scale(10),
        borderRadius: scale(25),
        elevation: 3,
    },
    driverCard: {
        position: "absolute",
        bottom: verticalScale(254),
        left: scale(20),
        right: scale(20),
        backgroundColor: "white",
        borderRadius: scale(15),
        padding: scale(12),
        flexDirection: "row",
        alignItems: "center",
        elevation: 5,
    },
    driverImage: { width: scale(50), height: scale(50), borderRadius: scale(25), marginRight: scale(12) },
    busNumber: { fontFamily: "Poppins-Bold", fontSize: moderateScale(14) },
    driverName: { fontFamily: "Poppins-Medium", fontSize: moderateScale(14) },
    driverPhone: { fontFamily: "Poppins-Regular", fontSize: moderateScale(12), color: "gray" },
    routeBox: { borderRadius: scale(10), padding: scale(10), alignItems: "center", justifyContent: "center" },

    bottomSheet: {
        position: "absolute",
        left: 0,
        right: 0,
        height: SCREEN_HEIGHT,
        backgroundColor: "white",
        borderTopLeftRadius: scale(20),
        borderTopRightRadius: scale(20),
        padding: scale(16),
    },

    handle: { width: scale(60), height: verticalScale(6), backgroundColor: "#ccc", borderRadius: scale(3), alignSelf: "center", marginBottom: verticalScale(10) },

    timelineHeader: { flexDirection: "row", justifyContent: "flex-start", marginBottom: verticalScale(10), paddingHorizontal: scale(10) },
    headerTime: { width: scale(70), fontFamily: "Poppins-SemiBold", fontSize: moderateScale(13) },
    headerDest: { flex: 1, fontFamily: "Poppins-SemiBold", fontSize: moderateScale(13) },

    timelineWrapper: { flexDirection: "column", paddingHorizontal: scale(10) },
    fullVerticalLine: { position: "absolute", top: 0, bottom: 0, left: scale(94), width: scale(2), backgroundColor: "#EE6F23" },

    timelineItem: { flexDirection: "row", alignItems: "flex-start", marginBottom: verticalScale(25) },
    lineContainer: { width: scale(30), alignItems: "center", justifyContent: "center" },
    circle: { width: scale(12), height: scale(12), borderRadius: scale(6), backgroundColor: "white" },
    time: { width: scale(70), fontFamily: "Poppins-Medium", fontSize: moderateScale(12) },
    stop: { flex: 1, fontFamily: "Poppins-Regular", fontSize: moderateScale(14) },
    iconContainer: { width: scale(30), alignItems: "center", justifyContent: "center" },
});

export default TransportService;
