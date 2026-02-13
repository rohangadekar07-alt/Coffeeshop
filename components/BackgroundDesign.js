import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function BackgroundDesign({ variant = 'default' }) {
    return (
        <View style={styles.container} pointerEvents="none">
            {/* Top Wave Pattern */}
            <LinearGradient
                colors={['rgba(198, 124, 78, 0.25)', 'rgba(198, 124, 78, 0.15)', 'transparent']}
                style={styles.topWave}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />

            {/* Large Circles - Very Visible */}
            <View style={[styles.circle, styles.circle1]} />
            <View style={[styles.circle, styles.circle2]} />
            <View style={[styles.circle, styles.circle3]} />
            <View style={[styles.circle, styles.circle4]} />
            <View style={[styles.circle, styles.circle5]} />
            <View style={[styles.circle, styles.circle6]} />

            {/* Coffee Bean Pattern */}
            <View style={[styles.bean, styles.bean1]} />
            <View style={[styles.bean, styles.bean2]} />
            <View style={[styles.bean, styles.bean3]} />
            <View style={[styles.bean, styles.bean4]} />

            {/* Bottom Wave Pattern */}
            <LinearGradient
                colors={['transparent', 'rgba(198, 124, 78, 0.2)', 'rgba(198, 124, 78, 0.1)']}
                style={styles.bottomWave}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
            />

            {/* Diagonal Stripes for Texture */}
            <View style={styles.stripe1} />
            <View style={styles.stripe2} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
    },
    topWave: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '60%',
    },
    bottomWave: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '60%',
    },
    circle: {
        position: 'absolute',
        borderRadius: 1000,
    },
    circle1: {
        width: 400,
        height: 400,
        backgroundColor: 'rgba(198, 124, 78, 0.25)',
        top: -200,
        right: -150,
    },
    circle2: {
        width: 300,
        height: 300,
        backgroundColor: 'rgba(198, 124, 78, 0.2)',
        top: 100,
        left: -120,
    },
    circle3: {
        width: 350,
        height: 350,
        backgroundColor: 'rgba(198, 124, 78, 0.18)',
        bottom: 200,
        right: -100,
    },
    circle4: {
        width: 250,
        height: 250,
        backgroundColor: 'rgba(198, 124, 78, 0.22)',
        bottom: -80,
        left: 20,
    },
    circle5: {
        width: 200,
        height: 200,
        backgroundColor: 'rgba(198, 124, 78, 0.15)',
        top: '45%',
        right: 30,
    },
    circle6: {
        width: 180,
        height: 180,
        backgroundColor: 'rgba(198, 124, 78, 0.17)',
        top: '30%',
        left: '40%',
    },
    bean: {
        position: 'absolute',
        backgroundColor: 'rgba(198, 124, 78, 0.15)',
        borderRadius: 40,
    },
    bean1: {
        width: 70,
        height: 100,
        top: '15%',
        left: '10%',
        transform: [{ rotate: '25deg' }],
    },
    bean2: {
        width: 60,
        height: 90,
        top: '55%',
        right: '15%',
        transform: [{ rotate: '-35deg' }],
    },
    bean3: {
        width: 65,
        height: 95,
        bottom: '20%',
        left: '65%',
        transform: [{ rotate: '50deg' }],
    },
    bean4: {
        width: 55,
        height: 85,
        top: '70%',
        left: '25%',
        transform: [{ rotate: '-15deg' }],
    },
    stripe1: {
        position: 'absolute',
        width: 300,
        height: 2,
        backgroundColor: 'rgba(198, 124, 78, 0.08)',
        top: '25%',
        left: -50,
        transform: [{ rotate: '15deg' }],
    },
    stripe2: {
        position: 'absolute',
        width: 350,
        height: 2,
        backgroundColor: 'rgba(198, 124, 78, 0.08)',
        bottom: '30%',
        right: -50,
        transform: [{ rotate: '-15deg' }],
    },
});
