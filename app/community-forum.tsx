import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, RADIUS } from '@/core/theme';
import { GlassCard } from '@/components/GlassCard';
import { StatusBar } from 'expo-status-bar';

// Mock Posts
const INITIAL_POSTS = [
    {
        id: 'p1',
        author: 'Quiet Lion',
        dept: 'CSE',
        text: 'Is anyone else scared of the Maths exam? I feel like I know nothing.',
        likes: 12,
        replies: [
            { id: 'r1', author: 'Raahat Buddy', text: 'Hey! It is normal to be scared. Check the resource hub.', isVolunteer: true }
        ],
        tag: 'Exam Stress'
    },
    {
        id: 'p2',
        author: 'Calm Panda',
        dept: 'Arts',
        text: 'Missing home today. The hostel food is just not the same.',
        likes: 5,
        replies: [],
        tag: 'Homesickness'
    }
];

export default function ForumScreen() {
    const router = useRouter();
    const [filter, setFilter] = useState('All');
    const [posts, setPosts] = useState(INITIAL_POSTS);

    const filteredPosts = filter === 'All' ? posts : posts.filter(p => p.tag === filter);

    const renderPost = ({ item }: { item: any }) => (
        <GlassCard style={styles.postCard}>
            <View style={styles.postHeader}>
                <View style={styles.avatar}><Text>🐼</Text></View>
                <View>
                    <Text style={styles.author}>{item.author}</Text>
                    <Text style={styles.dept}>{item.dept}</Text>
                </View>
                <View style={styles.tag}><Text style={styles.tagText}>{item.tag}</Text></View>
            </View>

            <Text style={styles.content}>{item.text}</Text>

            {/* Volunteer Reply Showcase */}
            {item.replies.map((r: any) => (
                <View key={r.id} style={styles.replyBox}>
                    <Text style={styles.replyAuthor}>
                        {r.author} {r.isVolunteer && '🛡️ Verified Volunteer'}
                    </Text>
                    <Text style={styles.replyText}>{r.text}</Text>
                </View>
            ))}

            <View style={styles.actions}>
                <TouchableOpacity><Text style={styles.actionText}>💛 {item.likes} Support</Text></TouchableOpacity>
                <TouchableOpacity><Text style={styles.actionText}>💬 Reply</Text></TouchableOpacity>
                <TouchableOpacity><Text style={[styles.actionText, { color: COLORS.danger }]}>🚩 Report</Text></TouchableOpacity>
            </View>
        </GlassCard>
    );

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Text style={{ color: '#fff', fontSize: 24 }}>←</Text></TouchableOpacity>
                <Text style={styles.headerTitle}>Peer Circle</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.filters}>
                {['All', 'Exam Stress', 'Hobbies', 'Homesickness'].map(f => (
                    <TouchableOpacity key={f} onPress={() => setFilter(f)} style={[styles.filterChip, filter === f && styles.activeFilter]}>
                        <Text style={[styles.filterText, filter === f && styles.activeFilterText]}>{f}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={filteredPosts}
                renderItem={renderPost}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
            />

            <TouchableOpacity style={styles.fab} onPress={() => {/* Open Create Post Modal */ }}>
                <Text style={{ fontSize: 24 }}>✏️</Text>
            </TouchableOpacity>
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
        paddingHorizontal: SPACING.m,
        paddingBottom: SPACING.m,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    filters: {
        flexDirection: 'row',
        paddingHorizontal: SPACING.m,
        marginBottom: SPACING.m,
        gap: SPACING.s,
    },
    filterChip: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: RADIUS.round,
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
    },
    activeFilter: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    filterText: {
        color: COLORS.textSecondary,
        fontSize: 12,
    },
    activeFilterText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    list: {
        padding: SPACING.m,
        gap: SPACING.m,
    },
    postCard: {
        padding: SPACING.m,
    },
    postHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.m,
    },
    avatar: {
        width: 40,
        height: 40,
        backgroundColor: '#eee',
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SPACING.s,
    },
    author: {
        color: COLORS.text,
        fontWeight: 'bold',
    },
    dept: {
        color: COLORS.textSecondary,
        fontSize: 12,
    },
    tag: {
        marginLeft: 'auto',
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    tagText: {
        color: COLORS.secondary,
        fontSize: 10,
        fontWeight: 'bold',
    },
    content: {
        color: COLORS.text,
        fontSize: 16,
        marginBottom: SPACING.m,
        lineHeight: 22,
    },
    replyBox: {
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        padding: SPACING.s,
        borderRadius: RADIUS.s,
        marginBottom: SPACING.m,
        borderLeftWidth: 2,
        borderLeftColor: COLORS.secondary,
    },
    replyAuthor: {
        color: COLORS.secondary,
        fontWeight: 'bold',
        fontSize: 12,
        marginBottom: 2,
    },
    replyText: {
        color: COLORS.text,
        fontSize: 14,
    },
    actions: {
        flexDirection: 'row',
        gap: SPACING.l,
        borderTopWidth: 1,
        borderTopColor: COLORS.cardBorder,
        paddingTop: SPACING.s,
    },
    actionText: {
        color: COLORS.textSecondary,
        fontSize: 14,
        fontWeight: '600',
    },
    fab: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
    }
});
