import React from "react";
import { View, StyleSheet } from "react-native";
import { Calendar } from "react-native-calendars";

const Calendarr = () => {
    const today = new Date().toISOString().split("T")[0]; // format: YYYY-MM-DD

    return (
        <View style={styles.container}>
            <Calendar
                current={today}
                enableSwipeMonths={true}
                markedDates={{
                    [today]: {
                        selected: true,
                        selectedColor: "#f26522", // orange circle for today
                        selectedTextColor: "#fff",
                    },
                }}
                theme={{
                    textDayFontSize: 16,
                    textMonthFontSize: 18,
                    textMonthFontWeight: "bold",
                    todayTextColor: "#f26522", // fallback if not selected
                    arrowColor: "#000",
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 16,
        marginTop: 16,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: "#fff",
        elevation: 3,
    },
});

export default Calendarr;
