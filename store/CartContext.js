import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (item) => {
        setCartItems((currentItems) => {
            // Check if item already exists with default size 'M'
            const existingItemIndex = currentItems.findIndex(
                (cartItem) => cartItem.id === item.id && cartItem.size === 'M'
            );

            if (existingItemIndex > -1) {
                // Item exists, increment quantity
                const newItems = [...currentItems];
                newItems[existingItemIndex].quantity += 1;
                return newItems;
            } else {
                // Add new item
                return [...currentItems, { ...item, quantity: 1, size: 'M' }];
            }
        });
    };

    const removeFromCart = (itemId, size) => {
        setCartItems((currentItems) =>
            currentItems.filter((item) => !(item.id === itemId && item.size === size))
        );
    };

    const incrementQuantity = (itemId, size) => {
        setCartItems((currentItems) =>
            currentItems.map((item) =>
                item.id === itemId && item.size === size
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decrementQuantity = (itemId, size) => {
        setCartItems((currentItems) => {
            return currentItems.map((item) => {
                if (item.id === itemId && item.size === size) {
                    return { ...item, quantity: Math.max(1, item.quantity - 1) };
                }
                return item;
            });
        });
    };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                incrementQuantity,
                decrementQuantity,
                calculateTotal
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
