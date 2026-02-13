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
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            {/* Decorative Background Elements */}
            <View style={styles.decorativeBackground}>
                <View style={[styles.decorativeCircle, styles.circle1]} />
                <View style={[styles.decorativeCircle, styles.circle2]} />
                <View style={[styles.decorativeCircle, styles.circle3]} />
            </View>

            {/* Image Section - Top */}
            <View style={styles.imageSection}>
                <Image
                    source={require('../assets/images/frontimage.jpeg')}
                    style={styles.backgroundImage}
                />
                {/* Gradient Overlay on Image */}
                <LinearGradient
                    colors={['transparent', 'rgba(19, 19, 19, 0.8)', COLORS.black]}
                    style={styles.imageGradient}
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
                    <LinearGradient
                        colors={['#C67C4E', '#A86A42']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.buttonGradient}
                    >
                        <Text style={styles.buttonText}>Get Started</Text>
                    </LinearGradient>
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
    decorativeBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,
    },
    decorativeCircle: {
        position: 'absolute',
        borderRadius: 1000,
        opacity: 0.15,
    },
    circle1: {
        width: 250,
        height: 250,
        backgroundColor: COLORS.primary,
        top: -100,
        right: -80,
    },
    circle2: {
        width: 180,
        height: 180,
        backgroundColor: COLORS.primary,
        bottom: 200,
        left: -60,
    },
    circle3: {
        width: 200,
        height: 200,
        backgroundColor: COLORS.primary,
        bottom: -50,
        right: 50,
    },
    imageSection: {
        height: height * 0.6,
        position: 'relative',
    },
    backgroundImage: {
        flex: 1,
        width: '100%',
        resizeMode: 'cover',
    },
    imageGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '50%',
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
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 5,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    buttonGradient: {
        paddingVertical: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
});
