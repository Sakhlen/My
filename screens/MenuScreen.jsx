import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    Image,
    Switch,
    ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import SwitchScreen from "./SwitchScreen"; // 👈 Bottom sheet
import { useNavigation } from "@react-navigation/native";

import {
    Cross,
    SwitchUser,
    Notification,
    RateApp,
    HelpAndSupport,
    TermsAndConditions,
    RulesBook,
    PrivacyPolicy,
    Logout
} from "../assets/svgs/MenuSVGS";
import BackButton from "../assets/svgs/Backbutton";

const { width, height } = Dimensions.get("window");

const MenuScreen = ({ onClose }) => {
    const [isNotificationOn, setIsNotificationOn] = useState(true);
    const [switchVisible, setSwitchVisible] = useState(false);

    const navigation = useNavigation();

    // ✅ Menu items list
    const menuItems = [
        { icon: RateApp, isCustom: true, text: "Rate our app" },
        { icon: HelpAndSupport, isCustom: true, text: "Help & Support" },
        { icon: TermsAndConditions, isCustom: true, text: "Terms and Conditions" },
        { icon: RulesBook, isCustom: true, text: "Rule's Book" },
        { icon: PrivacyPolicy, isCustom: true, text: "Privacy and Policies" },
    ];

    const handleLogout = () => {
        // 1️⃣ Clear any user data / tokens here if needed
        // For example, AsyncStorage.removeItem("userToken");

        // 2️⃣ Navigate to the Login screen and reset navigation stack
        navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
        });
    };

    return (
        <>
            <ScrollView style={styles.container}>
                {/* Top Bar */}
                <View style={styles.topBar}>
                    <TouchableOpacity onPress={onClose} style={styles.backbutton}>
                        <BackButton size={24} color="#000" />
                    </TouchableOpacity>
                    <View style={{ flex: 1 }} /> {/* Spacer to push Cross to the right */}
                    <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                        <Cross size={26} color="#111" />
                    </TouchableOpacity>
                </View>

                {/* Profile Section */}
                <View style={styles.profileSection}>
                    <Image
                        source={require("../assets/student.png")}
                        style={styles.profileImage}
                    />
                    <View style={{ alignItems: "center" }}>
                        <Text style={styles.profileName}>Aishwarya Rai</Text>
                        <TouchableOpacity onPress={() => setSwitchVisible(true)}>
                            <View style={styles.switchUserRow}>
                                {/* ⛔ Do not change this (per your request) */}
                                <SwitchUser size={16} color="orange" style={styles.iconSpacing} />
                                <Text style={styles.switchUser}>Switch user</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Menu Items */}
                <View style={styles.menu}>
                    {/* Notification with Switch */}
                    <View style={styles.menuRow}>
                        <View style={styles.row}>
                            <View style={styles.menuIconBox}>
                                <Notification size={22} color="orange" />
                            </View>
                            <Text style={styles.menuText}>Notification</Text>
                        </View>
                        <Switch
                            value={isNotificationOn}
                            onValueChange={setIsNotificationOn}
                            thumbColor={"#fff"}
                            trackColor={{ false: "#ccc", true: "teal" }}
                        />
                    </View>

                    {/* Other Menu Items */}
                    {menuItems.map((item, index) => (
                        <TouchableOpacity key={index} style={styles.menuRow}>
                            <View style={styles.row}>
                                <View style={styles.menuIconBox}>
                                    {item.isCustom ? (
                                        <item.icon size={22} color="orange" />
                                    ) : (
                                        <Icon name={item.icon} size={22} color="orange" />
                                    )}
                                </View>
                                <Text style={styles.menuText}>{item.text}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}

                    {/* Logout */}
                    <TouchableOpacity style={styles.menuRow} onPress={handleLogout}>
                        <View style={styles.row}>
                            <View style={styles.menuIconBox}>
                                <Logout size={22} color="red" />
                            </View>
                            <Text style={styles.logoutText}>log out</Text>
                        </View>
                    </TouchableOpacity>

                </View>
            </ScrollView>

            {/* SwitchScreen Bottom Sheet */}
            <SwitchScreen
                visible={switchVisible}
                onClose={() => setSwitchVisible(false)}
            />
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        paddingHorizontal: width * 0.05,
        paddingTop: height * 0.04,
    },
    topBar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: height * 0.02, // ⬅ moves the row a bit down
        marginBottom: height * 0.03, // optional spacing below
    },
    backbutton: {
        // optional spacing if needed
    },
    closeBtn: {
        // optional spacing if needed
    },

    profileSection: {
        alignItems: "center",
        marginVertical: height * 0.03,
    },
    profileImage: {
        width: 90,
        height: 90,
        borderRadius: 45,
        marginBottom: 10,
    },
    profileName: {
        fontSize: width * 0.05,
        fontFamily: "Poppins-SemiBold",
        color: "#333",
    },
    switchUserRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 2,
    },
    switchUser: {
        fontSize: width * 0.04,
        fontFamily: "Poppins-Regular",
        color: "black",
        marginLeft: 6,
        lineHeight: width * 0.04 + 4,
    },
    divider: {
        height: 1,
        backgroundColor: "#eee",
        marginVertical: height * 0.02,
    },
    menu: {
        marginTop: 10,
        paddingLeft: width * 0.02,
    },
    menuRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: height * 0.018,
        paddingRight: width * 0.02,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
    },
    /** ✅ Spacing for icons BELOW the divider (wrap fixes non-forwarded style on custom SVGs) */
    menuIconBox: {
        marginRight: 20,
        alignItems: "center",
        justifyContent: "center",
    },
    /** ⛔ Used only by the Switch User row — unchanged */
    iconSpacing: {
        marginRight: 15,
    },
    menuText: {
        fontSize: width * 0.043,
        fontFamily: "Poppins-Medium",
        color: "#333",
    },
    logoutText: {
        fontSize: width * 0.043,
        fontFamily: "Poppins-Medium",
        color: "red",
        textTransform: "lowercase",
    },
});

export default MenuScreen;
