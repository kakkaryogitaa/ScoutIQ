import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Athlete } from '../types/athlete';

interface Props {
  athlete: Athlete;
  onPress: () => void;
}

const sportColors = {
  Football: {
    bg: '#DCFCE7',
    text: '#166534',
  },
  Basketball: {
    bg: '#FFEDD5',
    text: '#C2410C',
  },
  Cricket: {
    bg: '#EDE9FE',
    text: '#6D28D9',
  },
};

export default function AthleteCard({ athlete, onPress }: Props) {
  const badgeStyle = sportColors[athlete.sport];

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.88}>
      <View style={styles.topRow}>
        <View style={styles.leftSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{athlete.name.charAt(0)}</Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.name}>{athlete.name}</Text>
            <Text style={styles.meta}>{athlete.position}</Text>
            <Text style={styles.age}>Age {athlete.age}</Text>
          </View>
        </View>

        <View style={styles.scoreWrap}>
          <Text style={styles.scoreLabel}>Readiness</Text>
          <Text style={styles.score}>{athlete.score}</Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <View style={[styles.tag, { backgroundColor: badgeStyle.bg }]}>
          <Text style={[styles.tagText, { color: badgeStyle.text }]}>
            {athlete.sport}
          </Text>
        </View>
        <Text style={styles.tapHint}>Tap to view profile</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#D1FAE5',
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#CCFBF1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F766E',
  },
  info: {
    marginLeft: 12,
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  meta: {
    marginTop: 4,
    fontSize: 14,
    color: '#475569',
  },
  age: {
    marginTop: 4,
    fontSize: 13,
    color: '#64748B',
  },
  scoreWrap: {
    backgroundColor: '#CCFBF1',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
    minWidth: 82,
  },
  scoreLabel: {
    fontSize: 11,
    color: '#475569',
    marginBottom: 2,
  },
  score: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F766E',
  },
  bottomRow: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#ECFDF5',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '700',
  },
  tapHint: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
});