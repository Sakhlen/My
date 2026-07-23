import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { responsiveWidth, responsiveHeight } from "react-native-responsive-dimensions";

// Import your custom SVGs
import Home from "../assets/svgs/Home";
import Chat from "../assets/svgs/Chat";
import Notifications from "../assets/svgs/Notifications";
import Profile from "../assets/svgs/Profile";

const DayCareBottomNavbar = ({ activeTab, setActiveTab }) => {
    const tabs = [
        { name: "Home", icon: Home },
        { name: "Chat", icon: Chat },
        { name: "Notifications", icon: Notifications },
        { name: "Profile", icon: Profile },
    ];

    return (
        <View style={styles.container}>
            {tabs.map((tab, index) => {
                const isActive = activeTab === tab.name;
                const IconComponent = tab.icon; // reference to SVG component

                return (
                    <TouchableOpacity
                        key={index}
                        style={styles.tab}
                        onPress={() => setActiveTab(tab.name)}
                        activeOpacity={0.7}
                    >
                        <View style={[styles.iconWrapper, isActive && styles.activeWrapper]}>
                            <IconComponent
                                width={responsiveWidth(6)}
                                height={responsiveWidth(6)}
                                color={isActive ? "#fff" : "#333"}
                            />
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        height: responsiveHeight(6),
        borderTopWidth: 1,
        borderTopColor: "#eee",
        backgroundColor: "#fff",
        justifyContent: "space-around",
        alignItems: "center",

        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
    },
    tab: {
        flex: 1,
        alignItems: "center",
    },
    iconWrapper: {
        width: responsiveWidth(12),
        height: responsiveWidth(12),
        justifyContent: "center",
        alignItems: "center",
        borderRadius: responsiveWidth(6),
    },
    activeWrapper: {
        backgroundColor: "#f26522", //#f26522
        borderRadius: responsiveWidth(8),
        padding: responsiveWidth(2),
        elevation: 10, // ⬅️ stronger Android shadow
        shadowColor: "#FFE4BC", // ⬅️ same color, as requested
        shadowOpacity: 1.9, // ⬅️ increased (darker effect)
        shadowRadius: 8, // ⬅️ more blur for depth
        shadowOffset: { width: 0, height: 4 }, // ⬅️ adds depth downward
        transform: [{ translateY: -responsiveHeight(2.5) }],
    },

});

export default DayCareBottomNavbar;
