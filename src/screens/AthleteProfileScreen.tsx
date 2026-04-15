import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { athletes } from '../data/athletes';
import ProgressBar from '../components/ProgressBar';
import { useShortlist } from '../store/shortlistContext';

function StatBar({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.statItem}>
      <View style={styles.statRow}>
        <Text style={styles.statLabel}>{label}</Text>
        <Text style={styles.statValue}>{value}</Text>
      </View>
      <View style={styles.miniTrack}>
        <View style={[styles.miniFill, { width: `${value}%` }]} />
      </View>
    </View>
  );
}

export default function AthleteProfileScreen({ route }: any) {
  const { id } = route.params;
  const athlete = athletes.find((a) => a.id === id);
  const { toggleShortlist, isShortlisted } = useShortlist();

  if (!athlete) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.notFound}>Athlete not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const shortlisted = isShortlisted(athlete.id);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.heroCard}>
          <View style={styles.heroCircle}>
            <Text style={styles.heroInitial}>{athlete.name.charAt(0)}</Text>
          </View>

          <Text style={styles.name}>{athlete.name}</Text>
          <Text style={styles.meta}>
            {athlete.sport} • {athlete.position}
          </Text>
          <Text style={styles.meta}>Age {athlete.age}</Text>

          <View style={styles.scorePill}>
            <Text style={styles.scorePillLabel}>Readiness Score</Text>
            <Text style={styles.scorePillNumber}>{athlete.score}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Readiness Overview</Text>
          <ProgressBar value={athlete.score} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Detailed Performance</Text>
          <StatBar label="Speed" value={athlete.stats.speed} />
          <StatBar label="Stamina" value={athlete.stats.stamina} />
          <StatBar label="Accuracy" value={athlete.stats.accuracy} />
          <StatBar label="Strength" value={athlete.stats.strength} />
          <StatBar label="Agility" value={athlete.stats.agility} />
        </View>

        <TouchableOpacity
          style={[styles.button, shortlisted && styles.removeButton]}
          onPress={() => toggleShortlist(athlete)}
          activeOpacity={0.88}
        >
          <Text style={styles.buttonText}>
            {shortlisted ? 'Remove from Shortlist' : 'Add to Shortlist'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F3F7FB',
  },
  container: {
    padding: 16,
    paddingBottom: 120,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFound: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 22,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  heroCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  heroInitial: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1D4ED8',
  },
  name: {
    fontSize: 25,
    fontWeight: '800',
    color: '#111827',
  },
  meta: {
    marginTop: 4,
    fontSize: 15,
    color: '#6B7280',
  },
  scorePill: {
    marginTop: 16,
    backgroundColor: '#EFF6FF',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 12,
    alignItems: 'center',
    minWidth: 150,
  },
  scorePillLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  scorePillNumber: {
    fontSize: 26,
    fontWeight: '800',
    color: '#2563EB',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 12,
  },
  statItem: {
    marginBottom: 14,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '600',
  },
  statValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '700',
  },
  miniTrack: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 999,
    overflow: 'hidden',
  },
  miniFill: {
    height: '100%',
    backgroundColor: '#60A5FA',
    borderRadius: 999,
  },
  button: {
    backgroundColor: '#2563EB',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },
  removeButton: {
    backgroundColor: '#DC2626',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});