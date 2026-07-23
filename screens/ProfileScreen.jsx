import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Animated,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import MenuScreen from "./MenuScreen";
import BurgerMenu from "../assets/svgs/BurgerMenu";
import LessMenu from "../assets/svgs/LessMenu";
import BackButton from "../assets/svgs/Backbutton";

const { width } = Dimensions.get("window");

export default function ProfileScreen() {
  const navigation = useNavigation();
  const [expanded, setExpanded] = useState({
    personal: true,
    parents: true,
    guardian: true,
    emergency: true,
    additional: true,
  });

  const [menuVisible, setMenuVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(width)).current; // start off-screen (right side)

  const toggleExpand = (key) => {
    setExpanded({ ...expanded, [key]: !expanded[key] });
  };

  const openMenu = () => {
    setMenuVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 700,
      useNativeDriver: true,
    }).start();
  };

  const closeMenu = () => {
    Animated.timing(slideAnim, {
      toValue: width,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setMenuVisible(false);
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

      {/* Top Bar with Left & Right Icons */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.replace("Main")}>
          <BackButton size={24} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity onPress={openMenu}>
          <BurgerMenu size={28} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Sticky Top Section */}
      <View style={styles.topSection}>
        <View style={styles.headerBackground} />
        <View style={styles.whiteBackground} />

        {/* Profile Image with Shadow */}
        <View style={styles.profileWrapper}>
          <Image
            source={require("../assets/student.png")}
            style={styles.profileImage}
          />
        </View>

        {/* Child Info */}
        <View style={styles.childInfo}>
          <Text style={styles.name}>Aishwarya Rai</Text>
          <Text style={styles.subText}>
            Roll No. <Text style={styles.bold}>11</Text> | Class{" "}
            <Text style={styles.bold}>Jr. KG</Text> | Section{" "}
            <Text style={styles.bold}>A</Text>
          </Text>
          <Text style={styles.grText}>GR No. PNSPT28989</Text>
        </View>

        {/* Stats Band */}
        <View style={styles.statsBand}>
          {[
            { label: "Height", value: "73 cm" },
            { label: "Weight", value: "12 kg" },
            { label: "BMI", value: "12" },
            { label: "Blood Group", value: "B+" },
          ].map((item, index) => (
            <View
              key={index}
              style={[
                styles.statItem,
                index < 3 && styles.statDivider,
              ]}
            >
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statLabel}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Scrollable Section */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Personal Details */}
        <View style={styles.card}>
          <TouchableOpacity style={styles.cardHeader} onPress={() => toggleExpand("personal")}>
            <Text style={styles.cardTitle}>Personal Details</Text>
            <LessMenu size={24} color="#000" />
          </TouchableOpacity>
          {expanded.personal && (
            <View style={styles.cardBody}>
              {[
                { label: "DOB", value: "24th Jan 2020" },
                { label: "Gender", value: "Male" },
                { label: "House", value: "Yellow" },
                { label: "Aadhaar No", value: "1234 1234 1234" },
                { label: "APAAR ID", value: "1234 1234 1234" },
                { label: "Address", value: "301, Lunkad Sky Station,\nViman Nagar, Pune 411014" },
              ].map((item, index) => (
                <View key={index} style={styles.row}>
                  <Text style={styles.rowLabel}>{item.label}:</Text>
                  <Text style={styles.rowValue}>{item.value}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Parents Contact */}
        <View style={styles.card}>
          <TouchableOpacity style={styles.cardHeader} onPress={() => toggleExpand("parents")}>
            <Text style={styles.cardTitle}> Parents Contact</Text>
            <LessMenu size={24} color="#000" />
          </TouchableOpacity>
          {expanded.parents && (
            <>
              <View style={styles.cardBody}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Image
                    source={require("../assets/student.png")}
                    style={styles.avatar}
                  />
                  <View>
                    <Text style={styles.personName}>Akash Rai</Text>
                    <Text style={styles.personDetail}>+91 98675 43210</Text>
                    <Text style={styles.personDetail}>akashrai.rai12@gmail.com</Text>
                  </View>
                </View>
              </View>

              <View style={styles.cardBody}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Image
                    source={require("../assets/student.png")}
                    style={styles.avatar}
                  />
                  <View>
                    <Text style={styles.personName}>Anjana Rai</Text>
                    <Text style={styles.personDetail}>+91 98675 43210</Text>
                    <Text style={styles.personDetail}>anjanarai.rai12@gmail.com</Text>
                  </View>
                </View>
              </View>
            </>
          )}
        </View>

        {/* Guardian Contact */}
        <View style={styles.card}>
          <TouchableOpacity style={styles.cardHeader} onPress={() => toggleExpand("guardian")}>
            <Text style={styles.cardTitle}>Guardian Contact</Text>
            <LessMenu size={24} color="#000" />
          </TouchableOpacity>
          {expanded.guardian && (
            <View style={styles.cardBody}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Image
                  source={require("../assets/student.png")}
                  style={styles.avatar}
                />
                <View>
                  <Text style={styles.personName}>Shashank Rai</Text>
                  <Text style={styles.personDetail}>+91 98675 43210</Text>
                  <Text style={styles.personDetail}>Shashank.railz@gmail.com</Text>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Emergency Contact */}
        <View style={styles.card}>
          <TouchableOpacity style={styles.cardHeader} onPress={() => toggleExpand("emergency")}>
            <Text style={styles.cardTitle}>Emergency Contact</Text>
            <LessMenu size={24} color="#000" />
          </TouchableOpacity>
          {expanded.emergency && (
            <View style={styles.cardBody}>
              <View style={styles.row}>
                <Text style={styles.rowLabel}>Contact Name:</Text>
                <Text style={styles.rowValue}>Anjana Rai</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.rowLabel}>Contact No.:</Text>
                <Text style={styles.rowValue}>+91 98675 43210</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.rowLabel}>Family Dr. Name:</Text>
                <Text style={styles.rowValue}>Aditi Desai</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.rowLabel}>Dr. Contact:</Text>
                <Text style={styles.rowValue}>+91 98675 43210</Text>
              </View>
            </View>
          )}
        </View>

        {/* Additional Info */}
        <View style={styles.card}>
          <TouchableOpacity style={styles.cardHeader} onPress={() => toggleExpand("additional")}>
            <Text style={styles.cardTitle}>Additional Informations</Text>
            <LessMenu size={24} color="#000" />
          </TouchableOpacity>
          {expanded.additional && (
            <View style={styles.cardBody}>
              <Text style={styles.noteText}>
                My kid has been diagnosed with fever and needs proper
                medications incase of any problem please call directly
              </Text>
            </View>
          )}
        </View>

        {/* Upload Proof */}
        <View style={styles.card}>
          <Text style={styles.uploadTitle}>Upload Proof*</Text>
          <TouchableOpacity style={styles.uploadBox}>
            <Text style={styles.uploadPlaceholder}>Choose file</Text>
          </TouchableOpacity>
          <Text style={styles.errorText}>
            Please upload the valid documents to support your change request.
          </Text>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitBtn}>
          <Text style={styles.submitBtnText}>Update Changes</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Slide-in Menu */}
      {menuVisible && (
        <Animated.View
          style={[
            styles.menuOverlay,
            { transform: [{ translateX: slideAnim }] },
          ]}
        >
          <MenuScreen onClose={closeMenu} />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FEF4E5" },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    position: "absolute",
    top: StatusBar.currentHeight ? StatusBar.currentHeight + 10 : 30,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  topSection: { paddingBottom: 20, backgroundColor: "#fff" },
  headerBackground: {
    backgroundColor: "#fff",
    height: 140,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
  whiteBackground: {
    backgroundColor: "#FEF4E5",
    position: "absolute",
    top: 120,
    left: 0,
    right: 0,
    bottom: 0,
  },

  // ✅ Profile Image Shadow
  profileWrapper: {
    alignItems: "center",
    marginTop: 60,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 6, // Android shadow
  },
  profileImage: {
    width: width * 0.3,
    height: width * 0.3,
    borderRadius: (width * 0.3) / 2,
  },

  childInfo: { alignItems: "center", marginTop: 10 },
  name: { fontSize: 22, fontFamily: "Poppins-Bold", color: "#222" },
  subText: {
    fontSize: 14,
    marginTop: 4,
    fontFamily: "Poppins-Regular",
    color: "#444",
    textAlign: "center",
  },
  bold: { fontFamily: "Poppins-SemiBold" },
  grText: { marginTop: 4, fontSize: 13, fontFamily: "Poppins-SemiBold", color: "#000" },

  statsBand: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 12,
    elevation: 3,
    paddingVertical: 12,
  },
  statItem: { flex: 1, alignItems: "center" },
  statDivider: { borderRightWidth: 1, borderRightColor: "#ddd" },
  statValue: { fontSize: 16, fontFamily: "Poppins-Bold" },
  statLabel: { fontSize: 12, fontFamily: "Poppins-Regular", color: "#555", marginTop: 2 },

  card: { backgroundColor: "#fff", borderRadius: 12, marginHorizontal: 20, marginTop: 20, padding: 12, elevation: 2 },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardTitle: { fontSize: 16, fontFamily: "Poppins-SemiBold", color: "#000" },
  cardBody: { marginTop: 10 },
  row: { flexDirection: "row", marginBottom: 8 },
  rowLabel: { fontFamily: "Poppins-SemiBold", color: "#999", width: "35%" },
  rowValue: { flex: 1, fontFamily: "Poppins-Regular", color: "#333" },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  personName: { fontFamily: "Poppins-SemiBold", fontSize: 14 },
  personDetail: { fontFamily: "Poppins-Regular", fontSize: 13, color: "#444" },
  noteText: { fontFamily: "Poppins-Regular", color: "#333" },
  uploadTitle: { fontFamily: "Poppins-SemiBold", marginBottom: 10 },
  uploadBox: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginBottom: 8,
  },
  uploadPlaceholder: { fontFamily: "Poppins-Regular", color: "#999" },
  errorText: { fontSize: 12, fontFamily: "Poppins-Regular", color: "red" },
  submitBtn: {
    backgroundColor: "#F37335",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  submitBtnText: { fontSize: 14, fontFamily: "Poppins-SemiBold", color: "#fff" },

  // Menu Overlay
  menuOverlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    width: "100%",
    backgroundColor: "#fff",
    elevation: 10,
    zIndex: 20,
  },
});
