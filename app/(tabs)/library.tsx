import React from 'react';
import { StyleSheet, View, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import { Screen, AppText, Heading } from '@/components/CoreUI';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from 'react-native';
import { router } from 'expo-router';
import { Search, ChevronRight, ScrollText, BookMarked, Sun } from 'lucide-react-native';

const CATEGORIES = [
    { id: '1', title: 'The 42 Laws of Maat', icon: ScrollText, description: 'Foundational ethics of Ancient Kemet.' },
    { id: '2', title: 'The 88-Book Canon', icon: BookMarked, description: 'Allegorical summaries of the Ethiopian mysteries.' },
    { id: '3', title: 'African Ancestral Lore', icon: Sun, description: 'Wisdom from the Dogon, Zulu, and Yoruba tradition.' },
];

export default function LibraryScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    const handleCategoryPress = (title: string) => {
        router.push({
            pathname: '/chat',
            params: { initialMessage: `I wish to learn more about: ${title}. Share your wisdom.` }
        });
    };

    return (
        <Screen style={styles.container}>
            <View style={styles.searchBar}>
                <Search size={20} color={theme.text + '80'} />
                <AppText style={[styles.searchText, { color: theme.text + '80' }]}>Search for hidden wisdom...</AppText>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <Heading level={2} style={styles.sectionTitle}>The Secret Chambers</Heading>
                <AppText variant="sm" style={styles.subtitle}>Select a path to deepen your knowledge of self.</AppText>

                <View style={styles.categoryList}>
                    {CATEGORIES.map((cat) => (
                        <TouchableOpacity
                            key={cat.id}
                            style={[styles.categoryCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
                            onPress={() => handleCategoryPress(cat.title)}
                        >
                            <View style={styles.cardInfo}>
                                <View style={[styles.iconContainer, { backgroundColor: theme.primary + '20' }]}>
                                    <cat.icon size={24} color={theme.primary} />
                                </View>
                                <View style={styles.textContainer}>
                                    <Heading level={3}>{cat.title}</Heading>
                                    <AppText variant="sm" style={styles.catDesc}>{cat.description}</AppText>
                                </View>
                            </View>
                            <ChevronRight size={20} color={theme.text + '50'} />
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.featuredContainer}>
                    <Heading level={2} style={styles.sectionTitle}>Featured Fragment</Heading>
                    <View style={[styles.featuredCard, { backgroundColor: theme.primary }]}>
                        <Heading level={3} style={{ color: '#FFF' }}>The Mystery of the Nile</Heading>
                        <AppText style={{ color: '#FFF', opacity: 0.9, marginTop: 10 }}>
                            "As the river flows from the high mountains to the sea, so does your spirit return to the Great Source..."
                        </AppText>
                        <TouchableOpacity
                            style={styles.readMore}
                            onPress={() => handleCategoryPress("The Mystery of the Nile")}
                        >
                            <AppText style={{ color: '#FFF', fontWeight: 'bold' }}>Continue Reading</AppText>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </Screen>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 20,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 12,
        backgroundColor: '#00000008',
        marginBottom: 20,
    },
    searchText: {
        marginLeft: 10,
    },
    sectionTitle: {
        marginBottom: 5,
    },
    subtitle: {
        opacity: 0.6,
        marginBottom: 30,
    },
    categoryList: {
        marginBottom: 40,
    },
    categoryCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 16,
    },
    cardInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    textContainer: {
        flex: 1,
    },
    catDesc: {
        opacity: 0.6,
        marginTop: 2,
    },
    featuredContainer: {
        marginBottom: 40,
    },
    featuredCard: {
        padding: 24,
        borderRadius: 24,
        marginTop: 15,
    },
    readMore: {
        marginTop: 20,
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: '#FFFFFF40',
        alignItems: 'center',
    }
});
