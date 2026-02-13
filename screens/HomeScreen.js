import React, { useState, useContext, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Image,
    StatusBar,
    Dimensions,
    FlatList,
    Animated,
    Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { COLORS } from '../constants/colors';
import { coffeeItems, getCoffeeImage } from '../constants/coffeeData';
import { FavoritesContext } from '../store/FavoritesContext';
import { CartContext } from '../store/CartContext';
import BackgroundDesign from '../components/BackgroundDesign';

const { width } = Dimensions.get('window');
// Calculate card width for 2-column grid
// Screen padding: 24 on each side = 48
// Gap between cards = 16
// Width = (Total - Padding - Gap) / 2
const cardWidth = (width - 48 - 14) / 2;

export default function HomeScreen({ navigation, route }) {
    const [selectedCategory, setSelectedCategory] = useState('All Coffee');
    const [locationText, setLocationText] = useState('New York, USA'); // Friendly default
    const [isLocationLoading, setIsLocationLoading] = useState(false);

    const { favorites, toggleFavorite } = useContext(FavoritesContext);
    const { addToCart, cartItems, incrementQuantity, decrementQuantity, removeFromCart } = useContext(CartContext);

    // Animation values
    const slideAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.95)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    // Promo banner values
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const shimmerAnim = useRef(new Animated.Value(0)).current;

    const getLocation = async () => {
        setIsLocationLoading(true);
        try {
            // On web, permissions can be tricky. We handle it gracefully.
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                if (Platform.OS !== 'web') {
                    // Only show simpler fallback on mobile if denied
                    setLocationText('Location Denied');
                }
                // On web, keep default "New York" or whatever was set, don't show ugly error
                setIsLocationLoading(false);
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            let address = await Location.reverseGeocodeAsync({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
            });

            if (address && address.length > 0) {
                const place = address[0];
                setLocationText(`${place.city || place.region || 'Unknown'}, ${place.country || ''}`);
            }
        } catch (e) {
            console.log('Location fetch error (common on web):', e);
            // Keep default safely
        } finally {
            setIsLocationLoading(false);
        }
    };

    useEffect(() => {
        getLocation();

        // Entrance Animations
        Animated.parallel([
            Animated.timing(slideAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
            Animated.timing(scaleAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
            Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
        ]).start();

        // Loop Animations
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, { toValue: 1.1, duration: 1000, useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
            ])
        ).start();

        Animated.loop(
            Animated.timing(shimmerAnim, { toValue: 1, duration: 2500, useNativeDriver: true, delay: 1000 })
        ).start();
    }, []);

    const categories = ['All Coffee', 'Machiato', 'Latte', 'Americano'];

    const itemsWithImages = coffeeItems.map(item => ({
        ...item,
        image: getCoffeeImage(item.name)
    }));

    const displayedItems = selectedCategory === 'All Coffee'
        ? itemsWithImages
        : itemsWithImages.filter(item => item.category === selectedCategory);

    // --- Components ---

    // --- Render Header ---
    const renderHeader = () => (
        <View style={styles.headerContentContainer}>
            {/* Top Bar: Location & Profile */}
            <View style={styles.topBar}>
                <View style={styles.locationContainer}>
                    <Text style={styles.locationLabel}>Location</Text>
                    <TouchableOpacity
                        style={styles.locationRow}
                        onPress={() => navigation.navigate('LocationSelection')}
                    >
                        <Text style={styles.locationText} numberOfLines={1}>
                            {locationText}
                        </Text>
                        <Ionicons name="chevron-down" size={14} color="#D8D8D8" style={{ marginLeft: 4 }} />
                    </TouchableOpacity>
                </View>
                <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                    <Image
                        source={require('../assets/images/frontimage.jpeg')}
                        style={styles.profileImage}
                    />
                </TouchableOpacity>
            </View>

            {/* Search Bar */}
            <View style={styles.searchSection}>
                <View style={styles.searchBar}>
                    <Ionicons name="search" size={24} color="#FFFFFF" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search coffee"
                        placeholderTextColor="#989898"
                    />
                </View>
                <TouchableOpacity style={styles.filterButton}>
                    <Ionicons name="options-outline" size={20} color="#FFFFFF" />
                </TouchableOpacity>
            </View>

            {/* Promo Banner - Restored Complex Layout */}
            <View style={styles.promoContainer}>
                <Animated.View
                    style={[
                        styles.promoBannerWrapper,
                        {
                            opacity: fadeAnim,
                            transform: [
                                { translateY: slideAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) },
                                { scale: scaleAnim },
                            ],
                        },
                    ]}
                >
                    <View style={styles.promoCardInner}>
                        <LinearGradient
                            colors={['#1F1F1F', '#382318', '#C67C4E']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.promoGradient}
                        >
                            {/* Shimmer */}
                            <Animated.View
                                style={[
                                    styles.shimmerOverlay,
                                    {
                                        transform: [{
                                            translateX: shimmerAnim.interpolate({
                                                inputRange: [0, 1],
                                                outputRange: [-300, 400],
                                            }),
                                        }],
                                    },
                                ]}
                            >
                                <LinearGradient
                                    colors={['transparent', 'rgba(255,255,255,0.1)', 'transparent']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={{ flex: 1 }}
                                />
                            </Animated.View>

                            <View style={styles.promoTextContent}>
                                <View style={styles.exclusiveBadge}>
                                    <Text style={styles.exclusiveText}>LIMITED OFFER</Text>
                                </View>
                                <Text style={styles.promoMainText}>Buy 1 Get 1</Text>
                                <View style={styles.freeTagContainer}>
                                    <Animated.Text style={[styles.freeBigText, { transform: [{ scale: pulseAnim }] }]}>
                                        FREE
                                    </Animated.Text>
                                    <View style={styles.discountTag}>
                                        <Text style={styles.discountText}>100% OFF</Text>
                                    </View>
                                </View>
                            </View>
                        </LinearGradient>
                    </View>
                    <Image
                        source={require('../assets/images/frontimage.jpeg')}
                        style={styles.popOutImage}
                    />
                </Animated.View>
            </View>

            {/* Categories */}
            <View style={styles.categoryScrollContainer}>
                <FlatList
                    horizontal
                    data={categories}
                    keyExtractor={item => item}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 24 }}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[
                                styles.categoryTab,
                                selectedCategory === item && styles.categoryTabActive,
                            ]}
                            onPress={() => setSelectedCategory(item)}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    selectedCategory === item && styles.categoryTextActive,
                                ]}
                            >
                                {item}
                            </Text>
                        </TouchableOpacity>
                    )}
                />
            </View>
        </View>
    );

    const renderCoffeeItem = ({ item }) => {
        const isFavorite = favorites.includes(item.id);
        const cartItem = cartItems.find(ci => ci.id === item.id && ci.size === 'M');
        const quantity = cartItem ? cartItem.quantity : 0;

        return (
            <TouchableOpacity
                style={styles.coffeeCard}
                onPress={() => navigation.navigate('CoffeeDetails', { item })}
                activeOpacity={0.9}
            >
                <View style={styles.imageContainer}>
                    <Image source={item.image} style={styles.coffeeImage} />

                    {/* Rating Badge */}
                    <View style={styles.ratingBadge}>
                        <Ionicons name="star" size={10} color="#FFFFFF" />
                        <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                </View>

                <View style={styles.cardContent}>
                    <Text style={styles.coffeeName} numberOfLines={1}>{item.name}</Text>
                    <Text style={styles.coffeeSubtitle} numberOfLines={1}>{item.subtitle}</Text>

                    <View style={styles.cardFooter}>
                        <View style={styles.priceContainer}>
                            <Text style={styles.currency}>₹</Text>
                            <Text style={styles.price}>{item.price.toFixed(2)}</Text>
                        </View>

                        {quantity > 0 ? (
                            <TouchableOpacity
                                style={styles.addedButton}
                                onPress={() => navigation.navigate('Cart')}
                            >
                                <Text style={styles.addedText}>{quantity}</Text>
                            </TouchableOpacity>
                        ) : (
                            <TouchableOpacity
                                style={styles.addButtonWrapper}
                                onPress={() => addToCart(item, 'M')}
                            >
                                <LinearGradient
                                    colors={[COLORS.primary, '#A0522D']}
                                    style={styles.addButton}
                                >
                                    <Ionicons name="add" size={16} color="#FFFFFF" />
                                </LinearGradient>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#131313" />

            {/* Dark background for header part */}
            <View style={styles.headerBackgroundBlock} />
            <BackgroundDesign variant="default" />

            <FlatList
                data={displayedItems}
                renderItem={renderCoffeeItem}
                keyExtractor={item => item.id.toString()}
                numColumns={2}
                columnWrapperStyle={styles.listColumnWrapper}
                contentContainerStyle={styles.listContentContainer}
                ListHeaderComponent={renderHeader()}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9F9F9',
    },
    headerBackgroundBlock: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 280, // Matches header height roughly
        backgroundColor: '#131313',
        zIndex: 0,
    },
    headerContentContainer: {
        marginBottom: 20,
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginTop: 60, // Top margin for safe area
        marginBottom: 24,
    },
    locationContainer: {
        flex: 1,
    },
    locationLabel: {
        fontSize: 12,
        color: '#B7B7B7',
        fontFamily: 'Sora-Regular',
        marginBottom: 4,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    locationText: {
        fontSize: 14,
        color: '#DDDDDD',
        fontFamily: 'Sora-SemiBold',
    },
    profileImage: {
        width: 44,
        height: 44,
        borderRadius: 14,
    },
    searchSection: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        gap: 16,
        marginBottom: 24,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#313131',
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 52,
        gap: 12,
    },
    searchInput: {
        flex: 1,
        color: '#FFFFFF',
        fontFamily: 'Sora-Regular',
        fontSize: 14,
    },
    filterButton: {
        width: 52,
        height: 52,
        backgroundColor: COLORS.primary,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    // Promo Banner
    promoContainer: {
        marginHorizontal: 24,
        marginBottom: 32,
        height: 150,
        marginTop: 10,
    },
    promoCardInner: {
        borderRadius: 24,
        overflow: 'hidden',
        height: '100%',
        elevation: 8,
        shadowColor: '#C67C4E',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
    },
    promoGradient: {
        flex: 1,
        padding: 24,
        position: 'relative',
    },
    shimmerOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: 60,
        height: '200%',
        zIndex: 10,
        transform: [{ rotate: '20deg' }],
    },
    promoTextContent: {
        zIndex: 5,
        alignItems: 'flex-start',
    },
    exclusiveBadge: {
        backgroundColor: '#ED5151',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        marginBottom: 8,
    },
    exclusiveText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontFamily: 'Sora-Bold',
    },
    promoMainText: {
        fontSize: 28,
        fontFamily: 'Sora-Bold',
        color: '#FFFFFF',
        marginBottom: 4,
        lineHeight: 34,
    },
    freeTagContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    freeBigText: {
        fontSize: 32,
        fontFamily: 'Sora-ExtraBold',
        color: '#FFFFFF',
    },
    discountTag: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        transform: [{ rotate: '-10deg' }],
    },
    discountText: {
        color: '#C67C4E',
        fontSize: 10,
        fontFamily: 'Sora-Bold',
    },
    popOutImage: {
        position: 'absolute',
        width: 150,
        height: 150,
        right: -10,
        top: -15,
        resizeMode: 'contain',
        transform: [{ rotate: '-10deg' }],
        zIndex: 20,
    },
    // Categories
    categoryScrollContainer: {
        marginBottom: 10,
    },
    categoryTab: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        marginRight: 10,
        borderRadius: 12,
        backgroundColor: '#F9F9F9',
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    categoryTabActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    categoryText: {
        fontSize: 14,
        color: '#2F4B4E',
        fontFamily: 'Sora-Regular',
    },
    categoryTextActive: {
        color: '#FFFFFF',
        fontFamily: 'Sora-SemiBold',
    },
    // List & Grid
    listContentContainer: {
        paddingBottom: 100,
    },
    listColumnWrapper: {
        justifyContent: 'space-between',
        paddingHorizontal: 24,
    },
    // Coffee Card
    coffeeCard: {
        width: cardWidth,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 4,
        marginBottom: 16,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    imageContainer: {
        position: 'relative',
        borderRadius: 12,
        overflow: 'hidden',
    },
    coffeeImage: {
        width: '100%',
        height: 132,
        borderRadius: 12,
    },
    ratingBadge: {
        position: 'absolute',
        top: 8,
        right: 8, // Changed to right for cleaner look
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderTopLeftRadius: 12,
        borderBottomRightRadius: 12,
        borderTopRightRadius: 8,
        borderBottomLeftRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    ratingText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontFamily: 'Sora-SemiBold',
    },
    cardContent: {
        padding: 12,
    },
    coffeeName: {
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        marginBottom: 4,
    },
    coffeeSubtitle: {
        fontSize: 12,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        marginBottom: 12,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 2,
    },
    currency: {
        fontSize: 14,
        fontFamily: 'Sora-Bold',
        color: '#C67C4E',
    },
    price: {
        fontSize: 18,
        fontFamily: 'Sora-Bold',
        color: '#2F2D2C',
    },
    addButtonWrapper: {
        borderRadius: 10,
        overflow: 'hidden',
    },
    addButton: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addedButton: {
        width: 32,
        height: 32,
        backgroundColor: '#FFF0E0',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: COLORS.primary,
    },
    addedText: {
        color: COLORS.primary,
        fontFamily: 'Sora-Bold',
    },
});
