import React, { useState } from 'react';
import {
    SafeAreaView,
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Dimensions,
    Image,
    ScrollView,
    StatusBar,
    Modal,
    TouchableWithoutFeedback,
} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import EyeIcon from "../assets/svgs/Eyeicon"
import FingerPrint from '../assets/svgs/Fingerprint';
import Svg, { Path } from 'react-native-svg';
import NonAcademicMain from "./NonAcademicMain";

const { width, height } = Dimensions.get('window');

const FingerPrintt = () => (
    <Svg width="41" height="45" viewBox="0 0 41 45" fill="none">
        <Path
            d="M33.4249 5.91837C33.2471 5.91837 33.0692 5.87437 32.9137 5.78637C28.6461 3.60837 24.9565 2.68438 20.5333 2.68438C16.1324 2.68438 11.9538 3.71837 8.15303 5.78637C7.61959 6.07237 6.95279 5.87438 6.64161 5.34637C6.35266 4.81838 6.5527 4.13637 7.08614 3.85037C11.2203 1.62837 15.7546 0.484375 20.5333 0.484375C25.2676 0.484375 29.4018 1.51838 33.9361 3.82838C34.4918 4.11438 34.6918 4.77438 34.4028 5.30238C34.2028 5.69838 33.8249 5.91837 33.4249 5.91837ZM1.61836 17.4684C1.39609 17.4684 1.17382 17.4024 0.973783 17.2704C0.462568 16.9184 0.351433 16.2364 0.707062 15.7304C2.90751 12.6504 5.70809 10.2304 9.0421 8.53638C16.0213 4.97237 24.9565 4.95038 31.9579 8.51438C35.2919 10.2084 38.0925 12.6064 40.2929 15.6644C40.6486 16.1484 40.5374 16.8524 40.0262 17.2044C39.515 17.5564 38.826 17.4464 38.4703 16.9404C36.4699 14.1684 33.9361 11.9904 30.9355 10.4724C24.5564 7.23838 16.3992 7.23838 10.0423 10.4944C7.01946 12.0344 4.48561 14.2344 2.4852 17.0064C2.30739 17.3144 1.97399 17.4684 1.61836 17.4684ZM15.5101 44.0224C15.2211 44.0224 14.9322 43.9124 14.7322 43.6924C12.7984 41.7784 11.7538 40.5464 10.2646 37.8844C8.73093 35.1784 7.93076 31.8784 7.93076 28.3364C7.93076 21.8024 13.5764 16.4784 20.5111 16.4784C27.4459 16.4784 33.0915 21.8024 33.0915 28.3364C33.0915 28.9524 32.6025 29.4364 31.9801 29.4364C31.3578 29.4364 30.8688 28.9524 30.8688 28.3364C30.8688 23.0124 26.2234 18.6784 20.5111 18.6784C14.7988 18.6784 10.1534 23.0124 10.1534 28.3364C10.1534 31.5044 10.8647 34.4304 12.2205 36.8064C13.643 39.3364 14.621 40.4144 16.3325 42.1304C16.7548 42.5704 16.7548 43.2524 16.3325 43.6924C16.088 43.9124 15.799 44.0224 15.5101 44.0224ZM31.4467 39.9524C28.8017 39.9524 26.4679 39.2924 24.5564 37.9944C21.2446 35.7724 19.2664 32.1644 19.2664 28.3364C19.2664 27.7204 19.7554 27.2364 20.3778 27.2364C21.0001 27.2364 21.4891 27.7204 21.4891 28.3364C21.4891 31.4384 23.0894 34.3644 25.8011 36.1684C27.3792 37.2244 29.224 37.7304 31.4467 37.7304C31.9801 37.7304 32.8692 37.6644 33.7583 37.5104C34.3584 37.4004 34.9363 37.7964 35.0474 38.4124C35.1586 39.0064 34.7585 39.5784 34.1361 39.6884C32.8692 39.9304 31.7579 39.9524 31.4467 39.9524ZM26.9791 44.4844C26.8902 44.4844 26.7791 44.4624 26.6902 44.4404C23.1561 43.4724 20.8445 42.1744 18.4218 39.8204C15.3101 36.7624 13.5986 32.6924 13.5986 28.3364C13.5986 24.7724 16.6659 21.8684 20.4444 21.8684C24.223 21.8684 27.2903 24.7724 27.2903 28.3364C27.2903 30.6904 29.3574 32.6044 31.9134 32.6044C34.4695 32.6044 36.5366 30.6904 36.5366 28.3364C36.5366 20.0424 29.3129 13.3104 20.4222 13.3104C14.1098 13.3104 8.33084 16.7864 5.73031 22.1764C4.86347 23.9584 4.41893 26.0484 4.41893 28.3364C4.41893 30.0524 4.57452 32.7584 5.90813 36.2784C6.13039 36.8504 5.84145 37.4884 5.26355 37.6864C4.68565 37.9064 4.04108 37.5984 3.84104 37.0484C2.75192 34.1664 2.21848 31.3064 2.21848 28.3364C2.21848 25.6964 2.7297 23.2984 3.7299 21.2084C6.68606 15.0704 13.243 11.0884 20.4222 11.0884C30.5354 11.0884 38.7593 18.8104 38.7593 28.3144C38.7593 31.8784 35.692 34.7824 31.9134 34.7824C28.1349 34.7824 25.0676 31.8784 25.0676 28.3144C25.0676 25.9604 23.0005 24.0464 20.4444 24.0464C17.8884 24.0464 15.8213 25.9604 15.8213 28.3144C15.8213 32.0764 17.2882 35.5964 19.9777 38.2364C22.0892 40.3044 24.1118 41.4484 27.2458 42.3064C27.8459 42.4604 28.1793 43.0764 28.0238 43.6484C27.9126 44.1544 27.4459 44.4844 26.9791 44.4844Z"
            fill="#007AFF"
        />
    </Svg>
);

const LoginScreen = () => {
    const navigation = useNavigation();
    const [email, setEmail] = useState('myparent542@gmail.com');
    const [password, setPassword] = useState('mypassword123');
    const [activeTab, setActiveTab] = useState('Academics');
    const [showPassword, setShowPassword] = useState(false);
    const [fingerprintModalVisible, setFingerprintModalVisible] = useState(false); // ✅ Modal state

    return (
        <View style={{ flex: 1, backgroundColor: '#EFDCCB' }}>
            {/* ✅ Status Bar */}
            <StatusBar backgroundColor="#EFDCCB" barStyle="dark-content" />

            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContainer}>
                    {/* Logo */}
                    <View style={styles.logoContainer}>
                        <Image
                            source={require('../assets/logo.png')}
                            style={styles.logo}
                        />
                    </View>

                    {/* Form Section */}
                    <View style={styles.formContainer}>
                        {/* Tabs */}
                        <View style={styles.tabContainer}>
                            <TouchableOpacity
                                style={[
                                    styles.tab,
                                    activeTab === 'Academics' ? styles.activeTab : styles.inactiveTab
                                ]}
                                onPress={() => setActiveTab('Academics')}
                            >
                                <Text
                                    style={activeTab === 'Academics' ? styles.activeTabText : styles.inactiveTabText}
                                >
                                    School
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[
                                    styles.tab,
                                    activeTab === 'Non-Academics' ? styles.activeTab : styles.inactiveTab
                                ]}
                                onPress={() => setActiveTab('Non-Academics')}
                            >
                                <Text
                                    style={activeTab === 'Non-Academics' ? styles.activeTabText : styles.inactiveTabText}
                                >
                                    DayCare
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Email */}
                        <View style={{ marginBottom: height * 0.002 }}>
                            <Text style={styles.label}>Mobile Number/Email</Text>
                            <TextInput
                                style={styles.input}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                placeholder="Enter email"
                            />
                        </View>

                        {/* Password */}
                        <View style={{ marginBottom: height * 0.002 }}>
                            <Text style={styles.label}>Password</Text>
                            <View style={styles.passwordContainer}>
                                <TextInput
                                    style={styles.passwordInput}
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={!showPassword}
                                    placeholder="Enter password"
                                />
                                <TouchableOpacity
                                    style={styles.eyeButton}
                                    onPress={() => setShowPassword(!showPassword)}
                                >
                                    <EyeIcon color={showPassword ? "#C1121F" : "#C6CBD4"} />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Forgot Password */}
                        <TouchableOpacity style={styles.forgotPassword}>
                            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                        </TouchableOpacity>

                        {/* Submit + Fingerprint in Row */}
                        <View style={styles.submitRow}>
                            <TouchableOpacity
                                style={styles.submitButton}
                                onPress={() => {
                                    if (activeTab === "Academics") {
                                        navigation.navigate("Main"); // 👈 Academics screen
                                    } else {
                                        navigation.navigate("NonAcademicMain"); // 👈 Non-Academics screen (replace with your route name)
                                    }
                                }}
                            >
                                <Text style={styles.submitText}>Submit</Text>
                            </TouchableOpacity>


                            {/* <TouchableOpacity
                                style={styles.fingerprintButton}
                                onPress={() => setFingerprintModalVisible(true)} 
                            >
                                <FingerPrint size={30} color="#007AFF" />
                            </TouchableOpacity> */}
                        </View>

                        {/* OR Divider */}
                        <View style={styles.orContainer}>
                            <View style={styles.line} />
                            <Text style={styles.orText}>OR</Text>
                            <View style={styles.line} />
                        </View>

                        {/* Trouble Login */}
                        <TouchableOpacity
                            style={styles.troubleButton}
                            onPress={() => navigation.navigate("TroubleLogin")}
                        >
                            <Text style={styles.troubleText}>Having Trouble Login?</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </SafeAreaView>

            {/* ✅ Fingerprint Modal */}
            <Modal
                transparent
                animationType="fade"
                visible={fingerprintModalVisible}
                onRequestClose={() => setFingerprintModalVisible(false)}
            >
                <TouchableWithoutFeedback onPress={() => setFingerprintModalVisible(false)}>
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            {/* Title */}
                            <Text style={styles.modalTitle}>Use your Fingerprint to Login</Text>

                            {/* Subtitle */}
                            <Text style={styles.modalSubtitle}>Unlock Dhi Viddyadham School App</Text>

                            {/* Fingerprint Icon with proper spacing */}
                            <View style={styles.fingerprintContainer}>
                                <FingerPrintt width={60} height={60} />
                            </View>

                            {/* Instruction */}
                            <Text style={styles.modalInstruction}>Touch the fingerprint sensor</Text>

                            {/* Use Password Button, left aligned */}
                            <TouchableOpacity style={styles.usePasswordButton} onPress={() => console.log("Use Password pressed")}>
                                <Text style={styles.usePasswordText}>Use Password</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>

        </View>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
    },

    logoContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: height * 0.08,
    },
    logo: {
        width: width * 0.7,
        height: height * 0.18,
    },
    modalTitle: {
        fontSize: width * 0.04,
        fontFamily: 'Poppins-SemiBold',
        color: '#000',
        textAlign: 'center',
        marginBottom: 5, // spacing below title
    },
    modalSubtitle: {
        fontSize: width * 0.03,
        fontFamily: 'Poppins-Regular',
        color: '#555',
        textAlign: 'center',
        marginBottom: 20, // space before fingerprint
    },
    modalInstruction: {
        fontSize: width * 0.035,
        fontFamily: 'Poppins-Regular',
        color: '#888',
        marginTop: 20, // space after fingerprint
    },

    formContainer: {
        flex: 1,
        backgroundColor: '#fff',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        paddingVertical: height * 0.03,
        paddingHorizontal: width * 0.05,
        marginTop: -height * 0.02,
    },
    tabContainer: {
        flexDirection: 'row',
        marginBottom: height * 0.03,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: height * 0.015,
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: 'orange',
    },
    inactiveTab: {},
    activeTabText: {
        color: '#000',
        fontFamily: 'Poppins-SemiBold',
        fontSize: width * 0.045,
    },
    inactiveTabText: {
        color: '#888',
        fontFamily: 'Poppins-Regular',
        fontSize: width * 0.045,
    },
    label: {
        color: '#888',
        fontSize: width * 0.03,
        marginBottom: 0.2,
        fontFamily: 'Poppins-Regular',
    },
    input: {
        height: height * 0.065,
        borderColor: '#ccc',
        borderBottomWidth: 1,
        marginBottom: height * 0.025,
        fontSize: width * 0.045,
        color: '#000',
        fontFamily: 'Poppins-Regular',
    },
    passwordContainer: {
        flexDirection: "row",
        alignItems: "center",
        borderBottomWidth: 1,
        borderColor: "#ccc",
    },
    passwordInput: {
        flex: 1,
        height: height * 0.065,
        fontSize: width * 0.045,
        color: "#000",
        fontFamily: "Poppins-Regular",
    },
    eyeButton: {
        paddingHorizontal: 6,
    },
    forgotPassword: {
        alignItems: 'flex-end',
        marginTop: height * 0.015,
        marginBottom: height * 0.025,
    },
    forgotPasswordText: {
        color: '#555',
        fontFamily: 'Poppins-Regular',
    },
    submitRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: height * 0.02,
    },
    submitButton: {
        flex: 1,
        height: height * 0.065,
        backgroundColor: "#C1121F",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 8,
        marginRight: 10,
    },
    submitText: {
        color: "#fff",
        fontSize: width * 0.045,
        fontFamily: 'Poppins-SemiBold',
    },
    fingerprintButton: {
        width: height * 0.065,
        height: height * 0.065,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#ddd",
    },
    orContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: height * 0.015,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#ccc',
    },
    orText: {
        marginHorizontal: width * 0.03,
        color: '#888',
        fontFamily: 'Poppins-Regular',
    },
    troubleButton: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        height: height * 0.065,
        justifyContent: 'center',
        alignItems: 'center',
    },
    troubleText: {
        color: '#555',
        fontSize: width * 0.045,
        fontFamily: 'Poppins-Medium',
    },
    // ✅ Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: width * 0.8,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
    },
    // modalTitle: {
    //     fontSize: width * 0.04,
    //     fontFamily: 'Poppins-SemiBold',
    //     color: '#000',
    // },
    // modalSubtitle: {
    //     fontSize: width * 0.03,
    //     fontFamily: 'Poppins-Regular',
    //     color: '#555',
    //     marginTop: 5,
    // },
    // modalInstruction: {
    //     fontSize: width * 0.035,
    //     fontFamily: 'Poppins-Regular',
    //     color: '#888',
    // },
    usePasswordButton: {
        alignSelf: 'flex-start', // shifts the button and its text to the left
        marginTop: 15,
    },
    usePasswordText: {
        fontSize: width * 0.03,
        fontFamily: 'Poppins-Medium',
        color: '#007AFF',
        textAlign: 'left', // ensures text is left-aligned inside the button
    }

});

export default LoginScreen;
