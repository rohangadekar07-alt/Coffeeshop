import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

export default function ProfileScreen({ navigation }) {

    const handleLogout = () => {
        // Navigate to the initial Welcome Screen
        // resetting the navigation stack to prevent going back
        navigation.reset({
            index: 0,
            routes: [{ name: 'Welcome' }],
        });
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="#2F2D2C" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Profile</Text>
            </View>

            {/* Profile Content */}
            <View style={styles.content}>
                <View style={styles.avatarContainer}>
                    <Image
                        source={require('../assets/images/frontimage.jpeg')}
                        style={styles.avatar}
                    />
                    <TouchableOpacity style={styles.editIcon}>
                        <Ionicons name="pencil" size={16} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>

                <Text style={styles.userName}>Rohan</Text>
                <Text style={styles.userEmail}>rohan@example.com</Text>

                <View style={styles.menuContainer}>
                    <TouchableOpacity style={styles.menuItem}>
                        <Ionicons name="person-outline" size={22} color="#2F2D2C" />
                        <Text style={styles.menuText}>Edit Profile</Text>
                        <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <Ionicons name="location-outline" size={22} color="#2F2D2C" />
                        <Text style={styles.menuText}>Address</Text>
                        <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <Ionicons name="notifications-outline" size={22} color="#2F2D2C" />
                        <Text style={styles.menuText}>Notifications</Text>
                        <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={20} color="#ED5151" />
                    <Text style={styles.logoutText}>Log Out</Text>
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
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        height: 60,
    },
    backButton: {
        marginRight: 20,
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 40,
        paddingHorizontal: 24,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: '#F9F9F9',
    },
    editIcon: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: COLORS.primary,
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    userName: {
        fontSize: 20,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 14,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        marginBottom: 40,
    },
    menuContainer: {
        width: '100%',
        marginBottom: 40,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F4F4F4',
    },
    menuText: {
        flex: 1,
        marginLeft: 16,
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 12,
        backgroundColor: '#FEF3F3',
    },
    logoutText: {
        marginLeft: 8,
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#ED5151',
    },
});
