import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Athlete } from '../types/athlete';

interface ShortlistContextType {
  shortlist: Athlete[];
  isShortlisted: (id: string) => boolean;
  toggleShortlist: (athlete: Athlete) => void;
  removeFromShortlist: (id: string) => void;
}

const ShortlistContext = createContext<ShortlistContextType | undefined>(undefined);

const STORAGE_KEY = 'scoutiq_shortlist';

export const ShortlistProvider = ({ children }: { children: React.ReactNode }) => {
  const [shortlist, setShortlist] = useState<Athlete[]>([]);

  useEffect(() => {
    const loadShortlist = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setShortlist(JSON.parse(stored));
        }
      } catch (error) {
        console.log('Failed to load shortlist', error);
      }
    };

    loadShortlist();
  }, []);

  useEffect(() => {
    const saveShortlist = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(shortlist));
      } catch (error) {
        console.log('Failed to save shortlist', error);
      }
    };

    saveShortlist();
  }, [shortlist]);

  const isShortlisted = (id: string) => shortlist.some((athlete) => athlete.id === id);

  const toggleShortlist = (athlete: Athlete) => {
    setShortlist((prev) => {
      const exists = prev.some((item) => item.id === athlete.id);
      if (exists) {
        return prev.filter((item) => item.id !== athlete.id);
      }
      return [...prev, athlete];
    });
  };

  const removeFromShortlist = (id: string) => {
    setShortlist((prev) => prev.filter((item) => item.id !== id));
  };

  const value = useMemo(
    () => ({
      shortlist,
      isShortlisted,
      toggleShortlist,
      removeFromShortlist,
    }),
    [shortlist]
  );

  return <ShortlistContext.Provider value={value}>{children}</ShortlistContext.Provider>;
};

export const useShortlist = () => {
  const context = useContext(ShortlistContext);
  if (!context) {
    throw new Error('useShortlist must be used within ShortlistProvider');
  }
  return context;
};