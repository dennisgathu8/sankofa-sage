import React from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { Screen, AppText, Heading } from '@/components/CoreUI';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from 'react-native';
import { Crown, CreditCard, ShieldCheck, LogOut } from 'lucide-react-native';
import { MpesaService } from '@/services/payments/Mpesa';

export default function ProfileScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    const handleSubscribe = async () => {
        // Implementation logic: In production, this would use the user's verified phone number
        // from their secure profile state.
        const result = await MpesaService.requestStkPush('254700000000', 300);

        if (!result.success) {
            // Use meaningful internal state for UI feedback in production
        }
    };

    return (
        <Screen style={styles.container}>
            <ScrollView>
                <View style={styles.profileHeader}>
                    <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
                        <AppText style={styles.avatarText}>S</AppText>
                    </View>
                    <Heading level={2}>Seeker of Wisdom</Heading>
                    <AppText variant="sm" style={styles.status}>Soul Traveler • Free Tier</AppText>
                </View>

                <View style={[styles.premiumCard, { backgroundColor: theme.secondary }]}>
                    <View style={styles.premiumHeader}>
                        <Crown size={24} color={Colors.light.tint} />
                        <Heading level={3} style={{ color: '#FFF', marginLeft: 10 }}>Join the Inner Circle</Heading>
                    </View>
                    <AppText style={{ color: '#FFF', opacity: 0.9, marginBottom: 20 }}>
                        Unlock unlimited consultation with the Sage, exclusive meditations, and M-Pesa integration for spiritual growth.
                    </AppText>
                    <TouchableOpacity style={styles.subscribeButton} onPress={handleSubscribe}>
                        <AppText style={{ color: theme.secondary, fontWeight: 'bold' }}>Subscribe via M-Pesa (KES 300)</AppText>
                    </TouchableOpacity>
                </View>

                <View style={styles.menu}>
                    <TouchableOpacity style={styles.menuItem}>
                        <ShieldCheck size={20} color={theme.text} />
                        <AppText style={styles.menuText}>Privacy & Ancestral Honor</AppText>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.menuItem}>
                        <CreditCard size={20} color={theme.text} />
                        <AppText style={styles.menuText}>Billing History</AppText>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0 }]}>
                        <LogOut size={20} color="#FF4444" />
                        <AppText style={[styles.menuText, { color: '#FF4444' }]}>Log Out</AppText>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </Screen>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 40,
    },
    profileHeader: {
        alignItems: 'center',
        marginBottom: 40,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    avatarText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFF',
    },
    status: {
        opacity: 0.6,
        marginTop: 5,
    },
    premiumCard: {
        padding: 24,
        borderRadius: 24,
        marginBottom: 30,
    },
    premiumHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    subscribeButton: {
        backgroundColor: '#FFF',
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: 'center',
    },
    menu: {
        marginTop: 10,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 18,
        borderBottomWidth: 1,
        borderBottomColor: '#00000010',
    },
    menuText: {
        marginLeft: 15,
        fontWeight: '500',
    },
});
