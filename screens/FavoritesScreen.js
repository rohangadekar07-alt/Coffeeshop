import React, { useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    StatusBar,
    Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';
import { coffeeItems, getCoffeeImage } from '../constants/coffeeData';
import { FavoritesContext } from '../store/FavoritesContext';
import BackgroundDesign from '../components/BackgroundDesign';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48 - 14) / 2; // Adjusted spacing

export default function FavoritesScreen({ navigation }) {
    const { favorites, toggleFavorite } = useContext(FavoritesContext);

    // Filter items to show only favorites
    const favoriteItems = coffeeItems
        .map(item => ({ ...item, image: getCoffeeImage(item.name) }))
        .filter(item => favorites.includes(item.id));

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F9F9F9" />
            <BackgroundDesign variant="default" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#2F2D2C" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Favorites</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100, paddingTop: 10 }}
                style={{ flex: 1 }}
            >
                {favoriteItems.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <View style={styles.emptyIconContainer}>
                            <Ionicons name="heart-dislike" size={80} color="#E0E0E0" />
                        </View>
                        <Text style={styles.emptyText}>No Favorites Yet</Text>
                        <Text style={styles.emptySubtext}>Mark your favorite coffees to find them easily here.</Text>
                        <TouchableOpacity
                            style={styles.browseButton}
                            onPress={() => navigation.navigate('HomeTab')}
                        >
                            <Text style={styles.browseButtonText}>Browse Menu</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.coffeeGrid}>
                        {favoriteItems.map((item) => (
                            <TouchableOpacity
                                key={item.id}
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

                                    {/* Favorite Button */}
                                    <TouchableOpacity
                                        style={styles.favoriteButton}
                                        onPress={() => toggleFavorite(item.id)}
                                    >
                                        <Ionicons name="heart" size={18} color="#ED5151" />
                                    </TouchableOpacity>
                                </View>

                                <View style={styles.cardContent}>
                                    <Text style={styles.coffeeName}>{item.name}</Text>
                                    <Text style={styles.coffeeSubtitle}>{item.subtitle}</Text>

                                    <View style={styles.cardFooter}>
                                        <View style={styles.priceContainer}>
                                            <Text style={styles.currency}>₹</Text>
                                            <Text style={styles.price}>{item.price.toFixed(2)}</Text>
                                        </View>

                                        <TouchableOpacity style={styles.addButtonWrapper}>
                                            <LinearGradient
                                                colors={[COLORS.primary, '#A0522D']}
                                                style={styles.addButton}
                                                start={{ x: 0, y: 0 }}
                                                end={{ x: 1, y: 1 }}
                                            >
                                                <Ionicons name="add" size={18} color="#FFFFFF" />
                                            </LinearGradient>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9F9F9',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 50, // Adjusted for status bar
        paddingBottom: 20,
        backgroundColor: 'transparent', // Let background design show
    },
    backButton: {
        width: 40,
        height: 40,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    headerTitle: {
        fontSize: 20,
        fontFamily: 'Sora-Bold',
        color: '#2F2D2C',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        marginTop: 100,
    },
    emptyIconContainer: {
        marginBottom: 24,
        opacity: 0.8,
    },
    emptyText: {
        fontSize: 20,
        fontFamily: 'Sora-Bold',
        color: '#2F2D2C',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 22,
    },
    browseButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 16,
        elevation: 4,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    browseButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontFamily: 'Sora-Bold',
    },
    coffeeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
    },
    coffeeCard: {
        width: cardWidth,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 8,
        marginBottom: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
    },
    imageContainer: {
        position: 'relative',
        borderRadius: 16,
        overflow: 'hidden',
    },
    coffeeImage: {
        width: '100%',
        height: 140,
        borderRadius: 16,
    },
    ratingBadge: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: 'rgba(0,0,0,0.6)', // Dark translucent background for contrast
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12, // Rounded pill
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backdropFilter: 'blur(4px)', // Optional blur effect (works on iOS)
    },
    ratingText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontFamily: 'Sora-SemiBold',
    },
    favoriteButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: '#FFFFFF',
        borderRadius: 20, // Circular
        width: 28,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
    },
    cardContent: {
        padding: 8,
        paddingTop: 12,
    },
    coffeeName: {
        fontSize: 16,
        fontFamily: 'Sora-Bold',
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
        color: COLORS.primary,
    },
    price: {
        fontSize: 18,
        fontFamily: 'Sora-Bold',
        color: '#2F2D2C',
    },
    addButtonWrapper: {
        borderRadius: 14,
        overflow: 'hidden',
    },
    addButton: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
