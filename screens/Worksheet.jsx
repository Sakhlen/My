// AdditionalResource.js
import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from "react-native-responsive-dimensions";

const mathImage = require("../assets/Mathematics.jpg");
const englishImage = require("../assets/English.png");

const subjects = [
    {
        title: "Mathematics",
        innerCards: [
            {
                type: "imageText",
                image: mathImage,
                text: "Today at class we learned about counting numbers using visual elements",
            },
        ],
        date: "Mar 12",
    },
    {
        title: "English",
        innerCards: [
            {
                type: "imageText",
                image: englishImage,
                text: "Today at class we learned about Alphabet A using Colouring",
            },
            {
                type: "textOnly",
                text: "Please check the Homework uploaded",
                smallTitle: "Instructions:",
            },
        ],
    },
    {
        title: "Hygiene/Germs",
        innerCards: [
            {
                type: "textOnly",
                smallTitle: "Instructions:",
                textParts: [
                    "Today at class students watched an Animated movie on Hygiene and Germs.\nClick here to ",
                    { text: "View", color: "#1E90FF" },
                ],
            },
        ],
        date: "Mar 13",
    },
    {
        title: "Exercise",
        innerCards: [
            {
                type: "textOnly",
                smallTitle: "Instructions:",
                textParts: [
                    "Today at class students Learned to do warmups yoga\nClick here to ",
                    { text: "View", color: "#1E90FF" },
                ],
            },
        ],
    },
];

const DOT_SIZE = 12;

const Worksheet = () => {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            {subjects.map((subj, i) => (
                <View key={subj.title} style={styles.row}>
                    {/* LEFT Date Column */}
                    {subj.date ? (
                        <View style={styles.dateColumn}>
                            <Text style={styles.dateText} numberOfLines={1}>
                                {subj.date}
                            </Text>
                        </View>
                    ) : (
                        <View style={styles.dateColumn} />
                    )}

                    {/* Timeline Column */}
                    <View style={styles.timelineColumn}>
                        <View style={styles.dot} />

                        {/* Render line only for connecting dots */}
                        {i !== subjects.length - 1 &&
                            ((subj.title === "Mathematics") ||
                                (subj.title === "Hygiene/Germs")) && (
                                <View
                                    style={[
                                        styles.line,
                                        {
                                            bottom:
                                                subj.title === "Mathematics"
                                                    ? -responsiveHeight(36) // Math→English
                                                    : -responsiveHeight(27), // Hygiene→Exercise
                                        },
                                    ]}
                                />
                            )}
                    </View>

                    {/* Card Column */}
                    <View style={styles.cardColumn}>
                        <View style={styles.outerBlueCard}>
                            <Text style={styles.subjectTitle}>{subj.title}</Text>
                            {subj.innerCards.map((card, idx) => {
                                if (card.type === "imageText") {
                                    return (
                                        <View key={idx} style={styles.innerWhiteCard}>
                                            <View style={styles.imageWhiteCard}>
                                                <Image
                                                    source={card.image}
                                                    style={styles.innerImage}
                                                />
                                            </View>
                                            <Text style={styles.cardText}>{card.text}</Text>
                                        </View>
                                    );
                                }

                                return (
                                    <View key={idx} style={styles.innerWhiteCard}>
                                        {card.smallTitle && (
                                            <Text style={styles.smallTitle}>
                                                {card.smallTitle}
                                            </Text>
                                        )}
                                        <Text style={styles.cardText}>
                                            {card.textParts
                                                ? card.textParts.map((part, index) =>
                                                    typeof part === "string" ? (
                                                        <Text key={index}>{part}</Text>
                                                    ) : (
                                                        <Text
                                                            key={index}
                                                            style={{ color: part.color }}
                                                        >
                                                            {part.text}
                                                        </Text>
                                                    )
                                                )
                                                : card.text}
                                        </Text>
                                    </View>
                                );
                            })}
                        </View>
                    </View>
                </View>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingVertical: responsiveHeight(2),
        paddingHorizontal: responsiveWidth(5),
        backgroundColor: "#fff",
    },

    row: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: responsiveHeight(3),
    },

    dateColumn: {
        width: 50,
        alignItems: "flex-start",
        justifyContent: "flex-start",
        paddingTop: 2,
    },
    dateText: {
        fontSize: responsiveFontSize(1.9),
        fontFamily: "Poppins-SemiBold",
        color: "#111",
    },

    timelineColumn: {
        width: 25,
        alignItems: "center",
        position: "relative",
    },
    dot: {
        width: DOT_SIZE,
        height: DOT_SIZE,
        borderRadius: DOT_SIZE / 2,
        backgroundColor: "#f26522",
        zIndex: 2,
    },
    line: {
        position: "absolute",
        top: DOT_SIZE,
        width: 2,
        backgroundColor: "#f26522",
        zIndex: 1,
    },

    cardColumn: {
        flex: 1,
        marginLeft: responsiveWidth(2),
    },

    outerBlueCard: {
        flex: 1,
        backgroundColor: "#E6F7FF",
        borderRadius: 13,
        paddingVertical: responsiveHeight(1.2),
        paddingHorizontal: responsiveWidth(3.5),
    },
    subjectTitle: {
        fontSize: responsiveFontSize(2),
        fontFamily: "Poppins-SemiBold",
        color: "#222",
        marginBottom: responsiveHeight(1),
    },
    innerWhiteCard: {
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: responsiveWidth(2.5),
        marginBottom: responsiveHeight(1),
        shadowColor: "#000",
        shadowOpacity: 0.04,
        shadowRadius: 6,
        elevation: 1,
    },
    imageWhiteCard: {
        backgroundColor: "#fff",
        borderRadius: 8,
        overflow: "hidden",
        marginBottom: responsiveHeight(0.8),
        borderLeftWidth: 4,
        borderLeftColor: "#f26522",
    },
    innerImage: {
        width: "100%",
        height: responsiveHeight(14),
        resizeMode: "cover",
    },
    cardText: {
        marginTop: responsiveHeight(0.5),
        fontSize: responsiveFontSize(1.7),
        color: "#444",
        fontFamily: "Poppins-Regular",
    },
    smallTitle: {
        fontSize: responsiveFontSize(1.8),
        color: "#222",
        fontFamily: "Poppins-SemiBold",
        marginBottom: responsiveHeight(0.3),
    },
});

export default Worksheet;
