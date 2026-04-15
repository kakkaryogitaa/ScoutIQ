import React, { useMemo } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useShortlist } from '../store/shortlistContext';

export default function ShortlistScreen() {
  const { shortlist, removeFromShortlist } = useShortlist();

  const averageScore = useMemo(() => {
    if (shortlist.length === 0) return 0;
    const total = shortlist.reduce((sum, athlete) => sum + athlete.score, 0);
    return Math.round(total / shortlist.length);
  }, [shortlist]);

  const highestScore =
    shortlist.length > 0 ? Math.max(...shortlist.map((a) => a.score)) : 0;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.heading}>Shortlist</Text>
        <Text style={styles.subheading}>Saved athletes for review</Text>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{shortlist.length}</Text>
            <Text style={styles.summaryLabel}>Total</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{averageScore}</Text>
            <Text style={styles.summaryLabel}>Avg Score</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{highestScore}</Text>
            <Text style={styles.summaryLabel}>Top Score</Text>
          </View>
        </View>

        <FlatList
          data={shortlist}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
              </View>

              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.meta}>
                  {item.sport} • {item.position}
                </Text>
                <Text style={styles.meta}>Score: {item.score}</Text>
              </View>

              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeFromShortlist(item.id)}
                activeOpacity={0.85}
              >
                <Text style={styles.removeText}>Remove</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No shortlisted athletes yet</Text>
              <Text style={styles.emptyText}>
                Add athletes from the Discover tab to review them here.
              </Text>
            </View>
          }
          contentContainerStyle={
            shortlist.length === 0 ? styles.emptyContent : styles.listContent
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F3F7FB',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: '#111827',
  },
  subheading: {
    marginTop: 4,
    marginBottom: 16,
    color: '#6B7280',
    fontSize: 14,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2563EB',
  },
  summaryLabel: {
    marginTop: 4,
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 120,
  },
  emptyContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 120,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1D4ED8',
  },
  info: {
    flex: 1,
    marginLeft: 12,
    marginRight: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },
  meta: {
    marginTop: 4,
    fontSize: 13,
    color: '#6B7280',
  },
  removeButton: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },
  removeText: {
    color: '#DC2626',
    fontWeight: '800',
    fontSize: 13,
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
});