import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    StatusBar,
    Dimensions,
} from 'react-native';
import { COLORS } from '../constants/colors';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            {/* <StatusBar barStyle="light-content" /> */}

            {/* Image Section - Top */}
            <View style={styles.imageSection}>
                <Image
                    source={require('../assets/images/frontimage.jpeg')}
                    style={styles.backgroundImage}
                />
            </View>

            {/* Text and Button Section - Bottom */}
            <View style={styles.contentSection}>
                <Text style={styles.title}>
                    Fall in Love with{'\n'}Coffee in Blissful{'\n'}Delight!
                </Text>
                <Text style={styles.subtitle}>
                    Welcome to our cozy coffee corner, where{'\n'}every cup is a delightful for you.
                </Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('MainTabs')}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>Get Started</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.black,
    },
    imageSection: {
        height: height * 0.6, // 60% of screen for image
    },
    backgroundImage: {
        flex: 1,
        width: '100%',
        resizeMode: 'cover',
    },
    contentSection: {
        flex: 1,
        backgroundColor: COLORS.black,
        paddingHorizontal: 30,
        paddingTop: 30,
        paddingBottom: 50,
        justifyContent: 'space-between',
    },
    title: {
        fontSize: 34,
        fontWeight: '600',
        color: COLORS.white,
        textAlign: 'center',
        lineHeight: 44,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.gray,
        textAlign: 'center',
        lineHeight: 20,
        marginTop: 10,
    },
    button: {
        backgroundColor: COLORS.primary,
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
});
