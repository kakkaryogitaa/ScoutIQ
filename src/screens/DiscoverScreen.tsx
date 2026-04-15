import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import AthleteCard from '../components/AthleteCard';
import FilterChips from '../components/FilterChips';
import SearchBar from '../components/SearchBar';
import { athletes } from '../data/athletes';
import { Sport } from '../types/athlete';

type FilterValue = 'All' | Sport;

export default function DiscoverScreen({ navigation }: any) {
  const [selectedSport, setSelectedSport] = useState<FilterValue>('All');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const filteredAthletes = useMemo(() => {
    return athletes.filter((athlete) => {
      const matchesSport =
        selectedSport === 'All' || athlete.sport === selectedSport;

      const matchesSearch = athlete.name
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase());

      return matchesSport && matchesSearch;
    });
  }, [selectedSport, debouncedSearch]);

  const topScore =
    filteredAthletes.length > 0
      ? Math.max(...filteredAthletes.map((a) => a.score))
      : 0;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.heading}>ScoutIQ</Text>
        <Text style={styles.subheading}>Discover athletes for upcoming trials</Text>

        <View style={styles.heroCard}>
          <View style={styles.heroBox}>
            <Text style={styles.heroNumber}>{filteredAthletes.length}</Text>
            <Text style={styles.heroLabel}>Visible Athletes</Text>
          </View>
          <View style={styles.heroDivider} />
          <View style={styles.heroBox}>
            <Text style={styles.heroNumber}>{topScore}</Text>
            <Text style={styles.heroLabel}>Top Score</Text>
          </View>
        </View>

        <SearchBar value={search} onChangeText={setSearch} />

        <Text style={styles.filterTitle}>Filter by Sport</Text>
        <FilterChips selected={selectedSport} onSelect={setSelectedSport} />

        <Text style={styles.resultText}>{filteredAthletes.length} athlete(s) found</Text>

        <FlatList
          data={filteredAthletes}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <AthleteCard
              athlete={item}
              onPress={() => navigation.navigate('Profile', { id: item.id })}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>No athletes found</Text>
              <Text style={styles.emptyText}>
                Try changing the active sport or search query.
              </Text>
            </View>
          }
          contentContainerStyle={
            filteredAthletes.length === 0
              ? styles.emptyContent
              : styles.listContent
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#ECFDF5',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: '#0F172A',
  },
  subheading: {
    color: '#475569',
    marginTop: 4,
    marginBottom: 16,
    fontSize: 14,
  },
  heroCard: {
    backgroundColor: '#0F766E',
    borderRadius: 24,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroBox: {
    flex: 1,
    alignItems: 'center',
  },
  heroDivider: {
    width: 1,
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  heroNumber: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  heroLabel: {
    marginTop: 4,
    fontSize: 13,
    color: '#CCFBF1',
    fontWeight: '600',
  },
  filterTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 4,
    marginBottom: 2,
  },
  resultText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 8,
  },
  listContent: {
    paddingTop: 6,
    paddingBottom: 120,
  },
  emptyContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 120,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1FAE5',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
});