import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ProgressBar({ value }: { value: number }) {
  return (
    <View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${Math.max(0, Math.min(100, value))}%` }]} />
      </View>
      <Text style={styles.label}>{value}/100 readiness</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 14,
    backgroundColor: '#E5E7EB',
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 999,
  },
  label: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '700',
    color: '#4B5563',
  },
});