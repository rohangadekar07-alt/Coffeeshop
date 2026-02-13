import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, StatusBar, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { coffeeItems, getCoffeeImage } from '../constants/coffeeData';
import { FavoritesContext } from '../store/FavoritesContext';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48 - 16) / 2;

export default function FavoritesScreen({ navigation }) {
    const { favorites, toggleFavorite } = useContext(FavoritesContext);

    // Filter items to show only favorites
    const favoriteItems = coffeeItems
        .map(item => ({ ...item, image: getCoffeeImage(item.name) }))
        .filter(item => favorites.includes(item.id));

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#131313" />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Favorites</Text>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100 }}
                style={{ flex: 1 }}
            >
                {favoriteItems.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Ionicons name="heart-dislike-outline" size={64} color="#C8C8C8" />
                        <Text style={styles.emptyText}>No favorites yet!</Text>
                        <Text style={styles.emptySubtext}>Start adding some coffee to your list.</Text>
                    </View>
                ) : (
                    <View style={styles.coffeeGrid}>
                        {favoriteItems.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={styles.coffeeCard}
                                onPress={() => navigation.navigate('CoffeeDetails', { item })}
                            >
                                <Image source={item.image} style={styles.coffeeImage} />

                                <TouchableOpacity
                                    style={styles.favoriteButton}
                                    onPress={() => toggleFavorite(item.id)}
                                >
                                    <Ionicons name="heart" size={20} color="#ED5151" />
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
                                        <TouchableOpacity style={styles.addButton}>
                                            <Ionicons name="add" size={16} color="#FFFFFF" />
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
        backgroundColor: '#131313',
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 40,
        marginBottom: 20,
    },
    headerTitle: {
        fontSize: 20,
        color: '#FFFFFF',
        fontFamily: 'Sora-SemiBold',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyText: {
        fontSize: 18,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        marginTop: 20,
    },
    emptySubtext: {
        fontSize: 14,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        marginTop: 10,
    },
    coffeeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 24,
        justifyContent: 'space-between',
        gap: 16,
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
        left: 10, // Left side as rating is usually right
        backgroundColor: 'rgba(255,255,255,0.9)', // White background to pop
        borderRadius: 20,
        width: 28,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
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
});
