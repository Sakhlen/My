// ReportsScreen.js
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from "react-native-responsive-dimensions";
import { Aadhar, BC, ID } from "../assets/svgs/DocumentsSVG";

const documents = [
    {
        title: "Aadhaar Card",
        subtitle: "Unique identification Authority of India",
        icon: <Aadhar />,
    },
    {
        title: "Birth Certificate",
        subtitle: "",
        icon: <BC />,
    },
    {
        title: "Digital ID Card",
        subtitle: "Identification card provided by school",
        icon: <ID />,
    },
];

const Document = () => {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            {documents.map((doc, index) => (
                <View key={index} style={styles.card}>
                    {/* Left column - Icon */}
                    <View style={styles.iconContainer}>{doc.icon}</View>

                    {/* Right column - Text */}
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>{doc.title}</Text>
                        {doc.subtitle !== "" && (
                            <Text style={styles.subtitle}>{doc.subtitle}</Text>
                        )}
                    </View>
                </View>
            ))}

            {/* Bottom help box */}
            <View style={styles.helpBox}>
                <Text style={styles.helpText}>
                    Need help in finding documents?
                </Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: responsiveWidth(5),
        backgroundColor: "#fff",
        marginTop: -responsiveHeight(4),
    },
    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: 12,
        paddingVertical: responsiveHeight(2),
        paddingHorizontal: responsiveWidth(4),
        marginBottom: responsiveHeight(2),
        shadowColor: "#F97316",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    iconContainer: {
        width: responsiveWidth(12), // ensures all icons align in one column
        justifyContent: "center",
        alignItems: "center",
        marginRight: responsiveWidth(3), // space between icon and text
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: responsiveFontSize(2),
        fontFamily: "Poppins-SemiBold",
        color: "#333",
        marginBottom: responsiveHeight(0.7), // spacing between title and subtitle
    },
    subtitle: {
        fontSize: responsiveFontSize(1.6),
        fontFamily: "Poppins-Regular",
        color: "#777",
    },
    helpBox: {
        backgroundColor: "#F5F6F8",
        borderRadius: 10,
        paddingVertical: responsiveHeight(2),
        alignItems: "center",
        marginTop: responsiveHeight(2),
    },
    helpText: {
        fontSize: responsiveFontSize(1.8),
        fontFamily: "Poppins-Regular",
        color: "#555",
    },
});

export default Document;
