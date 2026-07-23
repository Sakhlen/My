import React from "react";
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from "react-native";
import { responsiveHeight, responsiveWidth, responsiveFontSize } from "react-native-responsive-dimensions";
import { PlayCircle, Logo } from "../assets/svgs/MenuSVGS";

export default function PostCard({ time, text, images, icons, onImagePress }) {
    return (
        <View style={styles.postCard}>
            {/* Top row with logo + time */}
            <View style={styles.postTopRow}>
                <Logo style={styles.logo} />
                <Text style={styles.timeText}>{time}</Text>
            </View>

            {/* Post text */}
            <Text style={styles.postText}>{text}</Text>

            {/* Images carousel */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 5 }}>
                {images.map((img, idx) => (
                    <TouchableOpacity
                        key={idx}
                        style={styles.scrollImageWrapper}
                        onPress={() => onImagePress(idx)}
                    >
                        <Image source={img} style={styles.scrollImage} />

                        {/* Circle overlay with Play Icon */}
                        <View style={styles.playIconWrapper}>
                            <View style={styles.circleOverlay}>
                                <PlayCircle width={28} height={28} fill="white" />
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Action icons row */}
            <View style={styles.actionsRow}>
                {icons.map((IconComponent, idx) => (
                    <TouchableOpacity key={idx} style={{ marginRight: 15 }}>
                        <IconComponent size={24} color="grey" />
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    postCard: {
        marginTop: 12,
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: "#E0E0E0",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    postTopRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    logo: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    timeText: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.6),
        color: "grey",
    },
    postText: {
        fontFamily: "Poppins-Regular",
        fontSize: responsiveFontSize(1.8),
        marginVertical: 10,
        color: "#000",
    },
    scrollImageWrapper: {
        width: responsiveWidth(60),
        marginRight: 10,
        borderRadius: 10,
        overflow: "hidden",
        position: "relative",
    },
    scrollImage: {
        width: "100%",
        height: responsiveHeight(20),
        borderRadius: 10,
    },
    playIconWrapper: {
        position: "absolute",
        top: "40%",
        left: "40%",
    },
    circleOverlay: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    actionsRow: {
        flexDirection: "row",
        marginTop: 10,
    },
});
