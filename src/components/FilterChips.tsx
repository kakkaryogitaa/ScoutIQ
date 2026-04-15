import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Sport } from '../types/athlete';

type FilterValue = 'All' | Sport;

interface Props {
  selected: FilterValue;
  onSelect: (value: FilterValue) => void;
}

const options: FilterValue[] = ['All', 'Football', 'Basketball', 'Cricket'];

export default function FilterChips({ selected, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {options.map((option) => {
        const active = selected === option;

        return (
          <TouchableOpacity
            key={option}
            style={[styles.chip, active && styles.activeChip]}
            onPress={() => onSelect(option)}
            activeOpacity={0.85}
          >
            <Text style={[styles.chipText, active && styles.activeChipText]}>
              {option}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingBottom: 16,
  },
  chip: {
    backgroundColor: '#E2E8F0',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 999,
    marginRight: 10,
    minWidth: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeChip: {
    backgroundColor: '#0F766E',
    borderColor: '#0F766E',
  },
  chipText: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 14,
  },
  activeChipText: {
    color: '#FFFFFF',
  },
});