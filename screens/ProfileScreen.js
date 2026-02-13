import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import BackgroundDesign from '../components/BackgroundDesign';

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
            <BackgroundDesign variant="default" />
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="#2F2D2C" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Profile</Text>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Profile Content */}
                <View style={styles.content}>
                    {/* Profile Avatar */}
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatarCircle}>
                            <Ionicons name="person" size={50} color="#C67C4E" />
                        </View>
                        <TouchableOpacity style={styles.editIcon}>
                            <Ionicons name="pencil" size={16} color="#FFFFFF" />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.userName}>Rohan</Text>
                    <Text style={styles.userEmail}>rohan@example.com</Text>

                    {/* Stats Cards */}
                    <View style={styles.statsContainer}>
                        <View style={styles.statCard}>
                            <Ionicons name="receipt-outline" size={24} color="#C67C4E" />
                            <Text style={styles.statNumber}>12</Text>
                            <Text style={styles.statLabel}>Orders</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Ionicons name="star" size={24} color="#FBBE21" />
                            <Text style={styles.statNumber}>850</Text>
                            <Text style={styles.statLabel}>Points</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Ionicons name="gift-outline" size={24} color="#ED5151" />
                            <Text style={styles.statNumber}>3</Text>
                            <Text style={styles.statLabel}>Rewards</Text>
                        </View>
                    </View>

                    {/* Account Section */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Account</Text>
                        <View style={styles.menuContainer}>
                            <TouchableOpacity style={styles.menuItem}>
                                <View style={styles.menuIconContainer}>
                                    <Ionicons name="person-outline" size={22} color="#C67C4E" />
                                </View>
                                <Text style={styles.menuText}>Edit Profile</Text>
                                <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.menuItem}>
                                <View style={styles.menuIconContainer}>
                                    <Ionicons name="location-outline" size={22} color="#C67C4E" />
                                </View>
                                <Text style={styles.menuText}>My Addresses</Text>
                                <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.menuItem}>
                                <View style={styles.menuIconContainer}>
                                    <Ionicons name="card-outline" size={22} color="#C67C4E" />
                                </View>
                                <Text style={styles.menuText}>Payment Methods</Text>
                                <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Activity Section */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Activity</Text>
                        <View style={styles.menuContainer}>
                            <TouchableOpacity style={styles.menuItem}>
                                <View style={styles.menuIconContainer}>
                                    <Ionicons name="time-outline" size={22} color="#C67C4E" />
                                </View>
                                <Text style={styles.menuText}>Order History</Text>
                                <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.menuItem}>
                                <View style={styles.menuIconContainer}>
                                    <Ionicons name="heart-outline" size={22} color="#C67C4E" />
                                </View>
                                <Text style={styles.menuText}>Favorites</Text>
                                <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.menuItem}>
                                <View style={styles.menuIconContainer}>
                                    <Ionicons name="gift-outline" size={22} color="#C67C4E" />
                                </View>
                                <Text style={styles.menuText}>Rewards & Offers</Text>
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>3</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Settings Section */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Settings</Text>
                        <View style={styles.menuContainer}>
                            <TouchableOpacity style={styles.menuItem}>
                                <View style={styles.menuIconContainer}>
                                    <Ionicons name="notifications-outline" size={22} color="#C67C4E" />
                                </View>
                                <Text style={styles.menuText}>Notifications</Text>
                                <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.menuItem}>
                                <View style={styles.menuIconContainer}>
                                    <Ionicons name="language-outline" size={22} color="#C67C4E" />
                                </View>
                                <Text style={styles.menuText}>Language</Text>
                                <Text style={styles.menuSubtext}>English</Text>
                                <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.menuItem}>
                                <View style={styles.menuIconContainer}>
                                    <Ionicons name="help-circle-outline" size={22} color="#C67C4E" />
                                </View>
                                <Text style={styles.menuText}>Help Center</Text>
                                <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.menuItem}>
                                <View style={styles.menuIconContainer}>
                                    <Ionicons name="document-text-outline" size={22} color="#C67C4E" />
                                </View>
                                <Text style={styles.menuText}>Terms & Privacy</Text>
                                <Ionicons name="chevron-forward" size={20} color="#CBCBD4" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Logout Button */}
                    <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                        <Ionicons name="log-out-outline" size={20} color="#ED5151" />
                        <Text style={styles.logoutText}>Log Out</Text>
                    </TouchableOpacity>

                    {/* App Version */}
                    <Text style={styles.versionText}>Version 1.0.0</Text>
                </View>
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
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        height: 60,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#F4F4F4',
    },
    backButton: {
        marginRight: 20,
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
    },
    scrollView: {
        flex: 1,
    },
    content: {
        alignItems: 'center',
        paddingTop: 30,
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatarCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#FFF5EE',
        borderWidth: 3,
        borderColor: '#C67C4E',
        justifyContent: 'center',
        alignItems: 'center',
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
        borderWidth: 3,
        borderColor: '#F9F9F9',
    },
    userName: {
        fontSize: 22,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 14,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        marginBottom: 30,
    },
    statsContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        marginBottom: 30,
        gap: 12,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    statNumber: {
        fontSize: 20,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        marginTop: 8,
        marginBottom: 2,
    },
    statLabel: {
        fontSize: 12,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
    },
    section: {
        width: '100%',
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#2F2D2C',
        marginBottom: 12,
        paddingHorizontal: 4,
    },
    menuContainer: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F4F4F4',
    },
    menuIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#FFF5EE',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    menuText: {
        flex: 1,
        fontSize: 15,
        fontFamily: 'Sora-Regular',
        color: '#2F2D2C',
    },
    menuSubtext: {
        fontSize: 14,
        fontFamily: 'Sora-Regular',
        color: '#9B9B9B',
        marginRight: 8,
    },
    badge: {
        backgroundColor: '#ED5151',
        borderRadius: 10,
        paddingHorizontal: 8,
        paddingVertical: 2,
        marginRight: 8,
        minWidth: 24,
        alignItems: 'center',
    },
    badgeText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontFamily: 'Sora-SemiBold',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 16,
        backgroundColor: '#FFF5F5',
        borderWidth: 1,
        borderColor: '#FFEBEB',
        width: '100%',
        marginTop: 10,
    },
    logoutText: {
        marginLeft: 8,
        fontSize: 16,
        fontFamily: 'Sora-SemiBold',
        color: '#ED5151',
    },
    versionText: {
        fontSize: 12,
        fontFamily: 'Sora-Regular',
        color: '#CBCBD4',
        marginTop: 20,
        textAlign: 'center',
    },
});
