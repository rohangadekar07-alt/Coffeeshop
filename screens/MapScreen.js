import React, { useState, useEffect } from 'react';
import {
    View,
    StyleSheet,
    Text,
    TouchableOpacity,
    StatusBar,
    Dimensions,
    ActivityIndicator
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { COLORS } from '../constants/colors';

const { width, height } = Dimensions.get('window');

export default function MapScreen({ route, navigation }) {
    const defaultLocation = {
        latitude: 37.78825,
        longitude: -122.4324,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    };

    // Use passed location or default
    const [region, setRegion] = useState(route.params?.initialLocation || defaultLocation);
    const [loading, setLoading] = useState(!route.params?.initialLocation);
    const [addressText, setAddressText] = useState('Fetching address...');

    useEffect(() => {
        if (!route.params?.initialLocation) {
            getCurrentLocation();
        } else {
            getAddress(route.params.initialLocation);
        }
    }, []);

    const getCurrentLocation = async () => {
        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setLoading(false);
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            const newRegion = {
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
            };
            setRegion(newRegion);
            getAddress(newRegion);
        } catch (error) {
            console.warn(error);
        } finally {
            setLoading(false);
        }
    };

    const getAddress = async (coords) => {
        try {
            let address = await Location.reverseGeocodeAsync({
                latitude: coords.latitude,
                longitude: coords.longitude,
            });

            if (address && address.length > 0) {
                const place = address[0];
                setAddressText(`${place.street || ''} ${place.name || ''}, ${place.city || ''}`);
            } else {
                setAddressText('Unknown Location');
            }
        } catch (error) {
            setAddressText('Location not found');
        }
    };

    const handleRegionChange = (newRegion) => {
        // We can update address on drag end if needed, but for simplicity let's stick to initial point or verify button
    };

    const confirmLocation = () => {
        // In a real app, save address to context/backend
        // For now, go to Home with success
        navigation.navigate('MainTabs', {
            screen: 'HomeTab',
            params: { selectedAddress: addressText }
        });
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text>Locating...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />

            <MapView
                style={styles.map}
                // provider={PROVIDER_GOOGLE} // Should work without explicit provider on Expo Go usually
                region={region}
                onRegionChangeComplete={setRegion}
            >
                <Marker
                    coordinate={{ latitude: region.latitude, longitude: region.longitude }}
                    title={"Selected Location"}
                    description={addressText}
                />
            </MapView>

            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>

            <View style={styles.bottomCard}>
                <Text style={styles.label}>Selected Location</Text>
                <View style={styles.addressRow}>
                    <Ionicons name="location" size={24} color={COLORS.primary} />
                    <Text style={styles.addressText} numberOfLines={2}>{addressText}</Text>
                </View>

                <TouchableOpacity
                    style={[styles.confirmButton, (loading || addressText.includes('Fetching')) && { backgroundColor: '#C8C8C8' }]}
                    onPress={confirmLocation}
                    disabled={loading || addressText.includes('Fetching')}
                >
                    <Text style={styles.confirmText}>Confirm Location</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    map: {
        width: width,
        height: height,
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    bottomCard: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        paddingBottom: 40,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    label: {
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        fontSize: 14,
        marginBottom: 12,
    },
    addressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
        gap: 12,
    },
    addressText: {
        fontFamily: 'Sora-SemiBold',
        fontSize: 16,
        color: '#2F2D2C',
        flex: 1,
    },
    confirmButton: {
        backgroundColor: COLORS.primary,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    confirmText: {
        fontFamily: 'Sora-SemiBold',
        fontSize: 16,
        color: '#FFFFFF',
    },
});
