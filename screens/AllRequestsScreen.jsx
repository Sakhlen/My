import React, { useState, useRef } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Modal,
    Image,
    LayoutAnimation,
    Platform,
    UIManager,
} from "react-native";
import Svg, { Path } from "react-native-svg";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

// Dropdown SVG Component
const Dropdown = ({ }) => (<Svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"> <Path d="M5.99433 7.21189L10.9943 2.21189C11.0876 2.11865 11.1615 2.00796 11.212 1.88614C11.2625 1.76432 11.2885 1.63375 11.2885 1.50189C11.2885 1.23559 11.1827 0.980196 10.9943 0.791889C10.9011 0.69865 10.7904 0.624689 10.6686 0.57423C10.5468 0.52377 10.4162 0.497734 10.2843 0.497734C10.018 0.497734 9.76263 0.603525 9.57433 0.791889L5.28433 5.09189L0.994326 0.791889C0.901088 0.69865 0.790397 0.624689 0.668576 0.57423C0.546754 0.52377 0.416185 0.497734 0.284326 0.497734C0.152466 0.497734 0.0218984 0.52377 -0.0999256 0.57423C-0.221748 0.624689 -0.332438 0.69865 -0.425676 0.791889C-0.519422 0.884857 -0.593713 0.995457 -0.644529 1.11732C-0.695344 1.23918 -0.721431 1.36988 -0.721431 1.50189C-0.721431 1.6339 -0.695344 1.76461 -0.644529 1.88647C-0.593713 2.00833 -0.519422 2.11893 -0.425676 2.21189L5.28433 7.21189Z" fill="#767676" /> </Svg>);

const filterOptions = [
    "All",
    "Leave",
    "Pickup Request",
    "Academic Meeting",
    "General request",
];

const AllRequestsScreen = () => {
    const [showDropdown, setShowDropdown] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState("All");
    const [dropdownPos, setDropdownPos] = useState({ x: 0, y: 0, w: 150 });
    const filterBtnRef = useRef(null);

    const [pickupExpanded, setPickupExpanded] = useState(false);

    const [visibleLeaveModal, setVisibleLeaveModal] = useState(false);

    const toggleDropdown = () => {
        if (filterBtnRef.current) {
            filterBtnRef.current.measure((fx, fy, width, height, px, py) => {
                setDropdownPos({ x: px, y: py + height, w: width + 40 });
                setShowDropdown(!showDropdown);
            });
        }
    };

    const handleSelect = (option) => {
        setSelectedFilter(option);
        setShowDropdown(false);
    };

    const togglePickupExpand = () => {
        LayoutAnimation.easeInEaseOut();
        setPickupExpanded((p) => !p);
    };

    const openLeaveModal = () => setVisibleLeaveModal(true);
    const closeLeaveModal = () => setVisibleLeaveModal(false);

    return (
        <View style={styles.container}>
            {/* Filter Row */}
            <View style={styles.filterRow}>
                <TouchableOpacity
                    ref={filterBtnRef}
                    style={styles.filterButton}
                    onPress={toggleDropdown}
                    activeOpacity={0.8}
                >
                    <Text style={styles.filterText}>{selectedFilter}</Text>
                    <Dropdown size={18} color="#333" />
                </TouchableOpacity>
            </View>

            {/* Scrollable Cards */}
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Pickup Request Card */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.title}>Pickup Request Status</Text>
                        <View style={styles.dateWrapper}>
                            <Text style={styles.dateLabel}>Raised date :</Text>
                            <Text style={styles.dateValue}>15 - May - 2025</Text>
                        </View>
                    </View>

                    <Text style={styles.bodyTextTight}>Krishna Rai</Text>

                    <View style={styles.bottomRow}>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>Approved</Text>
                        </View>

                        <TouchableOpacity onPress={togglePickupExpand} activeOpacity={0.8}>
                            <View
                                style={{
                                    transform: [{ rotate: pickupExpanded ? "180deg" : "0deg" }],
                                    padding: 6,
                                }}
                            >
                                <Dropdown size={20} color="#333" />
                            </View>
                        </TouchableOpacity>
                    </View>

                    {pickupExpanded && (
                        <>
                            <View style={styles.divider} />

                            <View style={[styles.innerCard, styles.pickupInnerCard]}>
                                <Image
                                    source={require('../assets/guardian_img.png')}
                                    style={styles.profileImage}
                                />
                                <Text style={styles.profileName}>Krishna Rai</Text>

                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Relation</Text>
                                    <Text style={styles.detailValue}>Brother</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Mobile Number</Text>
                                    <Text style={styles.detailValue}>+91-9193285445</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Pickup Date</Text>
                                    <Text style={styles.detailValue}>16-May-2025</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Pickup Time</Text>
                                    <Text style={styles.detailValue}>3:15 PM</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Pickup Reason</Text>
                                    <Text style={styles.detailValue}>Personal Reason</Text>
                                </View>
                            </View>
                        </>
                    )}
                </View>

                {/* Leave Request Card */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.title}>Leave Request</Text>
                        <View style={styles.dateWrapper}>
                            <Text style={styles.dateLabel}>Raised date :</Text>
                            <Text style={styles.dateValue}>15 - May - 2025</Text>
                        </View>
                    </View>

                    <Text style={styles.bodyTextTight}>Leave Type: Sick Leave</Text>
                    <Text style={styles.smallMeta}>
                        From: 20 - May - 2025   To: 20 - May - 2025
                    </Text>

                    <View style={styles.bottomRow}>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>Approved</Text>
                        </View>
                        <Dropdown size={20} color="#333" />
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.innerCard}>
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Document</Text>
                            <Text style={styles.link}>Abhinav_medical.pdf</Text>
                        </View>
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Reason</Text>
                            <Text style={styles.detailValue}>Personal Reason</Text>
                        </View>
                    </View>

                    {/* Tap to open leave modal
                    <TouchableOpacity
                        style={StyleSheet.absoluteFill}
                        onPress={openLeaveModal}
                        activeOpacity={1}
                    /> */}
                </View>

                {/* PTM Request Card */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.title}>PTM Request</Text>
                        <View style={styles.dateWrapper}>
                            <Text style={styles.dateLabel}>Raised date :</Text>
                            <Text style={styles.dateValue}>15 - May - 2025</Text>
                        </View>
                    </View>

                    <Text style={styles.bodyTextTight}>
                        Krishna Rai with Class Teacher
                    </Text>
                    <Text style={styles.smallMeta}>
                        Date: 18 - Aug - 2025    Time: 03:15 PM
                    </Text>

                    <View style={styles.bottomRow}>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>Approved</Text>
                        </View>
                        <Dropdown size={20} color="#333" />
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.innerCard}>
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Agenda</Text>
                            <Text style={styles.detailValue}>Personal Reason</Text>
                        </View>
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Teacher’s comment</Text>
                            <Text style={styles.detailValue}>Please be on time</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* ---------------- FILTER DROPDOWN MODAL ---------------- */}
            <Modal visible={showDropdown} transparent animationType="none">
                <TouchableOpacity
                    style={StyleSheet.absoluteFill}
                    activeOpacity={1}
                    onPress={() => setShowDropdown(false)}
                >
                    <View
                        style={[
                            styles.anchoredDropdown,
                            {
                                left: dropdownPos.x,
                                top: dropdownPos.y,
                                width: dropdownPos.w,
                            },
                        ]}
                    >
                        {filterOptions.map((item) => {
                            const isSelected = item === selectedFilter;
                            return (
                                <TouchableOpacity
                                    key={item}
                                    onPress={() => handleSelect(item)}
                                    activeOpacity={0.8}
                                    style={[
                                        styles.option,
                                        isSelected && styles.optionSelectedBg,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.optionText,
                                            isSelected && styles.optionSelectedText,
                                        ]}
                                    >
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff", paddingVertical: 12 },

    filterRow: { marginBottom: 12, paddingHorizontal: 16 },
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
        fontSize: 14,
        marginRight: 4,
        color: "#333",
        fontFamily: "Poppins-Regular",
    },

    card: {
        backgroundColor: "#fff",
        borderRadius: 15,
        padding: 14,
        marginBottom: 16,
        marginHorizontal: 16,
        borderWidth: 1,
        borderColor: "#E0E0E0",
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
    },

    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 4,
    },
    title: {
        fontSize: 15,
        color: "#1E2A47",
        fontFamily: "Poppins-SemiBold",
    },

    dateWrapper: { alignItems: "flex-end" },
    dateLabel: {
        fontSize: 11,
        color: "#9AA0A6",
        fontFamily: "Poppins-Regular",
        lineHeight: 13,
    },
    dateValue: {
        fontSize: 12,
        color: "#000",
        fontFamily: "Poppins-Medium",
        lineHeight: 14,
        marginTop: 0,
    },

    bodyTextTight: {
        fontSize: 13,
        color: "#333",
        fontFamily: "Poppins-Regular",
        marginBottom: 2,
    },
    smallMeta: {
        fontSize: 12,
        color: "#444",
        fontFamily: "Poppins-Regular",
        marginBottom: 2,
        lineHeight: 16,
    },

    bottomRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 6,
    },
    badge: {
        backgroundColor: "#D4F9DC",
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 3,
    },
    badgeText: {
        color: "#088300",
        fontSize: 12.5,
        fontFamily: "Poppins-Medium",
    },

    divider: {
        height: 1,
        backgroundColor: "#CDE1F3",
        marginTop: 10,
        marginBottom: 10,
    },

    innerCard: {
        padding: 12,
        borderRadius: 12,
        backgroundColor: "#fff",
        shadowColor: "#FF9800",
        shadowOpacity: 0.42,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 0 },
        elevation: 9,
    },
    pickupInnerCard: {
        alignItems: "center",
    },

    detailValue: {
        fontSize: 13.5,
        color: "#222",
        fontFamily: "Poppins-Regular",
        textAlign: "right",
        flex: 1,
    },
    detailLabel: {
        fontSize: 13.5,
        color: "#666",
        fontFamily: "Poppins-Medium",
        flex: 1,
    },
    detailRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
    },

    link: {
        fontSize: 13.5,
        color: "#1976D2",
        fontFamily: "Poppins-Medium",
    },

    profileImage: {
        width: 110,
        height: 110,
        borderRadius: 110 / 2,
        marginBottom: 8,
    },
    profileName: {
        fontSize: 15,
        fontFamily: "Poppins-SemiBold",
        marginBottom: 10,
    },

    anchoredDropdown: {
        position: "absolute",
        backgroundColor: "#fff",
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#ddd",
        paddingVertical: 6,
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 5,
    },
    option: {
        paddingVertical: 10,
        paddingHorizontal: 14,
    },
    optionText: {
        fontSize: 14,
        color: "#333",
        fontFamily: "Poppins-Regular",
    },
    optionSelectedBg: {
        backgroundColor: "#f0f0f0",
        borderRadius: 6,
    },
    optionSelectedText: {
        fontFamily: "Poppins-SemiBold",
        color: "#111",
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.2)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        width: "90%",
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    modalTitle: {
        fontSize: 16,
        fontFamily: "Poppins-SemiBold",
        color: "#1E2A47",
    },
});

export default AllRequestsScreen;
