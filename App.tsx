// App.tsx
import React from "react"; NonAcademicMain
import { View, TouchableOpacity, StyleSheet, Image, StatusBar, Dimensions, Platform } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./screens/Login.jsx";
import TroubleLoginScreen from "./screens/TroubleLoginScreen.jsx";
import MainScreen from "./screens/MainScreen.jsx";
import ChatScreen from "./screens/ChatScreen.jsx"
// import NotificationScreen from "./screens/NotificationScreen.jsx";
import TransportService from "./components/TransportService.jsx";
import Feeds from "./components/Feeds.jsx";
import Library from "./components/Library.jsx";
import NonAcademicMain from "./screens/NonAcademicMain.jsx";
import DayCareFeeds from "./screens/DayCareFeeds.jsx";
import ProfileScreen from "./screens/ProfileScreen.jsx";
import Video from "react-native-video";

const Stack = createNativeStackNavigator();
const { width, height } = Dimensions.get("window");


// ---------------- HOME SCREEN ----------------
const HomeScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <StatusBar
        translucent={true}
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      <Video
        source={require("./assets/dhi_logo_final.mp4")} // short MP4 video
        style={styles.backgroundVideo}
        resizeMode="cover"
        repeat={false} // play only once
        muted={true}
        onEnd={() => navigation.replace("Login")} // go to Login when done
      />
    </View>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="TroubleLogin" component={TroubleLoginScreen} />
        <Stack.Screen name="Main" component={MainScreen} />
        <Stack.Screen name="ChatScreen" component={ChatScreen} />
        {/* <Stack.Screen name="NotificationScreen" component={NotificationScreen} /> */}
        <Stack.Screen name="TransportService" component={TransportService} />
        <Stack.Screen name="Feeds" component={Feeds} />
        <Stack.Screen name="Library" component={Library} />
        <Stack.Screen name="NonAcademicMain" component={NonAcademicMain} />
        <Stack.Screen name="DayCareFeeds" component={DayCareFeeds} />
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EFDCCB",
  },
  helloText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  backgroundVideo: {
    position: "absolute",
    top: 0,
    left: 0,
    width: width,
    height: Platform.OS === "android"
      ? height + (StatusBar.currentHeight || 0)  // add status bar height on Android
      : height,
  },
});
