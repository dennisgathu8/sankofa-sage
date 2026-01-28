import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { Screen, AppText } from '@/components/CoreUI';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from 'react-native';
import { Send, Flame, AlertCircle } from 'lucide-react-native';
import { SankofaSageService, ChatMessage } from '@/services/ai/SankofaSage';
import { useLocalSearchParams } from 'expo-router';

export default function ChatScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];
    const params = useLocalSearchParams();
    const isConfigMissing = !process.env.EXPO_PUBLIC_AI_API_KEY;

    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            role: 'assistant',
            content: "Greetings, child of the sun. You have come to the shade of the great tree. What truth does your heart seek to remember today?"
        },
    ]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const flatListRef = useRef<FlatList>(null);

    useEffect(() => {
        if (params.initialMessage) {
            handleInitialMessage(params.initialMessage as string);
        }
    }, [params.initialMessage]);

    const handleInitialMessage = async (content: string) => {
        const userMessage: ChatMessage = { role: 'user', content };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setIsLoading(true);
        try {
            const response = await SankofaSageService.consult(newMessages);
            setMessages([...newMessages, { role: 'assistant', content: response }]);
        } finally {
            setIsLoading(false);
        }
    };

    const sendMessage = async () => {
        if (!inputText.trim() || isLoading) return;

        if (isConfigMissing) {
            Alert.alert("Wisdom Obscured", "The Sage requires an API Key to offer guidance. Please configure your .env file with EXPO_PUBLIC_AI_API_KEY.");
            return;
        }

        const userMessage: ChatMessage = { role: 'user', content: inputText };
        const newMessages = [...messages, userMessage];

        setMessages(newMessages);
        setInputText('');
        setIsLoading(true);

        try {
            const response = await SankofaSageService.consult(newMessages);
            setMessages([...newMessages, { role: 'assistant', content: response }]);
        } catch {
            // Service handles internal logging and provides a safe fallback string
        } finally {
            setIsLoading(false);
        }
    };

    const renderMessage = ({ item }: { item: ChatMessage }) => {
        const isUser = item.role === 'user';
        return (
            <View style={[
                styles.messageBubble,
                isUser ? [styles.userBubble, { backgroundColor: theme.primary }] : [styles.sageBubble, { backgroundColor: theme.surface, borderColor: theme.border }]
            ]}>
                <AppText style={{ color: isUser ? '#FFF' : theme.text }}>
                    {item.content}
                </AppText>
            </View>
        );
    };

    return (
        <Screen style={styles.container}>
            {isConfigMissing && (
                <View style={[styles.warningBanner, { backgroundColor: theme.accent + '20', borderColor: theme.accent }]}>
                    <AlertCircle size={20} color={theme.accent} />
                    <AppText style={[styles.warningText, { color: theme.accent }]}>
                        API Key Missing: Guidance is currently simulated.
                    </AppText>
                </View>
            )}
            <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={(_, index) => index.toString()}
                renderItem={renderMessage}
                contentContainerStyle={styles.messageList}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={100}
            >
                <View style={[styles.inputContainer, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
                    <TextInput
                        style={[styles.input, { color: theme.text, backgroundColor: theme.surface, borderColor: theme.border }]}
                        placeholder="Whisper to the Sage..."
                        placeholderTextColor={theme.text + '80'}
                        value={inputText}
                        onChangeText={setInputText}
                        multiline
                    />
                    <TouchableOpacity
                        style={[styles.sendButton, { backgroundColor: theme.primary }]}
                        onPress={sendMessage}
                        disabled={isLoading}
                    >
                        {isLoading ? <Flame size={20} color="#FFF" /> : <Send size={20} color="#FFF" />}
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </Screen>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 0,
    },
    messageList: {
        padding: 20,
        paddingBottom: 40,
    },
    messageBubble: {
        maxWidth: '85%',
        padding: 16,
        borderRadius: 20,
        marginBottom: 16,
    },
    userBubble: {
        alignSelf: 'flex-end',
        borderBottomRightRadius: 4,
    },
    sageBubble: {
        alignSelf: 'flex-start',
        borderBottomLeftRadius: 4,
        borderWidth: 1,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderTopWidth: 1,
    },
    input: {
        flex: 1,
        borderRadius: 24,
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginRight: 10,
        maxHeight: 100,
        borderWidth: 1,
    },
    sendButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    warningBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        margin: 16,
        borderRadius: 12,
        borderWidth: 1,
    },
    warningText: {
        marginLeft: 10,
        fontSize: 12,
        fontWeight: 'bold',
    },
});
