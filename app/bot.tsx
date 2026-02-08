import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { appState, RiskLevel } from '@/core/state';
import { AIService, ChatMessage } from '@/core/ai';
import { COLORS, SPACING, RADIUS } from '@/core/theme';
import { GlassCard } from '@/components/GlassCard';
import { SOSButton } from '@/components/SOSButton'; // For crisis trigger
import { StatusBar } from 'expo-status-bar';

export default function BotScreen() {
    const router = useRouter();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const flatListRef = useRef<FlatList>(null);

    useEffect(() => {
        // Initial Greeting Logic
        const risk = appState.risk.level.get();
        let greeting = "";

        if (risk === 'LOW') greeting = "Namaste! How are you managing your study goals today?";
        else if (risk === 'MODERATE') greeting = "Hi there. I noticed you were feeling a bit on edge. Want to chat?";
        else greeting = "I'm here for you. This is a safe space.";

        setMessages([{
            id: 'init',
            text: greeting,
            sender: 'bot',
            timestamp: Date.now()
        }]);
    }, []);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            text: input,
            sender: 'user',
            timestamp: Date.now()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // AI Response
        const response = await AIService.generateResponse(userMsg.text);

        setMessages(prev => [...prev, response]);
        setIsTyping(false);
    };

    const renderItem = ({ item }: { item: ChatMessage }) => {
        const isUser = item.sender === 'user';
        return (
            <View style={[styles.msgRow, isUser ? styles.msgRowUser : styles.msgRowBot]}>
                {!isUser && <View style={styles.avatar}><Text style={styles.avatarText}>Z</Text></View>}

                <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleBot]}>
                    <Text style={styles.msgText}>{item.text}</Text>

                    {/* Resource Card Embedding */}
                    {item.type === 'resource_card' && item.resourceData?.type === 'AUDIO' && (
                        <TouchableOpacity style={styles.resourceLink} onPress={() => router.push('/resources')}>
                            <Text style={styles.linkText}>▶ Play: {item.resourceData.title}</Text>
                        </TouchableOpacity>
                    )}
                    {item.type === 'resource_card' && item.resourceData?.type === 'CRISIS' && (
                        <View style={{ marginTop: 10 }}>
                            <SOSButton />
                        </View>
                    )}
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            {/* Trust Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Zoon Bot</Text>
                <Text style={styles.status}>🟢 Online | Dogri/English</Text>
                <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
                    <Text style={{ color: '#fff' }}>×</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
            />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <View style={styles.inputContainer}>
                    {/* Quick Chips could go here */}
                    <View style={styles.inputBar}>
                        <TextInput
                            style={styles.input}
                            value={input}
                            onChangeText={setInput}
                            placeholder="Type your feelings..."
                            placeholderTextColor={COLORS.textSecondary}
                        />
                        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
                            <Text style={styles.sendText}>→</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        paddingTop: 50,
        paddingBottom: SPACING.m,
        paddingHorizontal: SPACING.m,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: COLORS.cardBorder,
        backgroundColor: COLORS.card,
    },
    headerTitle: {
        color: COLORS.text,
        fontWeight: 'bold',
        fontSize: 18,
        marginRight: 10,
    },
    status: {
        color: COLORS.secondary,
        fontSize: 12,
        flex: 1,
    },
    closeBtn: {
        padding: 10,
    },
    list: {
        padding: SPACING.m,
    },
    msgRow: {
        flexDirection: 'row',
        marginBottom: SPACING.m,
        alignItems: 'flex-end',
    },
    msgRowUser: {
        justifyContent: 'flex-end',
    },
    msgRowBot: {
        justifyContent: 'flex-start',
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SPACING.s,
    },
    avatarText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    bubble: {
        maxWidth: '80%',
        padding: SPACING.m,
        borderRadius: RADIUS.m,
    },
    bubbleUser: {
        backgroundColor: COLORS.primary,
        borderBottomRightRadius: 2,
    },
    bubbleBot: {
        backgroundColor: COLORS.card,
        borderBottomLeftRadius: 2,
    },
    msgText: {
        color: COLORS.text,
        fontSize: 16,
    },
    inputContainer: {
        padding: SPACING.m,
        borderTopWidth: 1,
        borderTopColor: COLORS.cardBorder,
        backgroundColor: COLORS.background,
    },
    inputBar: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.s,
    },
    input: {
        flex: 1,
        backgroundColor: COLORS.card,
        padding: SPACING.m,
        borderRadius: RADIUS.round,
        color: COLORS.text,
    },
    sendBtn: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.secondary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sendText: {
        color: '#000',
        fontSize: 24,
        fontWeight: 'bold',
    },
    resourceLink: {
        marginTop: SPACING.s,
        backgroundColor: 'rgba(255,255,255,0.1)',
        padding: SPACING.s,
        borderRadius: RADIUS.s,
    },
    linkText: {
        color: COLORS.secondary,
        fontWeight: 'bold',
    }
});
