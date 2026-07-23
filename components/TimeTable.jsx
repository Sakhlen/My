// TimetableScreen.js
import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from "react-native";
import DropDown from "../assets/svgs/Dropdown";

const DOT_SIZE = 10;

const TimetableScreen = () => {
    const [day, setDay] = useState("Today");
    const [isDayDropdownOpen, setIsDayDropdownOpen] = useState(false);

    const classes = [
        { time: "10:30 AM", subject: "Mathematics", duration: "1 Hr", instructions: ["Bring Assignment Book,Pencils"] },
        { time: "11:30 AM", subject: "Physical Education", duration: "1 Hr", instructions: ["Bring Sports Kit"] },
        { time: "12:30 PM", subject: "Recess - Lunch Break", duration: "1 Hr", instructions: ["Bring Fruit in Tiffin"] },
        { time: "01:30 PM", subject: "Drawing", duration: "1 Hr", instructions: ["Bring Assignment Book,Pencils"] },
        { time: "02:30 PM", subject: "Science", duration: "1 Hr", instructions: ["Bring Notebook"] },
        { time: "03:30 PM", subject: "End of the day", duration: "", instructions: [] },
    ];

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
            {/* Top Row */}
            <View style={styles.topRow}>
                <View>
                    <TouchableOpacity
                        style={styles.filterButton}
                        activeOpacity={0.8}
                        onPress={() => setIsDayDropdownOpen(!isDayDropdownOpen)}
                    >
                        <Text style={styles.filterText}>Day</Text>
                        <DropDown size={18} color="#333" />
                    </TouchableOpacity>

                    {/* Dropdown */}
                    {isDayDropdownOpen && (
                        <View style={styles.dropdown}>
                            {["Today", "Yesterday"].map((option, idx) => (
                                <TouchableOpacity
                                    key={idx}
                                    style={[
                                        styles.dropdownItem,
                                        day === option && styles.selectedItem,
                                    ]}
                                    onPress={() => {
                                        setDay(option);
                                        setIsDayDropdownOpen(false);
                                    }}
                                >
                                    <Text
                                        style={[
                                            styles.dropdownItemText,
                                            day === option && styles.selectedItemText,
                                        ]}
                                    >
                                        {option}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </View>
                <Text style={styles.todayText}>{day}</Text>
            </View>

            {/* Column Headers */}
            <View style={styles.headerRow}>
                <View style={styles.timeHeaderCol}>
                    <Text style={styles.headerLabel}>Time</Text>
                </View>
                <View style={styles.timelineHeaderCol} />
                <View style={styles.cardHeaderCol}>
                    <Text style={styles.headerLabel}>Class</Text>
                </View>
            </View>

            {/* Timeline Rows */}
            {classes.map((cls, index) => (
                <View key={index} style={styles.row}>
                    {/* Time */}
                    <View style={styles.timeColumn}>
                        <Text style={styles.timeText}>{cls.time}</Text>
                    </View>

                    {/* Timeline Column */}
                    <View style={styles.timelineColumn}>
                        <View style={styles.dot} />
                        {index !== classes.length - 1 && <View style={styles.line} />}
                    </View>

                    {/* Class Card */}
                    <View
                        style={[
                            styles.card,
                            cls.subject.includes("Recess") && styles.breakCard,
                            cls.subject === "End of the day" && styles.endDayCard,
                        ]}
                    >
                        <View style={styles.subjectRow}>
                            <Text style={styles.subjectText}>{cls.subject}</Text>
                            <Text style={styles.durationText}>{cls.duration}</Text>
                        </View>

                        {cls.instructions.length > 0 && (
                            <View style={styles.innerBox}>
                                <Text style={styles.instructionLabel}>Instructions:</Text>
                                {cls.instructions.map((ins, i) => (
                                    <Text key={i} style={styles.instructionText}>{ins}</Text>
                                ))}
                                {cls.showMore && (
                                    <TouchableOpacity>
                                        <Text style={styles.moreLink}>more ▼</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        )}
                    </View>
                </View>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 16 },

    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 8,
        marginBottom: 12,
        alignItems: "center",
    },
    todayText: { fontSize: 14, fontFamily: "Poppins-SemiBold" },

    headerRow: { flexDirection: "row", marginBottom: 8, alignItems: "center" },
    timeHeaderCol: { width: 60, alignItems: "flex-start" },
    timelineHeaderCol: { width: 30 },
    cardHeaderCol: { flex: 1 },
    headerLabel: { fontSize: 12, color: "#6B6B6B", fontFamily: "Poppins-SemiBold" },

    row: { flexDirection: "row", alignItems: "flex-start", marginBottom: 40 },
    timeColumn: { width: 60, alignItems: "flex-start" },
    timeText: { fontSize: 13, fontFamily: "Poppins-Regular", marginTop: 2 },

    timelineColumn: { width: 30, alignItems: "center", position: "relative" },
    dot: { width: DOT_SIZE, height: DOT_SIZE, borderRadius: DOT_SIZE / 2, backgroundColor: "#FF6B35", zIndex: 2 },
    line: { position: "absolute", top: DOT_SIZE, width: 2, bottom: -151, backgroundColor: "#FF6B35", zIndex: 1 },

    card: { flex: 1, backgroundColor: "#E0F7FF", borderRadius: 13, padding: 10 },
    breakCard: { backgroundColor: "#FFE4BC" },
    endDayCard: { backgroundColor: "#FFE4BC" },
    subjectRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
    subjectText: { fontSize: 14, color: "#333", fontFamily: "Poppins-SemiBold" },
    durationText: { fontSize: 13, color: "#333", fontFamily: "Poppins-Regular" },
    innerBox: { backgroundColor: "#fff", padding: 10, borderRadius: 10 },
    instructionLabel: { fontSize: 13, color: "#666", fontFamily: "Poppins-Regular", marginBottom: 4 },
    instructionText: { fontSize: 13, color: "#333", fontFamily: "Poppins-Regular" },
    moreLink: { marginTop: 4, fontSize: 12, color: "#007bff", fontFamily: "Poppins-Regular" },

    filterButton: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 6,
        alignSelf: "flex-start",
    },
    filterText: {
        fontSize: 11,
        marginRight: 4,
        color: "#333",
        fontFamily: "Poppins-Medium",
    },

    dropdown: {
        backgroundColor: "#fff",
        borderRadius: 8,
        marginTop: 6,
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 4,
        borderWidth: 1,
        borderColor: "#ccc",
    },
    dropdownItem: { paddingVertical: 8, paddingHorizontal: 12 },
    dropdownItemText: { fontSize: 13, fontFamily: "Poppins-Medium", color: "#333" },
    selectedItem: { backgroundColor: "#f2f2f2" },
    selectedItemText: { fontFamily: "Poppins-SemiBold" },
});

export default TimetableScreen;
