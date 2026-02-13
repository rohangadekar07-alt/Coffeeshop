import React, { useState, useContext, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Image,
    StatusBar,
    Dimensions,
    FlatList
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { COLORS } from '../constants/colors';
import { coffeeItems, getCoffeeImage } from '../constants/coffeeData';
import { FavoritesContext } from '../store/FavoritesContext';
import { CartContext } from '../store/CartContext'; // Add CartContext

const { width } = Dimensions.get('window');
const cardWidth = (width - 48 - 16) / 2;

export default function HomeScreen({ navigation, route }) {
    const [selectedCategory, setSelectedCategory] = useState('All Coffee');
    const [locationText, setLocationText] = useState('Bilzen, Tanjungbalai');

    const { favorites, toggleFavorite } = useContext(FavoritesContext);
    const { addToCart, cartItems, incrementQuantity, decrementQuantity, removeFromCart } = useContext(CartContext); // Destructure all needed functions

    const getLocation = async () => {
        setLocationText('Locating...');
        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setLocationText('Permission Denied');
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
            console.warn('Location error:', e);
            setLocationText('Location Error');
        }
    };

    useEffect(() => {
        getLocation();
    }, []);

    useEffect(() => {
        if (route.params?.triggerLocation) {
            getLocation();
            navigation.setParams({ triggerLocation: null });
        }

        if (route.params?.selectedAddress) {
            setLocationText(route.params.selectedAddress);
        }
    }, [route.params?.triggerLocation, route.params?.selectedAddress]);

    const categories = ['All Coffee', 'Machiato', 'Latte', 'Americano'];

    const itemsWithImages = coffeeItems.map(item => ({
        ...item,
        image: getCoffeeImage(item.name)
    }));

    const displayedItems = selectedCategory === 'All Coffee'
        ? itemsWithImages
        : itemsWithImages.filter(item => item.category === selectedCategory);

    // Render Item for FlatList
    const renderCoffeeItem = ({ item }) => {
        const isFavorite = favorites.includes(item.id);
        const cartItem = cartItems.find(ci => ci.id === item.id && ci.size === 'M');
        const quantity = cartItem ? cartItem.quantity : 0;

        return (
            <TouchableOpacity
                style={styles.coffeeCard}
                onPress={() => navigation.navigate('CoffeeDetails', { item })}
            >
                <Image source={item.image} style={styles.coffeeImage} />

                <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={() => toggleFavorite(item.id)}
                >
                    <Ionicons
                        name={isFavorite ? "heart" : "heart-outline"}
                        size={18}
                        color={isFavorite ? "#ED5151" : "#FFFFFF"}
                    />
                </TouchableOpacity>

                <View style={styles.ratingBadge}>
                    <Ionicons name="star" size={10} color="#FBBE21" />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                </View>

                <View style={styles.cardContent}>
                    <Text style={styles.coffeeName}>{item.name}</Text>
                    <Text style={styles.coffeeSubtitle}>{item.subtitle}</Text>

                    <View style={styles.cardFooter}>
                        <Text style={styles.currency}>$ <Text style={styles.price}>{item.price.toFixed(2)}</Text></Text>

                        {quantity > 0 ? (
                            <View style={styles.quantityContainer}>
                                <TouchableOpacity
                                    style={styles.controlButton}
                                    onPress={() => quantity > 1 ? decrementQuantity(item.id, 'M') : removeFromCart(item.id, 'M')}
                                >
                                    <Ionicons name="remove" size={12} color="#FFFFFF" />
                                </TouchableOpacity>
                                <Text style={styles.quantityText}>{quantity}</Text>
                                <TouchableOpacity
                                    style={styles.controlButton}
                                    onPress={() => incrementQuantity(item.id, 'M')}
                                >
                                    <Ionicons name="add" size={12} color="#FFFFFF" />
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <TouchableOpacity
                                style={styles.addButton}
                                onPress={() => addToCart(item)}
                            >
                                <Ionicons name="add" size={16} color="#FFFFFF" />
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

            {/* Background Blocks */}
            <View style={styles.blackBackground} />

            {/* Fixed Top Section */}
            <View>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.locationContainer}>
                        <Text style={styles.locationLabel}>Location</Text>
                        <TouchableOpacity
                            style={styles.locationRow}
                            onPress={() => navigation.navigate('LocationSelection')}
                        >
                            <Text style={styles.locationText} numberOfLines={1} ellipsizeMode="tail">{locationText}</Text>
                            <Ionicons name="chevron-down" size={14} color="#D8D8D8" style={{ marginLeft: 4 }} />
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                        <Image
                            source={require('../assets/images/frontimage.jpeg')}
                            style={styles.avatar}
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

                {/* Promo Banner */}
                <View style={styles.promoContainer}>
                    <LinearGradient
                        colors={['#ED6D6D', '#C67C4E']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.promoBanner}
                    >
                        <View style={styles.decorativeCircle1} />
                        <View style={styles.decorativeCircle2} />

                        <View style={styles.promoContent}>
                            <View style={styles.promoBadge}>
                                <Text style={styles.promoBadgeText}>Promo</Text>
                            </View>
                            <View style={styles.promoTitleContainer}>
                                <Text style={styles.promoTitle}>Buy one get</Text>
                                <Text style={styles.promoTitle}>one FREE</Text>
                            </View>
                        </View>

                        <Image
                            source={require('../assets/images/frontimage.jpeg')}
                            style={styles.promoImage}
                        />
                    </LinearGradient>
                </View>

                {/* Categories */}
                <View style={{ height: 50, marginBottom: 10 }}>
                    {/* Fixed height container for categories to prevent layout shift */}
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoriesContainer}
                    >
                        {categories.map((category) => (
                            <TouchableOpacity
                                key={category}
                                style={[
                                    styles.categoryTab,
                                    selectedCategory === category && styles.categoryTabActive,
                                ]}
                                onPress={() => setSelectedCategory(category)}
                            >
                                <Text
                                    style={[
                                        styles.categoryText,
                                        selectedCategory === category && styles.categoryTextActive,
                                    ]}
                                >
                                    {category}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            </View>

            {/* Scrollable Coffee Grid */}
            <FlatList
                data={displayedItems}
                renderItem={renderCoffeeItem}
                keyExtractor={item => item.id.toString()}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 24 }}
                contentContainerStyle={{ paddingBottom: 100, paddingTop: 10 }}
                showsVerticalScrollIndicator={false}
                style={{ flex: 1 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9F9F9',
    },
    blackBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 280,
        backgroundColor: '#131313',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginTop: 60,
        marginBottom: 24,
    },
    locationContainer: { flex: 1 },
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
    avatar: {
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
    promoContainer: {
        paddingHorizontal: 24,
        marginBottom: 24,
    },
    promoBanner: {
        borderRadius: 16,
        padding: 24,
        height: 140,
        flexDirection: 'row',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        elevation: 10,
        shadowColor: '#C67C4E',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
    },
    decorativeCircle1: {
        position: 'absolute',
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: 'rgba(255,255,255,0.05)',
        top: -100,
        left: -50,
    },
    decorativeCircle2: {
        position: 'absolute',
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: 'rgba(255,255,255,0.05)',
        bottom: -50,
        right: 50,
    },
    promoContent: {
        flex: 1,
        zIndex: 10,
    },
    promoBadge: {
        backgroundColor: '#ED5151',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        alignSelf: 'flex-start',
        marginBottom: 12,
    },
    promoBadgeText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontFamily: 'Sora-SemiBold',
    },
    promoTitleContainer: {
        gap: 2,
    },
    promoTitle: {
        fontSize: 32,
        fontFamily: 'Sora-SemiBold',
        color: '#FFFFFF',
        lineHeight: 40,
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    promoImage: {
        width: 140,
        height: 120,
        position: 'absolute',
        right: -10,
        bottom: -10,
        resizeMode: 'contain',
        transform: [{ rotate: '-10deg' }],
    },
    categoriesContainer: {
        paddingHorizontal: 24,
        // paddingBottom: 20, // Moved to container View or adjusted
    },
    categoryTab: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        marginRight: 10,
        borderRadius: 10,
        backgroundColor: '#F9F9F9',
        height: 38, // Fixed height for consistency
        justifyContent: 'center',
    },
    categoryTabActive: {
        backgroundColor: COLORS.primary,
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
    coffeeCard: {
        width: cardWidth,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 4,
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        position: 'relative',
    },
    coffeeImage: {
        width: '100%',
        height: 132,
        borderRadius: 16,
    },
    favoriteButton: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 20,
        width: 28,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    ratingBadge: {
        position: 'absolute',
        top: 10,
        right: 12,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderTopRightRadius: 16,
        borderBottomLeftRadius: 16,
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
        marginTop: 4,
    },
    currency: {
        fontSize: 18,
        fontFamily: 'Sora-SemiBold',
        color: '#C67C4E',
    },
    price: {
        color: '#2F2D2C',
    },
    addButton: {
        width: 32,
        height: 32,
        backgroundColor: COLORS.primary,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        borderRadius: 10,
        height: 32,
        paddingHorizontal: 4,
    },
    controlButton: {
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    quantityText: {
        color: '#FFFFFF',
        fontFamily: 'Sora-SemiBold',
        fontSize: 14,
        marginHorizontal: 4,
    },
});
