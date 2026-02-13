import React, { useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    TouchableOpacity,
    StatusBar,
    SafeAreaView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { CartContext } from '../store/CartContext';

export default function CartScreen({ navigation }) {
    const { cartItems, incrementQuantity, decrementQuantity, removeFromCart } = useContext(CartContext);

    // Calculate subtotal
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const totalPrice = subtotal; // Can add tax/delivery here

    const renderItem = ({ item }) => (
        <View style={styles.cartItem}>
            <Image source={item.image} style={styles.itemImage} />

            <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemSubtitle}>{item.subtitle} | {item.size}</Text>
                <Text style={styles.itemPrice}>$ {item.price.toFixed(2)}</Text>
            </View>

            <View style={styles.quantityControl}>
                <TouchableOpacity
                    style={styles.quantityBtn}
                    onPress={() => item.quantity > 1 ? decrementQuantity(item.id, item.size) : removeFromCart(item.id, item.size)}
                >
                    <Ionicons name="remove" size={16} color="#2F2D2C" />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <TouchableOpacity
                    style={styles.quantityBtn}
                    onPress={() => incrementQuantity(item.id, item.size)}
                >
                    <Ionicons name="add" size={16} color="#2F2D2C" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#2F2D2C" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Order</Text>
                <View style={{ width: 24 }} />
            </View>

            {cartItems.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Ionicons name="cart-outline" size={64} color="#E0E0E0" />
                    <Text style={styles.emptyText}>Your cart is empty</Text>
                    <TouchableOpacity
                        style={styles.browseButton}
                        onPress={() => navigation.navigate('HomeTab')}
                    >
                        <Text style={styles.browseButtonText}>Browse Menu</Text>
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
                    />

                    <View style={styles.footer}>
                        <View style={styles.priceRow}>
                            <Text style={styles.totalLabel}>Total Price</Text>
                            <Text style={styles.totalValue}>$ {totalPrice.toFixed(2)}</Text>
                        </View>
                        <TouchableOpacity style={styles.checkoutButton}>
                            <Text style={styles.checkoutText}>Checkout</Text>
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
        paddingTop: 20,
        height: 60,
        backgroundColor: '#FFFFFF',
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 100,
    },
    cartItem: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 10,
        marginBottom: 16,
        alignItems: 'center',
    },
    itemImage: {
        width: 60,
        height: 60,
        borderRadius: 12,
        marginRight: 12,
    },
    itemDetails: {
        flex: 1,
    },
    itemName: {
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        marginBottom: 4,
    },
    itemSubtitle: {
        fontSize: 12,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        marginBottom: 4,
    },
    itemPrice: {
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
    },
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    quantityBtn: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    quantityText: {
        fontSize: 14,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
    },

    // Footer
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        paddingBottom: 34,
        elevation: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    totalLabel: {
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
    },
    totalValue: {
        fontSize: 18,
        fontFamily: 'Sora-SemiBold',
        color: COLORS.primary,
    },
    checkoutButton: {
        backgroundColor: COLORS.primary,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkoutText: {
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#FFFFFF',
    },

    // Empty State
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 18,
        fontFamily: 'Sora-SemiBold',
        color: '#9B9B9B',
        marginVertical: 16,
    },
    browseButton: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        backgroundColor: COLORS.primary,
        borderRadius: 12,
    },
    browseButtonText: {
        color: '#FFFFFF',
        fontFamily: 'Sora-SemiBold',
    },
});
