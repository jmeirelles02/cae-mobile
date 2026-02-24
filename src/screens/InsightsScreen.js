import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { BrainCircuit } from 'lucide-react-native';
import api from '../api/client';

export default function InsightsScreen() {
    const [insights, setInsights] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadInsights = async () => {
            try {
                const response = await api.get('/notifications/');
                setInsights(response.data);
            } catch (error) {
                console.error("Erro ao buscar dados do Argus:", error);
            } finally {
                setLoading(false);
            }
        };
        loadInsights();
    }, []);

    if (loading) return <ActivityIndicator style={{flex:1}} size="large" />;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Motor CAE - Argus</Text>
            <FlatList
                data={insights}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <BrainCircuit color="#007AFF" size={24} />
                        <View style={{flex: 1}}>
                            <Text style={styles.ticker}>{item.ticker}</Text>
                            <Text style={styles.message}>{item.message}</Text>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#1a1a1a' },
    card: { 
        backgroundColor: '#fff', 
        padding: 16, 
        borderRadius: 12, 
        marginBottom: 12,
        flexDirection: 'row',
        gap: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        elevation: 3
    },
    ticker: { fontSize: 12, fontWeight: 'bold', color: '#007AFF', marginBottom: 4 },
    message: { fontSize: 14, color: '#444', lineHeight: 20 }
});