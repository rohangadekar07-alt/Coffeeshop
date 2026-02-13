import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    StatusBar,
    Dimensions,
    FlatList,
    Keyboard
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { COLORS } from '../constants/colors';
import BackgroundDesign from '../components/BackgroundDesign';

const { width } = Dimensions.get('window');

export default function LocationSelectionScreen({ navigation }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [isSearching, setIsSearching] = useState(false);

    const handleUseCurrentLocation = () => {
        // Navigate to Map without specific coords (Screen will fetch current)
        navigation.navigate('Map');
    };

    const handleSearch = async (text) => {
        setSearchQuery(text);
        if (text.length > 2) {
            setIsSearching(true);
            try {
                // Use Expo's geocoding to find places matching the text
                let result = await Location.geocodeAsync(text);
                // Enhance result with reverse geocoding to get readable names if needed, 
                // but geocodeAsync returns mostly coords. 
                // Creating simplified suggestion objects based on available data
                // Since geocodeAsync doesn't return names, we simulate "Places"
                // For a real app, use Google Places Autocomplete API.

                // MOCKING better suggestions for demo purpose if Geocode fails or returns generic
                if (result.length > 0) {
                    const enhancedSuggestions = result.slice(0, 3).map((item, index) => ({
                        id: index.toString(),
                        name: `${text} Result ${index + 1}`, // Placeholder name
                        coords: { latitude: item.latitude, longitude: item.longitude },
                        address: `Lat: ${item.latitude.toFixed(4)}, Long: ${item.longitude.toFixed(4)}`
                    }));
                    setSuggestions(enhancedSuggestions);
                } else {
                    setSuggestions([]);
                }
            } catch (e) {
                // Mock results if geocoding fails (e.g. no internet/API limit)
                setSuggestions([
                    { id: '1', name: 'Coffee Shop HQ', address: '123 Latte Lane', coords: { latitude: 40.7128, longitude: -74.0060 } },
                    { id: '2', name: 'Downtown Branch', address: '456 Espresso Ave', coords: { latitude: 34.0522, longitude: -118.2437 } },
                ]);
            }
            setIsSearching(false);
        } else {
            setSuggestions([]);
        }
    };

    const handleSelectSuggestion = (item) => {
        navigation.navigate('Map', {
            initialLocation: {
                latitude: item.coords.latitude,
                longitude: item.coords.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
            }
        });
    };

    return (
        <View style={styles.container}>
            <BackgroundDesign variant="light" />
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#1F2937" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Select Your Location</Text>
            </View>

            {/* Search Input */}
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search an area or address"
                    placeholderTextColor="#9CA3AF"
                    value={searchQuery}
                    onChangeText={handleSearch}
                />
                <Ionicons name="search-outline" size={20} color="#9CA3AF" style={styles.searchIcon} />
            </View>

            {/* Suggestions List */}
            {suggestions.length > 0 && (
                <View style={styles.suggestionsContainer}>
                    <FlatList
                        data={suggestions}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={styles.suggestionItem}
                                onPress={() => handleSelectSuggestion(item)}
                            >
                                <Ionicons name="location-sharp" size={20} color={COLORS.primary} style={{ marginRight: 12 }} />
                                <View>
                                    <Text style={styles.suggestionName}>{item.name}</Text>
                                    <Text style={styles.suggestionAddress}>{item.address}</Text>
                                </View>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            )}

            {/* Use Current Location Button */}
            <TouchableOpacity style={styles.currentLocationBtn} onPress={handleUseCurrentLocation}>
                <Ionicons name="locate" size={20} color={COLORS.primary} />
                <Text style={styles.currentLocationText}>Use Current Location</Text>
            </TouchableOpacity>

            {/* Empty State / Logged Out View - Only show if not searching */}
            {suggestions.length === 0 && (
                <View style={styles.emptyStateContainer}>
                    <View style={styles.illustrationContainer}>
                        <Ionicons name="map-outline" size={120} color="#E5E7EB" />
                        <View style={styles.lockIconContainer}>
                            <Ionicons name="lock-closed" size={32} color="#6B7280" />
                        </View>
                    </View>

                    <Text style={styles.emptyTitle}>Looks like you're logged out</Text>
                    <Text style={styles.emptySubtitle}>Please log in to see saved addresses</Text>

                    <TouchableOpacity
                        style={styles.loginButton}
                        onPress={() => navigation.navigate('Welcome')}
                    >
                        <Text style={styles.loginButtonText}>Login to CoffeeShop</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        marginBottom: 8,
    },
    backButton: {
        marginRight: 16,
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: 'Sora-SemiBold',
        color: '#1F2937',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 50,
        marginBottom: 16,
    },
    searchInput: {
        flex: 1,
        height: '100%',
        fontFamily: 'Sora-Regular',
        fontSize: 14,
        color: '#1F2937',
    },
    searchIcon: {
        marginLeft: 8,
    },
    suggestionsContainer: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#F3F4F6',
        maxHeight: 200,
    },
    suggestionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    suggestionName: {
        fontFamily: 'Sora-SemiBold',
        fontSize: 14,
        color: '#1F2937',
    },
    suggestionAddress: {
        fontFamily: 'Sora-Regular',
        fontSize: 12,
        color: '#6B7280',
    },
    currentLocationBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        height: 50,
        paddingHorizontal: 16,
        gap: 8,
    },
    currentLocationText: {
        fontFamily: 'Sora-SemiBold',
        color: COLORS.primary,
        fontSize: 14,
    },

    // Empty State
    emptyStateContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -60,
    },
    illustrationContainer: {
        position: 'relative',
        marginBottom: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    lockIconContainer: {
        position: 'absolute',
        backgroundColor: '#E5E7EB',
        borderRadius: 20,
        padding: 8,
    },
    emptyTitle: {
        fontSize: 18,
        fontFamily: 'Sora-SemiBold',
        color: '#374151',
        marginBottom: 8,
        textAlign: 'center',
    },
    emptySubtitle: {
        fontSize: 14,
        fontFamily: 'Sora-Regular',
        color: '#6B7280',
        marginBottom: 32,
        textAlign: 'center',
    },
    loginButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
    },
    loginButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
    },
});
