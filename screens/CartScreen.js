import React, { useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    TouchableOpacity,
    StatusBar,
    SafeAreaView,
    Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';
import { CartContext } from '../store/CartContext';
import BackgroundDesign from '../components/BackgroundDesign';

const { width } = Dimensions.get('window');

export default function CartScreen({ navigation }) {
    const { cartItems, incrementQuantity, decrementQuantity, removeFromCart } = useContext(CartContext);

    // Calculate details
    const itemTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const deliveryFee = 20.00; // Example fixed fee
    const taxes = itemTotal * 0.05; // 5% tax
    const grandTotal = itemTotal + deliveryFee + taxes;

    const renderItem = ({ item }) => (
        <View style={styles.cartCard}>
            <View style={styles.cardRow}>
                <Image source={item.image} style={styles.cardImage} />

                <View style={styles.cardDetails}>
                    <View style={styles.titleRow}>
                        <Text style={styles.cardTitle} numberOfLines={1}>{item.name}</Text>
                        <TouchableOpacity onPress={() => removeFromCart(item.id, item.size)}>
                            <Ionicons name="trash-outline" size={18} color="#FF6B6B" />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.cardSubtitle}>{item.subtitle} | {item.size}</Text>

                    <View style={styles.priceActionRow}>
                        <Text style={styles.cardPrice}>₹ {(item.price * item.quantity).toFixed(2)}</Text>

                        <View style={styles.quantityPill}>
                            <TouchableOpacity
                                style={[styles.qtyBtn, styles.qtyBtnMinus]}
                                onPress={() => item.quantity > 1 ? decrementQuantity(item.id, item.size) : removeFromCart(item.id, item.size)}
                            >
                                <Ionicons name="remove" size={16} color="#2F2D2C" />
                            </TouchableOpacity>
                            <Text style={styles.qtyText}>{item.quantity}</Text>
                            <TouchableOpacity
                                style={[styles.qtyBtn, styles.qtyBtnPlus]}
                                onPress={() => incrementQuantity(item.id, item.size)}
                            >
                                <Ionicons name="add" size={16} color="#FFFFFF" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );

    const BillSummary = () => (
        <View style={styles.billContainer}>
            <Text style={styles.sectionHeader}>Bill Summary</Text>

            <View style={styles.billRow}>
                <Text style={styles.billLabel}>Item Total</Text>
                <Text style={styles.billValue}>₹ {itemTotal.toFixed(2)}</Text>
            </View>
            <View style={styles.billRow}>
                <Text style={styles.billLabel}>Delivery Fee</Text>
                <Text style={styles.billValue}>₹ {deliveryFee.toFixed(2)}</Text>
            </View>
            <View style={styles.billRow}>
                <Text style={styles.billLabel}>Taxes (5%)</Text>
                <Text style={styles.billValue}>₹ {taxes.toFixed(2)}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.billTotalRow}>
                <Text style={styles.totalLabelMain}>Grand Total</Text>
                <Text style={styles.totalValueMain}>₹ {grandTotal.toFixed(2)}</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <BackgroundDesign variant="default" />
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="#2F2D2C" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Cart</Text>
                <View style={{ width: 40 }} />
            </View>

            {cartItems.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Ionicons name="cart-outline" size={80} color="#E0E0E0" style={{ marginBottom: 20 }} />
                    <Text style={styles.emptyTitle}>Your cart is empty</Text>
                    <Text style={styles.emptySubtitle}>Looks like you haven't added any coffee yet.</Text>
                    <TouchableOpacity
                        style={styles.browseButton}
                        onPress={() => navigation.navigate('HomeTab')}
                    >
                        <Text style={styles.browseButtonText}>Start Ordering</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <>
                    <FlatList
                        data={cartItems}
                        renderItem={renderItem}
                        keyExtractor={(item) => `${item.id}-${item.size}`}
                        contentContainerStyle={styles.listContainer}
                        showsVerticalScrollIndicator={false}
                        ListFooterComponent={BillSummary}
                    />

                    {/* Check out Floating Bar */}
                    <View style={styles.checkoutFooter}>
                        <View style={styles.footerPriceCol}>
                            <Text style={styles.footerTotalLabel}>Total Amount</Text>
                            <Text style={styles.footerTotalPrice}>₹ {grandTotal.toFixed(2)}</Text>
                        </View>
                        <TouchableOpacity style={styles.checkoutBtnWrapper}>
                            <LinearGradient
                                colors={[COLORS.primary, '#A0522D']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.checkoutGradient}
                            >
                                <Text style={styles.checkoutBtnText}>Checkout</Text>
                                <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </>
            )}
        </SafeAreaView>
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
        paddingHorizontal: 20,
        paddingTop: 10,
        height: 60,
        backgroundColor: 'transparent',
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
        fontSize: 18,
        fontFamily: 'Sora-Bold',
        color: '#2F2D2C',
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 120, // Space for footer
    },
    cartCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 12,
        marginBottom: 16,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    cardRow: {
        flexDirection: 'row',
        gap: 16,
    },
    cardImage: {
        width: 80,
        height: 80,
        borderRadius: 12,
        backgroundColor: '#F0F0F0',
    },
    cardDetails: {
        flex: 1,
        justifyContent: 'space-between',
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    cardTitle: {
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        flex: 1,
        marginRight: 8,
    },
    cardSubtitle: {
        fontSize: 12,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        marginTop: 2,
    },
    sizeBadge: {
        backgroundColor: '#F5F5F5',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
        alignSelf: 'flex-start',
        marginTop: 4,
    },
    sizeText: {
        fontSize: 10,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
    },
    priceActionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginTop: 8,
    },
    cardPrice: {
        fontSize: 16,
        fontFamily: 'Sora-Bold',
        color: '#C67C4E',
    },
    quantityPill: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        borderRadius: 20,
        padding: 4,
        gap: 8,
    },
    qtyBtn: {
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        elevation: 1,
    },
    qtyBtnPlus: {
        backgroundColor: COLORS.primary,
    },
    qtyBtnMinus: {
        // Default white
    },
    qtyText: {
        fontSize: 14,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        minWidth: 16,
        textAlign: 'center',
    },
    // Bill Summary Styles
    billContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginTop: 8,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    sectionHeader: {
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        marginBottom: 16,
    },
    billRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    billLabel: {
        fontSize: 14,
        fontFamily: 'Sora-Regular',
        color: '#2F2D2C',
    },
    billValue: {
        fontSize: 14,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
    },
    divider: {
        height: 1,
        backgroundColor: '#F4F4F4',
        marginVertical: 12,
        borderStyle: 'dashed',
        borderWidth: 1,
        borderColor: '#EAEAEA',
        borderRadius: 1,
    },
    billTotalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 4,
    },
    totalLabelMain: {
        fontSize: 16,
        fontFamily: 'Sora-Bold',
        color: '#2F2D2C',
    },
    totalValueMain: {
        fontSize: 18,
        fontFamily: 'Sora-Bold',
        color: '#C67C4E',
    },
    // Checkout Footer Styles
    checkoutFooter: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 24,
        paddingVertical: 16,
        paddingBottom: 24,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -5 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    footerPriceCol: {
        flex: 0.4,
    },
    footerTotalLabel: {
        fontSize: 12,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        marginBottom: 4,
    },
    footerTotalPrice: {
        fontSize: 20,
        fontFamily: 'Sora-SemiBold',
        color: '#C67C4E',
    },
    checkoutBtnWrapper: {
        flex: 0.6,
        height: 56,
        borderRadius: 16,
        overflow: 'hidden',
    },
    checkoutGradient: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
    },
    checkoutBtnText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
    },
    // Empty State
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyImage: {
        width: 150,
        height: 150,
        marginBottom: 24,
        opacity: 0.5,
        resizeMode: 'contain',
    },
    emptyTitle: {
        fontSize: 20,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 14,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        textAlign: 'center',
        marginBottom: 32,
    },
    browseButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 16,
        elevation: 4,
    },
    browseButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontFamily: 'Sora-Bold',
    },
});
