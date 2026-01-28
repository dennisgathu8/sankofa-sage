import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { Screen, AppText, Heading } from '@/components/CoreUI';
import { getRandomMaatLaw } from '@/constants/MaatData';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from 'react-native';
import { router } from 'expo-router';
import { Sparkles, BookOpen, Mic } from 'lucide-react-native';

export default function HomeScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];
    const [dailyLaw, setDailyLaw] = useState(getRandomMaatLaw());

    const handleReflect = () => {
        router.push({
            pathname: '/chat',
            params: { initialMessage: `I seek to reflect on the Maat Law: "${dailyLaw.law}"` }
        });
    };

    const handleInterpret = () => {
        router.push({
            pathname: '/chat',
            params: { initialMessage: "I search for the allegorical meaning within the sacred verses. Guide me." }
        });
    };

    return (
        <Screen style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Heading level={1}>Greetings, Traveler</Heading>
                    <AppText variant="md" style={styles.subtitle}>
                        Welcome to the shade of the great tree.
                    </AppText>
                </View>

                <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                    <View style={styles.cardHeader}>
                        <Sparkles size={20} color={theme.tint} />
                        <AppText variant="sm" style={[styles.cardLabel, { color: theme.tint }]}>
                            DAILY MAAT GUIDANCE
                        </AppText>
                    </View>
                    <Heading level={2} style={styles.lawTitle}>
                        "{dailyLaw.law}"
                    </Heading>
                    <AppText variant="md" style={styles.lawMeaning}>
                        {dailyLaw.meaning}
                    </AppText>
                    <TouchableOpacity
                        style={[styles.reflectButton, { backgroundColor: theme.primary }]}
                        onPress={handleReflect}
                    >
                        <AppText style={styles.reflectButtonText}>Reflect with the Sage</AppText>
                    </TouchableOpacity>
                </View>

                <Heading level={2} style={styles.sectionTitle}>Deep Paths</Heading>

                <View style={styles.row}>
                    <TouchableOpacity
                        style={[styles.quickAction, { backgroundColor: theme.surface }]}
                        onPress={handleInterpret}
                    >
                        <BookOpen size={32} color={theme.primary} />
                        <AppText variant="sm" style={styles.actionLabel}>Interpret Verse</AppText>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.quickAction, { backgroundColor: theme.surface }]}>
                        <Mic size={32} color={theme.primary} />
                        <AppText variant="sm" style={styles.actionLabel}>Sacred Audio</AppText>
                    </TouchableOpacity>
                </View>

                <View style={styles.footer}>
                    <AppText variant="sm" style={styles.quote}>
                        "Knowledge of Self is the key to the Kingdom."
                    </AppText>
                </View>
            </ScrollView>
        </Screen>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 20,
    },
    header: {
        marginBottom: 30,
    },
    subtitle: {
        marginTop: 5,
        opacity: 0.7,
    },
    card: {
        padding: 24,
        borderRadius: 20,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    cardLabel: {
        marginLeft: 8,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    lawTitle: {
        fontStyle: 'italic',
        marginBottom: 10,
    },
    lawMeaning: {
        marginBottom: 20,
        opacity: 0.8,
    },
    reflectButton: {
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    reflectButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
    sectionTitle: {
        marginTop: 40,
        marginBottom: 20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    quickAction: {
        width: '48%',
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 1,
    },
    actionLabel: {
        marginTop: 10,
        fontWeight: '500',
    },
    footer: {
        marginTop: 50,
        marginBottom: 30,
        alignItems: 'center',
    },
    quote: {
        fontStyle: 'italic',
        opacity: 0.5,
        textAlign: 'center',
    }
});
