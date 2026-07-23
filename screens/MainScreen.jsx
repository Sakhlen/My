import React, { useState, useRef } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
    Dimensions,
    StatusBar,
    Animated,
    LayoutAnimation,         // 🆕 added  
    UIManager,               // 🆕 added
    Platform,
} from "react-native";
import MenuScreen from "./MenuScreen";
import Svg, { Rect, Circle } from "react-native-svg";
import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from "react-native-responsive-dimensions";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import BottomNavBar from "../components/BottomNavBar";
import { SafeAreaView } from "react-native-safe-area-context";
import ChatScreen from "./ChatScreen";
import NotificationScreen from "./NotificationScreen";
import ProfileScreen from "./ProfileScreen";
import VirtualIdScreen from "./VirtualIdScreen";
import { useNavigation } from "@react-navigation/native"; // ✅ NEW

// ✅ Enable smooth animation on Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

// SVGs
import Search from "../assets/svgs/Search";
import BurgerMenu from "../assets/svgs/BurgerMenu";
import QRSmall from "../assets/svgs/QRsmall";
import CalendarMenu from "../assets/svgs/CalendarMenu";
import ReportsMenu from "../assets/svgs/ReportsMenu";
import RequestsMenu from "../assets/svgs/RequestsMenu";
import PayFeesMenu from "../assets/svgs/PayFeesMenu";
import FoodMenu from "../assets/svgs/FoodMenu";
import LearningAidsMenu from "../assets/svgs/LearningAidsMenu";
import TransportServiceMenu from "../assets/svgs/TranssportServiceMenu";
import MoreMenu from "../assets/svgs/MoreMenu";
import LessMenu from "../assets/svgs/LessMenu";
import DocumentMenu from "../assets/svgs/DocumentMenu";
import FeedsMenu from "../assets/svgs/FeedsMenu";
import DayCareMenu from "../assets/svgs/DayCareMenu";
import LibraryMenu from "../assets/svgs/LibraryMenu";

// Home tab screens
import Calendarr from "../components/Calendarr";
import ReportsScreen from "../components/Reports";
import PayFeesScreen from "../components/PayFees";
import RequestsScreen from "../components/Requests";
import LearningAids from "../components/LearningAids";
import Document from "../components/Document";
import Feeds from "../components/Feeds";
import DayCare from "../components/DayCare";
import Library from "../components/Library";
import AttendanceScreen from "../components/Attendance";
import TimetableScreen from "../components/TimeTable";
import EventsScreen from "../components/Events";
import MeetingsScreen from "../components/Meetings";
import ExtraCurricularScreen from "../components/ExtraCurricular";
import ExamsScreen from "../components/Exams";

// Report tab screens
import ResultsScreen from "./ResultsScreen";
import AcademicExcellenceScreen from "./AcademicExcellenceScreen ";
import BookAssessmentScreen from "./BookAssessmentScreen";
import HealthCardScreen from "./HealthCardScreen ";
import BehaviouralScreen from "./BehaviouralScreen ";

// Pay Fees tab screens
import FeeStructureScreen from "./FeesStructureScreen";
import PaymentHistoryScreen from "./PaymentHistoryScreen";
import PendingPaymentScreen from "./PendingPaymentScreen";

// Requests tab screens
import AllRequestsScreen from "./AllRequestsScreen";
import LeaveScreen from "./LeaveScreen";
import PickupRequestScreen from "./PickupRequestScreen";
import AcademicMeetingScreen from "./AcademicMeetingScreen";
import GeneralRequestScreen from "./GeneralRequestScreen";

// Food Menu tab screens (NEW)
import FoodMenuSchool from "./FoodMenuSchool";
import FoodMenuDaycare from "./FoodMenuDaycare";

//Learning Aids Screen tab
import Worksheet from "./Worksheet";
import HomeWork from "./HomeWork";
import Other from "./Other";

import AdditionalResource from "./AdditionalResource";

const { width, height } = Dimensions.get("window");

const MainScreen = () => {
    const [menuVisible, setMenuVisible] = useState(false);
    const slideAnim = useRef(new Animated.Value(width)).current; // start from right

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
        }).start(() => setMenuVisible(false));
    };

    const navigation = useNavigation(); // ✅ NEW
    const [activeTab, setActiveTab] = useState("Home");
    const [activeTabTop, setActiveTabTop] = useState("Attendance");
    const [activeReportTab, setActiveReportTab] = useState("Results");
    const [activePayFeesTab, setActivePayFeesTab] = useState("Fee Structure");
    const [activeRequestsTab, setActiveRequestsTab] = useState("Approved Requests");
    const [activeFoodMenuTab, setActiveFoodMenuTab] = useState("School");
    const [activeLearningAidsTab, setActiveLearningAidsTab] = useState("Worksheet");
    const [showMore, setShowMore] = useState(false);
    const [selectedMenu, setSelectedMenu] = useState("Calendar");

    // Default tabs
    const tabs = [
        "Attendance",
        "Timetable",
        "Events",
        "Meetings",
        "Extra curricular",
        "Exams",
    ];

    // Report-specific tabs
    const reportTabs = [
        "Results",
        "Academic Excellence",
        "Book Assessment",
        "HealthCard",
        "Behavioural",
        "Other",
    ];

    const VegSymbol = () => (
        <Svg width={10} height={10} viewBox="0 0 16 16">
            <Rect x="0" y="0" width="16" height="16" fill="white" stroke="green" strokeWidth="2" />
            <Circle cx="8" cy="8" r="4" fill="green" />
        </Svg>
    );

    // Pay Fees tabs
    const payFeesTabs = ["Fee Structure", "Payment History", "Pending Payment"];

    // Requests tabs
    const requestsTabs = [
        "Approved Requests",
        "Leave",
        "Pickup Request",
        "Academic Meeting",
        "General Request",
    ];

    // Food Menu tabs
    const foodMenuTabs = ["School", "Daycare"];

    const learningAidsTabs = ["Worksheet", "Homework", "Additional Resource"];

    const menuItems = [
        { title: "Calendar", icon: CalendarMenu },
        { title: "Reports", icon: ReportsMenu },
        { title: "Pay Fees", icon: PayFeesMenu },
        { title: "Requests", icon: RequestsMenu },
        { title: "Food Menu", icon: FoodMenu },
        { title: "Learning Aids", icon: LearningAidsMenu },
        { title: "Transport Service", icon: TransportServiceMenu },
        { title: "More", icon: MoreMenu, isMore: true },
    ];

    const moreItems = [
        { title: "Document", icon: DocumentMenu },
        { title: "Feeds", icon: FeedsMenu },
        // { title: "Day Care", icon: DayCareMenu },
        { title: "Library", icon: LibraryMenu },
    ];

    const displayedItems = showMore
        ? [
            ...menuItems.filter((m) => !m.isMore),
            ...moreItems,
            { title: "Less", icon: LessMenu, isMore: true },
        ]
        : menuItems;

    const menuComponents = {
        Calendar: null,
        Reports: ReportsScreen,
        "Pay Fees": PayFeesScreen,
        Requests: RequestsScreen,
        "Food Menu": null, // handled separately
        "Learning Aids": LearningAids,
        Document: Document,
        Feeds: Feeds,
        // "Day Care": DayCare,
        Library: Library,
    };

    const tabComponents = {
        Attendance: AttendanceScreen,
        Timetable: TimetableScreen,
        Events: EventsScreen,
        Meetings: MeetingsScreen,
        "Extra curricular": ExtraCurricularScreen,
        Exams: ExamsScreen,
    };

    const reportTabComponents = {
        Results: ResultsScreen,
        "Academic Excellence": AcademicExcellenceScreen,
        "Book Assessment": BookAssessmentScreen,
        HealthCard: HealthCardScreen,
        Behavioural: BehaviouralScreen,
        Other: Other
    };

    const payFeesTabComponents = {
        "Fee Structure": FeeStructureScreen,
        "Payment History": PaymentHistoryScreen,
        "Pending Payment": PendingPaymentScreen,
    };

    const requestsTabComponents = {
        "Approved Requests": AllRequestsScreen,
        Leave: LeaveScreen,
        "Pickup Request": PickupRequestScreen,
        "Academic Meeting": AcademicMeetingScreen,
        "General Request": GeneralRequestScreen,
    };

    const foodMenuTabComponents = {
        School: FoodMenuSchool,
        Daycare: FoodMenuDaycare,
    };

    const learningAidsTabComponents = {
        Worksheet: Worksheet,
        Homework: HomeWork,
        "Additional Resource": AdditionalResource,
    };

    return (
        <SafeAreaView style={styles.safeContainer} edges={["left", "right", "bottom"]}>
            <StatusBar
                translucent
                backgroundColor="transparent"
                barStyle={menuVisible ? "dark-content" : "light-content"}
            />


            <View style={styles.container}>
                {/* Home */}
                {activeTab === "Home" && (
                    <>
                        {/* Header */}
                        <View style={styles.headerBackground}>
                            <Image
                                source={require("../assets/Main_bg.png")}
                                style={styles.headerImage}
                            />
                            <View style={styles.topIcons}>
                                <Search
                                    size={responsiveFontSize(2.2)}
                                    color="#fff"
                                    style={{ marginLeft: responsiveWidth(3) }}
                                />
                                {/* Burger Menu Button */}
                                <TouchableOpacity onPress={openMenu}>
                                    <BurgerMenu
                                        size={responsiveFontSize(2.2)}
                                        color="#fff"
                                        style={{ marginLeft: responsiveWidth(3), marginTop: 40 }}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>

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

                        {/* Student Card */}
                        <View style={[styles.studentCard, { top: responsiveHeight(24) }]}>
                            <View style={styles.leftBox}>
                                <Text style={styles.inText}>IN</Text>
                                <TouchableOpacity
                                    onPress={() => setActiveTab("VirtualId")}
                                    style={{ marginTop: responsiveHeight(1) }} // ⬅️ reduced space
                                >
                                    <QRSmall size={responsiveFontSize(2.2)} color="#fff" />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.profileCircle}>
                                <Image
                                    source={require("../assets/student.png")}
                                    style={styles.studentImage}
                                />
                            </View>
                            <TouchableOpacity
                                style={{ marginLeft: responsiveWidth(3), flex: 1, justifyContent: "center" }}
                                onPress={() => navigation.navigate("ProfileScreen")}     // 👈 This switches to ProfileScreen
                            >
                                {/* Student Name with some top spacing */}
                                <Text style={[styles.studentName, { marginTop: responsiveHeight(1.5) }]}>
                                    Aishwarya Rai
                                </Text>

                                {/* Class and Section */}
                                <Text style={styles.studentDetails}>
                                    Class <Text style={styles.boldText}>Jr. KG</Text> | Section <Text style={styles.boldText}>A</Text>
                                </Text>

                                {/* Roll Number separated below */}
                                <Text style={[styles.studentDetails, { marginTop: responsiveHeight(1) }]}>
                                    Roll No. <Text style={styles.boldText}>11</Text>
                                </Text>
                            </TouchableOpacity>


                        </View>

                        {/* Scroll Content */}
                        <ScrollView
                            style={[styles.scrollContent, { marginTop: responsiveHeight(12) }]}
                            contentContainerStyle={{ paddingBottom: responsiveHeight(12) }}
                        >
                            {/* Menu Grid */}
                            <View style={styles.menuGrid}>
                                {displayedItems.map((item, index) => {
                                    const isActive = selectedMenu === item.title;
                                    const iconColor = isActive ? "#fff" : "#ccc";
                                    const boxStyle = isActive
                                        ? [styles.iconBox, styles.activeBox]
                                        : styles.iconBox;

                                    return (
                                        <TouchableOpacity
                                            key={index}
                                            style={styles.menuItem}
                                            onPress={() => {
                                                if (item.isMore) {
                                                    // 🆕 Smooth expand/collapse animation
                                                    LayoutAnimation.configureNext(
                                                        LayoutAnimation.create(
                                                            500,
                                                            LayoutAnimation.Types.easeInEaseOut,
                                                            LayoutAnimation.Properties.opacity
                                                        )
                                                    );
                                                    setShowMore(!showMore);
                                                    return;
                                                }

                                                if (item.title === "Transport Service") {
                                                    navigation.navigate("TransportService");
                                                } else if (item.title === "Feeds") {
                                                    navigation.navigate("Feeds");
                                                } else if (item.title === "Library") {
                                                    navigation.navigate("Library");
                                                } else {
                                                    setSelectedMenu(item.title);
                                                    if (item.title === "Requests") {
                                                        setActiveRequestsTab("Approved Requests");
                                                    } else if (item.title === "Food Menu") {
                                                        setActiveFoodMenuTab("School");
                                                    } else if (item.title === "Learning Aids") {
                                                        setActiveLearningAidsTab("Worksheet");
                                                    }
                                                }
                                            }}
                                        >
                                            <View style={boxStyle}>
                                                {typeof item.icon === "string" ? (
                                                    <Icon
                                                        name={item.icon}
                                                        size={responsiveFontSize(3.8)}
                                                        color={iconColor}
                                                    />
                                                ) : (
                                                    <item.icon size={responsiveWidth(8.5)} color={iconColor} />
                                                )}
                                            </View>
                                            <Text
                                                style={[styles.menuText, isActive && styles.activeText]}
                                            >
                                                {item.title}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>

                            {selectedMenu && (
                                <View>
                                    {/* Main selected menu text */}
                                    <Text style={styles.selectedMenuText}>{selectedMenu}</Text>

                                    {/* Extra text only for Food Menu */}
                                    {selectedMenu === "Food Menu" && (
                                        <Text style={styles.foodMenuSubText}><VegSymbol /> Pure Veg, Hygienic, Nutritious
                                        </Text>
                                    )}
                                </View>
                            )}


                            {/* Tabs */}
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={{ paddingHorizontal: responsiveWidth(5) }}
                            >
                                {selectedMenu === "Reports"
                                    ? reportTabs.map((tab, i) => (
                                        <TouchableOpacity key={i} onPress={() => setActiveReportTab(tab)}>
                                            <Text
                                                style={[
                                                    styles.tabText,
                                                    activeReportTab === tab && styles.activeTab,
                                                ]}
                                            >
                                                {tab}
                                            </Text>
                                        </TouchableOpacity>
                                    ))
                                    : selectedMenu === "Pay Fees"
                                        ? payFeesTabs.map((tab, i) => (
                                            <TouchableOpacity key={i} onPress={() => setActivePayFeesTab(tab)}>
                                                <Text
                                                    style={[
                                                        styles.tabText,
                                                        activePayFeesTab === tab && styles.activeTab,
                                                    ]}
                                                >
                                                    {tab}
                                                </Text>
                                            </TouchableOpacity>
                                        ))
                                        : selectedMenu === "Requests"
                                            ? requestsTabs.map((tab, i) => (
                                                <TouchableOpacity key={i} onPress={() => setActiveRequestsTab(tab)}>
                                                    <Text
                                                        style={[
                                                            styles.tabText,
                                                            activeRequestsTab === tab && styles.activeTab,
                                                        ]}
                                                    >
                                                        {tab}
                                                    </Text>
                                                </TouchableOpacity>
                                            ))
                                            // : selectedMenu === "Food Menu"
                                            //     ? foodMenuTabs.map((tab, i) => (
                                            //         <TouchableOpacity key={i} onPress={() => setActiveFoodMenuTab(tab)}>
                                            //             <Text
                                            //                 style={[
                                            //                     styles.tabText,
                                            //                     activeFoodMenuTab === tab && styles.activeTab,
                                            //                 ]}
                                            //             >
                                            //                 {tab}
                                            //             </Text>
                                            //         </TouchableOpacity>
                                            //     ))
                                            : selectedMenu === "Learning Aids"
                                                ? learningAidsTabs.map((tab, i) => (
                                                    <TouchableOpacity key={i} onPress={() => setActiveLearningAidsTab(tab)}>
                                                        <Text
                                                            style={[
                                                                styles.tabText,
                                                                activeLearningAidsTab === tab && styles.activeTab,
                                                            ]}
                                                        >
                                                            {tab}
                                                        </Text>
                                                    </TouchableOpacity>
                                                ))
                                                : (selectedMenu !== "Document" && selectedMenu !== "Food Menu") // ⬅️ also hide for Food Menu
                                                    ? tabs.map((tab, i) => (
                                                        <TouchableOpacity key={i} onPress={() => setActiveTabTop(tab)}>
                                                            <Text
                                                                style={[
                                                                    styles.tabText,
                                                                    activeTabTop === tab && styles.activeTab,
                                                                ]}
                                                            >
                                                                {tab}
                                                            </Text>
                                                        </TouchableOpacity>
                                                    ))
                                                    : null}
                            </ScrollView>


                            {(!selectedMenu || selectedMenu === "Calendar") &&
                                activeTabTop === "Attendance" && (
                                    <View style={styles.banner}>
                                        <Text style={styles.bannerText}>
                                            Taking a day off?{"\n"}Submit your leave request today.
                                        </Text>
                                        <TouchableOpacity
                                            style={styles.bannerBtn}
                                            onPress={() => {
                                                setSelectedMenu("Requests");   // 👈 switch to Requests menu
                                                setActiveRequestsTab("Leave"); // 👈 auto open Leave tab
                                            }}
                                        >
                                            <Text style={styles.bannerBtnText}>Apply Now</Text>
                                        </TouchableOpacity>
                                    </View>
                                )
                            }


                            {/* Banner for Meetings ONLY */}
                            {selectedMenu === "Calendar" && activeTabTop === "Meetings" && (
                                <View style={styles.bannerstyle}>
                                    <Text style={styles.bannerText}>
                                        Want to schedule a {"\n"}meeting?
                                    </Text>
                                    <TouchableOpacity
                                        style={styles.bannerBtn}
                                        onPress={() => {
                                            setSelectedMenu("Requests");          // 👈 Switch to Requests menu
                                            setActiveRequestsTab("Academic Meeting"); // 👈 Open Academic Meeting tab
                                        }}
                                    >
                                        <Text style={styles.bannerBtnText}>Book a meeting</Text>
                                    </TouchableOpacity>
                                </View>
                            )}


                            {/* Banner for Requests */}
                            {selectedMenu === "Requests" &&
                                ["Leave", "Pickup Request", "Academic Meeting", "General Request"].includes(
                                    activeRequestsTab
                                ) && (
                                    <View style={styles.bannerstyle}>
                                        <Text style={styles.bannerText}>
                                            View Your Previous?{"\n"}Requests.
                                        </Text>
                                        <TouchableOpacity
                                            style={styles.bannerBtn}
                                            onPress={() => setActiveRequestsTab("Approved Requests")}
                                        >
                                            <Text style={styles.bannerBtnText}>View Now</Text>
                                        </TouchableOpacity>
                                    </View>
                                )}


                            {/* Render Menu Component */}
                            {selectedMenu &&
                                menuComponents[selectedMenu] &&
                                selectedMenu !== "Reports" &&
                                selectedMenu !== "Pay Fees" &&
                                selectedMenu !== "Requests" &&
                                selectedMenu !== "Food Menu" &&
                                selectedMenu !== "Learning Aids" && (
                                    <View style={{ marginTop: responsiveHeight(2) }}>
                                        {React.createElement(menuComponents[selectedMenu])}
                                    </View>
                                )}

                            {/* Render Report Tabs */}
                            {selectedMenu === "Reports" &&
                                activeReportTab &&
                                reportTabComponents[activeReportTab] && (
                                    <View style={{ marginTop: responsiveHeight(2) }}>
                                        {React.createElement(reportTabComponents[activeReportTab])}
                                    </View>
                                )}

                            {/* Render Pay Fees Tabs */}
                            {selectedMenu === "Pay Fees" &&
                                activePayFeesTab &&
                                payFeesTabComponents[activePayFeesTab] && (
                                    <View style={{ marginTop: responsiveHeight(2) }}>
                                        {React.createElement(payFeesTabComponents[activePayFeesTab])}
                                    </View>
                                )}

                            {/* Render Requests Tabs */}
                            {selectedMenu === "Requests" &&
                                activeRequestsTab &&
                                requestsTabComponents[activeRequestsTab] && (
                                    <View style={{ marginTop: responsiveHeight(2) }}>
                                        {React.createElement(requestsTabComponents[activeRequestsTab])}
                                    </View>
                                )}

                            {/* Render Food Menu Tabs */}
                            {selectedMenu === "Food Menu" && (
                                <View style={{ marginTop: responsiveHeight(2) }}>
                                    <FoodMenuSchool />
                                </View>
                            )}

                            {/* Render Learning Aids Tabs */}
                            {selectedMenu === "Learning Aids" &&
                                activeLearningAidsTab &&
                                learningAidsTabComponents[activeLearningAidsTab] && (
                                    <View style={{ marginTop: responsiveHeight(2) }}>
                                        {React.createElement(learningAidsTabComponents[activeLearningAidsTab])}
                                    </View>
                                )}

                            {/* Render Default Home Tab Components */}
                            {selectedMenu !== "Reports" &&
                                selectedMenu !== "Pay Fees" &&
                                selectedMenu !== "Requests" &&
                                selectedMenu !== "Food Menu" &&
                                selectedMenu !== "Learning Aids" &&
                                selectedMenu !== "Document" &&

                                activeTabTop &&
                                tabComponents[activeTabTop] && (
                                    <View style={{ marginTop: responsiveHeight(2) }}>
                                        {React.createElement(tabComponents[activeTabTop])}
                                    </View>
                                )}
                        </ScrollView>
                    </>
                )}

                {/* Other Screens */}
                {activeTab === "Chat" && <ChatScreen />}
                {activeTab === "Notifications" && <NotificationScreen />}
                {activeTab === "Profile" && <ProfileScreen />}
                {activeTab === "VirtualId" && <VirtualIdScreen />}

                {/* Bottom Navbar */}
                {activeTab !== "Chat" && activeTab !== "VirtualId" && (
                    <SafeAreaView edges={["bottom"]} style={styles.bottomSafe}>
                        <BottomNavBar activeTab={activeTab} setActiveTab={setActiveTab} />
                    </SafeAreaView>
                )}

            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeContainer: { flex: 1, backgroundColor: "#fff" },
    container: { flex: 1, backgroundColor: "#fff" },
    headerBackground: {
        height: responsiveHeight(30),
        paddingTop: StatusBar.currentHeight || 0,
        backgroundColor: "#b31217",
    },
    headerImage: {
        width: "100%",
        height: "100%",
        position: "absolute",
    },
    topIcons: {
        position: "absolute",
        right: responsiveWidth(4),
        top: responsiveHeight(5),
        flexDirection: "row",
        gap: responsiveWidth(3),
    },
    leftBox: {
        width: responsiveWidth(15),
        backgroundColor: "#2CDA9D",
        alignItems: "center",
        justifyContent: "space-between", // ⬅️ instead of 'center', spreads top and bottom
        alignSelf: "stretch",
        paddingVertical: responsiveHeight(1), // ⬅️ reduced from 1.5
    },
    menuOverlay: {
        position: "absolute",
        top: 0,
        bottom: 0,
        right: 0,
        left: 0,
        backgroundColor: "#fff",
        zIndex: 20,
    },
    studentCard: {
        position: "absolute",
        left: responsiveWidth(5),
        right: responsiveWidth(5),
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: responsiveWidth(5),
        overflow: "hidden",
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: responsiveWidth(2),
        alignItems: "center",
    },
    leftBox: {
        width: responsiveWidth(15),
        backgroundColor: "#2CDA9D",
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "stretch",   // ⬅️ makes it match card height
        paddingVertical: responsiveHeight(1.5),
    },

    inText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: responsiveFontSize(1.6),
        letterSpacing: 1,
        fontFamily: "Poppins-SemiBold",
    },
    profileCircle: {
        width: responsiveWidth(15),
        height: responsiveWidth(15),
        borderRadius: responsiveWidth(7.5),
        overflow: "hidden",
        marginLeft: responsiveWidth(3),
        backgroundColor: "#eee",
        justifyContent: "center",
        alignItems: "center",
    },
    studentImage: { width: "100%", height: "100%", resizeMode: "cover" },
    studentName: {
        fontSize: responsiveFontSize(2.3),
        color: "#333",
        fontFamily: "Poppins-SemiBold",
    },
    studentDetails: {
        fontSize: responsiveFontSize(1.8),
        color: "#555",
        marginTop: responsiveHeight(0.5),
        fontFamily: "Poppins-Regular",
    },
    boldText: { fontFamily: "Poppins-SemiBold", color: "#000" },
    scrollContent: { flex: 1, backgroundColor: "#fff" },
    menuGrid: {
        marginTop: responsiveHeight(-1),
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "flex-start",
        paddingHorizontal: responsiveWidth(3),
    },
    selectedMenuText: {
        fontSize: 16,
        color: "#000", // black text
        fontFamily: "Poppins-SemiBold",
    },

    foodMenuSubText: {
        fontSize: 12,
        color: "#555", // slightly lighter color
        fontFamily: "Poppins-Regular",
        marginTop: responsiveHeight(-2),     // vertical space between selectedMenuText and this line
        marginLeft: responsiveWidth(5),
        marginBottom: responsiveHeight(3),// slight indent if needed to align with menu icon
    },

    menuItem: {
        width: "25%",
        alignItems: "center",
        marginVertical: responsiveHeight(2),
    },
    // iconBox: {
    //     width: responsiveWidth(15),
    //     height: responsiveWidth(15),
    //     borderRadius: responsiveWidth(6),
    //     justifyContent: "center",
    //     alignItems: "center",
    //     backgroundColor: "#fff",
    // },
    iconBox: {
        width: responsiveWidth(15),   // ⬆️ Increased from 15 to 18
        height: responsiveWidth(15),  // ⬆️ Increased from 15 to 18
        borderRadius: responsiveWidth(4), // half of new size
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
    },

    activeBox: {
        backgroundColor: "#f26522",
    },
    menuText: {
        marginTop: responsiveHeight(1),
        fontSize: responsiveFontSize(1.7),
        textAlign: "center",
        color: "grey",
        fontFamily: "Poppins-Regular",
    },
    activeText: {
        color: "#f26522",
        fontFamily: "Poppins-SemiBold",
    },
    selectedMenuText: {
        fontSize: responsiveFontSize(2.1),
        color: "#000",
        marginLeft: responsiveWidth(5),
        marginTop: responsiveHeight(2),
        marginBottom: responsiveHeight(2),
        fontFamily: "Poppins-SemiBold",
    },
    tabText: {
        fontSize: responsiveFontSize(1.8),
        marginRight: responsiveWidth(5),
        color: "#777",
        paddingBottom: responsiveHeight(0.5),
        fontFamily: "Poppins-Regular",
    },
    activeTab: {
        color: "#007bff",
        borderBottomWidth: 2,
        borderColor: "#007bff",
        fontFamily: "Poppins-SemiBold",
    },
    banner: {
        margin: responsiveWidth(5),
        padding: responsiveHeight(2),
        borderRadius: responsiveWidth(6),
        backgroundColor: "#f26522",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        // 🔽 Add shadow here
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,  // 0.25 = roughly 40 hex alpha
        shadowRadius: 4,
        elevation: 4, // 🟠 Android equivalent
    },
    bannerstyle: {
        margin: responsiveWidth(5),
        padding: responsiveHeight(2),
        borderRadius: responsiveWidth(5),
        backgroundColor: "#f26522",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        // 🔽 Same shadow
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 4,
    },

    bannerText: {
        flex: 1,
        fontSize: responsiveFontSize(1.8),
        color: "#fff",
        fontFamily: "Poppins-Medium",
    },
    bannerBtn: {
        marginLeft: responsiveWidth(3),
        backgroundColor: "#fff",
        borderRadius: responsiveWidth(5),
        paddingVertical: responsiveHeight(1),
        paddingHorizontal: responsiveWidth(5),
    },
    bannerBtnText: {
        color: "#000",
        fontSize: responsiveFontSize(1.6),
        fontFamily: "Poppins-SemiBold",
    },
    bottomSafe: { backgroundColor: "#fff" },
});

export default MainScreen;
