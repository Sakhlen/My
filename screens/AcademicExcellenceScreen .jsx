// screens/AcademicExcellenceScreen.js
import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    Image,
    Modal,
} from "react-native";
import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from "react-native-responsive-dimensions";

// Custom SVG icons
import { Cross } from "../assets/svgs/MenuSVGS";
import Svg, { Path } from "react-native-svg";

// Example certificate images (replace with your actual paths)
import cert1 from "../assets/Certificate1.png";
import cert2 from "../assets/Certificate2.jpg";

// Dropup icon
const Dropup = () => (
    <Svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <Path d="M5.28433 0.788109L0.284326 5.78811C0.191088 5.88135 0.117127 5.99204 0.0666666 6.11386C0.0162063 6.23568 -0.00976563 6.36625 -0.00976562 6.49811C-0.00976563 6.76441 0.0960224 7.0198 0.284326 7.20811C0.377565 7.30135 0.488255 7.37531 0.610077 7.42577C0.731899 7.47623 0.862467 7.5022 0.994326 7.5022C1.26063 7.5022 1.51602 7.39641 1.70433 7.20811L5.99433 2.90811L10.2843 7.20811C10.3773 7.30184 10.4879 7.37623 10.6097 7.427C10.7316 7.47777 10.8623 7.50391 10.9943 7.50391C11.1263 7.50391 11.257 7.47777 11.3789 7.427C11.5008 7.37623 11.6114 7.30184 11.7043 7.20811C11.7981 7.11514 11.8724 7.00454 11.9232 6.88268C11.974 6.76083 12.0001 6.63012 12.0001 6.49811C12.0001 6.3661 11.974 6.23539 11.9232 6.11353C11.8724 5.99167 11.7981 5.88107 11.7043 5.78811L6.70433 0.788109C6.61136 0.69438 6.50076 0.619985 6.3789 0.569216C6.25704 0.518447 6.12634 0.49231 5.99433 0.49231C5.86231 0.49231 5.73161 0.518447 5.60975 0.569216C5.48789 0.619985 5.37729 0.69438 5.28433 0.788109Z" fill="#767676" />
    </Svg>
);

// Dropdown icon
const Dropdown = () => (
    <Svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <Path
            d="M5.99433 7.21189L10.9943 2.21189C11.0876 2.11865 11.1615 2.00796 11.212 1.88614C11.2625 1.76432 11.2885 1.63375 11.2885 1.50189C11.2885 1.23559 11.1827 0.980196 10.9943 0.791889C10.9011 0.69865 10.7904 0.624689 10.6686 0.57423C10.5468 0.52377 10.4162 0.497734 10.2843 0.497734C10.018 0.497734 9.76263 0.603525 9.57433 0.791889L5.28433 5.09189L0.994326 0.791889C0.901088 0.69865 0.790397 0.624689 0.668576 0.57423C0.546754 0.52377 0.416185 0.497734 0.284326 0.497734C0.152466 0.497734 0.0218984 0.52377 -0.0999256 0.57423C-0.221748 0.624689 -0.332438 0.69865 -0.425676 0.791889C-0.519422 0.884857 -0.593713 0.995457 -0.644529 1.11732C-0.695344 1.23918 -0.721431 1.36988 -0.721431 1.50189C-0.721431 1.6339 -0.695344 1.76461 -0.644529 1.88647C-0.593713 2.00833 -0.519422 2.11893 -0.425676 2.21189L5.28433 7.21189Z"
            fill="#767676"
        />
    </Svg>
);

export default function AcademicExcellenceScreen() {
    const [expandedIndex, setExpandedIndex] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);

    const sections = [
        { title: "Drawing Competition", images: [cert2, cert2] },
        { title: "Maths Competition", images: [] },
        { title: "Sports Competition", images: [] },
        { title: "Singing Competition", images: [] },
    ];

    const toggleExpand = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    const openImage = (image) => {
        setSelectedImage(image);
        setModalVisible(true);
    };

    return (
        <View style={styles.container}>
            {sections.map((section, index) => (
                <View key={index} style={styles.sectionCard}>
                    {/* Header */}
                    <TouchableOpacity
                        style={styles.sectionHeader}
                        activeOpacity={0.7}
                        onPress={() => toggleExpand(index)}
                    >
                        <Text style={styles.sectionTitle}>{section.title}</Text>
                        {expandedIndex === index ? <Dropup /> : <Dropdown />}
                    </TouchableOpacity>

                    {/* Expanded content */}
                    {expandedIndex === index && section.images && (
                        <FlatList
                            data={section.images}
                            keyExtractor={(_, i) => i.toString()}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.certificatesContainer}
                            renderItem={({ item }) => (
                                <TouchableOpacity onPress={() => openImage(item)}>
                                    <Image source={item} style={styles.certificateImage} />
                                </TouchableOpacity>
                            )}
                        />
                    )}
                </View>
            ))}

            {/* Modal for image preview */}
            <Modal visible={modalVisible} transparent animationType="fade">
                <View style={styles.modalBackground}>
                    <Image source={selectedImage} style={styles.modalImage} />
                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => setModalVisible(false)}
                    >
                        <Cross width={20} height={20} fill="#fff" />
                    </TouchableOpacity>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: responsiveHeight(2),
        backgroundColor: "fff",
    },
    sectionCard: {
        backgroundColor: "fffff",
        borderRadius: 15,
        padding: 16,
        marginHorizontal: 16,
        marginBottom: responsiveHeight(2),
    },
    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    sectionTitle: {
        fontFamily: "Poppins-SemiBold",
        fontSize: responsiveFontSize(2),
        color: "#333",
    },
    certificatesContainer: {
        paddingVertical: 8,
    },
    certificateImage: {
        width: responsiveWidth(65),
        height: responsiveHeight(20),
        borderRadius: 22, // ✅ curved image edges
        marginRight: 12,
        resizeMode: "cover",
    },
    modalBackground: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.8)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalImage: {
        width: responsiveWidth(90),
        height: responsiveHeight(60),
        resizeMode: "contain",
        borderRadius: 12,
    },
    closeButton: {
        position: "absolute",
        top: responsiveHeight(5),
        right: responsiveWidth(5),
        backgroundColor: "#EE6F23",
        width: responsiveWidth(10),
        height: responsiveWidth(10),
        borderRadius: responsiveWidth(5),
        justifyContent: "center",
        alignItems: "center",
    },
});
