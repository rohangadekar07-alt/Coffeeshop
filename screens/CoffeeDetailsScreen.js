import React, { useState, useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Animated
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { FavoritesContext } from '../store/FavoritesContext';
import BackgroundDesign from '../components/BackgroundDesign';

export default function CoffeeDetailsScreen({ route, navigation }) {
    const { item } = route.params;
    const { favorites, toggleFavorite } = useContext(FavoritesContext);
    const isFavorite = favorites.includes(item.id);

    const [size, setSize] = useState('M');
    const [expandedDesc, setExpandedDesc] = useState(false);

    // Placeholder description logic
    const descriptionText = `A ${item.name} is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85ml of fresh milk. The foamed milk creates a thick layer suitable for latte art, giving you a creamy and rich textur that coffee lovers adore.`;

    return (
        <View style={styles.container}>
            <BackgroundDesign variant="light" />
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#2F2D2C" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Detail</Text>
                <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
                    <Ionicons
                        name={isFavorite ? "heart" : "heart-outline"}
                        size={24}
                        color={isFavorite ? "#ED5151" : "#2F2D2C"}
                    />
                </TouchableOpacity>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 120 }}
            >
                {/* Hero Image */}
                <View style={styles.imageContainer}>
                    <Image source={item.image} style={styles.image} />
                </View>

                {/* Main Content */}
                <View style={styles.contentContainer}>
                    {/* Title & Icons */}
                    <View style={styles.titleSection}>
                        <View>
                            <Text style={styles.name}>{item.name}</Text>
                            <Text style={styles.subtitle}>{item.special_ingredient || 'Ice/Hot'}</Text>
                        </View>
                        <View style={styles.iconsRow}>
                            <View style={styles.iconBox}>
                                <Ionicons name="bicycle" size={20} color={COLORS.primary} />
                            </View>
                            <View style={styles.iconBox}>
                                <MaterialCommunityIcons name="bean" size={20} color={COLORS.primary} />
                            </View>
                        </View>
                    </View>

                    {/* Rating */}
                    <View style={styles.ratingRow}>
                        <Ionicons name="star" size={20} color="#FBBE21" />
                        <Text style={styles.ratingValue}>{item.rating}</Text>
                        <Text style={styles.ratingCount}>(230)</Text>
                    </View>

                    <View style={styles.divider} />

                    {/* Description */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Description</Text>
                        <Text
                            style={styles.descriptionText}
                            numberOfLines={expandedDesc ? undefined : 3}
                        >
                            {descriptionText}
                        </Text>
                        <TouchableOpacity onPress={() => setExpandedDesc(!expandedDesc)}>
                            <Text style={styles.readMore}>{expandedDesc ? 'Read Less' : 'Read More'}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Size Selector */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Size</Text>
                        <View style={styles.sizeContainer}>
                            {['S', 'M', 'L'].map((s) => (
                                <TouchableOpacity
                                    key={s}
                                    style={[
                                        styles.sizeBox,
                                        size === s && styles.sizeBoxActive
                                    ]}
                                    onPress={() => setSize(s)}
                                >
                                    <Text style={[
                                        styles.sizeText,
                                        size === s && styles.sizeTextActive
                                    ]}>{s}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Action Bar */}
            <View style={styles.bottomBar}>
                <View style={styles.priceContainer}>
                    <Text style={styles.priceLabel}>Price</Text>
                    <Text style={styles.priceValue}>₹ {item.price.toFixed(2)}</Text>
                </View>
                <TouchableOpacity style={styles.buyButton}>
                    <Text style={styles.buyButtonText}>Buy Now</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        height: 60,
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
    },
    imageContainer: {
        paddingHorizontal: 20,
        marginTop: 20,
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: 226,
        borderRadius: 16,
        resizeMode: 'cover', // Or contain depending on image aspect
    },
    contentContainer: {
        paddingHorizontal: 20,
        marginTop: 20,
    },
    titleSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    name: {
        fontSize: 20,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 12,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
    },
    iconsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    iconBox: {
        width: 44,
        height: 44,
        backgroundColor: '#F9F9F9',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
        gap: 6,
    },
    ratingValue: {
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
    },
    ratingCount: {
        fontSize: 12,
        fontFamily: 'Sora-Regular',
        color: '#808080',
    },
    divider: {
        height: 1,
        backgroundColor: '#EAEAEA',
        marginVertical: 20,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        marginBottom: 12,
    },
    descriptionText: {
        fontSize: 14,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        lineHeight: 22,
    },
    readMore: {
        fontSize: 14,
        fontFamily: 'Sora-SemiBold',
        color: COLORS.primary,
        marginTop: 4,
    },
    sizeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    sizeBox: {
        flex: 1,
        height: 48,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#DEDEDE',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    sizeBoxActive: {
        borderColor: COLORS.primary,
        backgroundColor: '#FFF5EE', // Very light orange/white
    },
    sizeText: {
        fontSize: 14,
        fontFamily: 'Sora-Regular',
        color: '#2F2D2C',
    },
    sizeTextActive: {
        fontFamily: 'Sora-SemiBold',
        color: COLORS.primary,
    },

    // Bottom Bar
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#FFFFFF',
        height: 100, // Adjusted height for aesthetics
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        elevation: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 24, // Safety padding for bottom
    },
    priceContainer: {
        alignItems: 'flex-start',
    },
    priceLabel: {
        fontSize: 14,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        marginBottom: 4,
    },
    priceValue: {
        fontSize: 18,
        fontFamily: 'Sora-SemiBold',
        color: COLORS.primary,
    },
    buyButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 32, // Wide button
        height: 62,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        width: 220, // Specific width from design look
    },
    buyButtonText: {
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#FFFFFF',
    },
});
